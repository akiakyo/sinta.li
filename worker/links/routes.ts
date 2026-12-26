import type { Env } from '../shared/env';
import { checkSlug, checkUrl, randomSlug } from './rules';
import { liveRoom } from '../stats/live-room';
import { isRobot, sourceOf } from '../stats/sources';
import { countClick, countLink, readLinkStats, readTotals } from '../stats/store';
import { addLink, deleteLink, findLink, hashKey, readClicks } from './store';

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
const problem = (status: number, message: string, field?: 'url' | 'slug') => json({ message, field }, status);

const visitor = (req: Request) => req.headers.get('cf-connecting-ip') ?? 'local';

async function readBody(req: Request): Promise<Record<string, unknown>> {
  const body = await req.json().catch(() => null);
  return body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
}

// one copy per server for a few seconds, so a busy home page doesn't mean a busy database
let totals: { at: number; body: Awaited<ReturnType<typeof readTotals>> } | undefined;

async function stats(env: Env): Promise<Response> {
  if (!totals || Date.now() - totals.at > 5000) totals = { at: Date.now(), body: await readTotals(env) };
  return json(totals.body);
}

async function create(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const body = await readBody(req);
  const url = checkUrl(body.url);
  if (!url.ok) return problem(400, url.message, 'url');

  const wanted = typeof body.slug === 'string' && body.slug.trim() ? checkSlug(body.slug) : null;
  if (wanted && !wanted.ok) return problem(400, wanted.message, 'slug');

  const { success } = await env.CREATE_LIMIT.limit({ key: visitor(req) });
  if (!success) return problem(429, 'That’s a lot of links at once. Try again in a minute.');

  // the key is shown once, to the browser that made the link. we only keep its hash
  const key = crypto.randomUUID();
  const keyHash = await hashKey(key);

  if (wanted) {
    if (!(await addLink(env, wanted.value, url.value, keyHash))) return problem(409, 'That ending is taken. Try another one.', 'slug');
    ctx.waitUntil(countLink(env).then(() => liveRoom(env).changed()).catch(console.error));
    return json({ slug: wanted.value, url: url.value, key }, 201);
  }
  for (let tries = 0; tries < 5; tries++) {
    const slug = randomSlug();
    if (await addLink(env, slug, url.value, keyHash)) {
      ctx.waitUntil(countLink(env).then(() => liveRoom(env).changed()).catch(console.error));
      return json({ slug, url: url.value, key }, 201);
    }
  }
  throw new Error('no free ending after 5 tries');
}

async function clicks(req: Request, env: Env): Promise<Response> {
  const { links } = await readBody(req);
  const asked = (Array.isArray(links) ? links : [])
    .filter((l): l is { slug: string; key: string } => typeof l?.slug === 'string' && typeof l?.key === 'string')
    .slice(0, 50);
  if (!asked.length) return json({ links: [] });
  const rows = new Map((await readClicks(env, asked.map((l) => l.slug))).map((r) => [r.slug, r]));
  const found = await Promise.all(
    asked.map(async ({ slug, key }) => {
      const row = rows.get(slug);
      return row && row.key_hash === (await hashKey(key)) ? [{ slug, clicks: row.clicks, status: row.status }] : [];
    }),
  );
  return json({ links: found.flat() });
}

export async function handleApi(req: Request, env: Env, ctx: ExecutionContext, path: string): Promise<Response> {
  try {
    if (path === '/api/links' && req.method === 'POST') return await create(req, env, ctx);
    if (path === '/api/stats' && req.method === 'GET') return await stats(env);

    const { success } = await env.READ_LIMIT.limit({ key: visitor(req) });
    if (!success) return problem(429, 'Too many requests. Try again in a minute.');

    if (path === '/api/live') {
      if (req.headers.get('upgrade') !== 'websocket' || req.headers.get('origin') !== new URL(req.url).origin) return problem(426, 'This address is for our own pages.');
      return await liveRoom(env).fetch(req);
    }
    if (path === '/api/clicks' && req.method === 'POST') return await clicks(req, env);

    const tracked = /^\/api\/links\/([a-z0-9_-]{3,32})\/stats$/i.exec(path)?.[1].toLowerCase();
    if (tracked && req.method === 'GET') {
      const found = await readLinkStats(env, tracked, await hashKey(req.headers.get('x-link-key') ?? ''));
      return found ? json(found) : problem(404, 'This link isn’t here anymore.');
    }

    const slug = /^\/api\/links\/([a-z0-9_-]{3,32})$/i.exec(path)?.[1].toLowerCase();
    if (slug && req.method === 'GET') {
      const link = await findLink(env, slug);
      if (!link || link.status === 'deleted') return problem(404, 'This link isn’t here.');
      if (link.status === 'blocked') return problem(410, 'This link was turned off because it broke our rules.');
      return json({ slug, url: link.url, createdAt: link.created_at });
    }
    if (slug && req.method === 'DELETE') {
      const key = req.headers.get('x-link-key') ?? '';
      return (await deleteLink(env, slug, await hashKey(key))) ? json({ slug }) : problem(404, 'This link was already deleted.');
    }
    return problem(404, 'Nothing here.');
  } catch (err) {
    console.error(err);
    return problem(503, 'We couldn’t reach our link storage. Try again in a moment.');
  }
}

/** the visit itself. null means there is no live link, and the page explains it */
export async function followLink(req: Request, env: Env, ctx: ExecutionContext, slug: string): Promise<Response | null> {
  const link = await findLink(env, slug);
  if (link?.status !== 'live') return null;
  if (req.method === 'GET' && !isRobot(req.headers.get('user-agent'))) {
    const country = typeof req.cf?.country === 'string' ? req.cf.country : 'XX';
    ctx.waitUntil(
      countClick(env, slug, country, sourceOf(req.headers.get('referer')))
        .then(() => liveRoom(env).changed())
        .catch(console.error),
    );
  }
  // 302 and no-store: a permanent redirect would stay in browsers after the link is deleted
  return new Response(null, { status: 302, headers: { location: link.url, 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}
