import { followLink, handleApi } from './links/routes';
import { recordCheck } from './stats/store';
import type { Env } from './shared/env';

const PAGES = new Set(['/', '/qr', '/about', '/terms', '/privacy', '/cookies']);

async function page(req: Request, env: Env, status: number, index: boolean): Promise<Response> {
  const shell = await env.ASSETS.fetch(new Request(new URL('/', req.url)));
  const res = new Response(req.method === 'HEAD' ? null : shell.body, { status, headers: shell.headers });
  res.headers.set('cache-control', 'no-cache');
  if (!index) res.headers.set('x-robots-tag', 'noindex');
  return res;
}

export { LiveRoom } from './stats/live-room';

export default {
  async fetch(req, env, ctx) {
    const { pathname } = new URL(req.url);
    if (pathname.startsWith('/api/')) return handleApi(req, env, ctx, pathname);
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405 });

    const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
    if (PAGES.has(path)) return page(req, env, 200, true);

    // a plus at the end shows where a link goes instead of going there
    if (/^\/[a-z0-9_-]{3,32}\+$/i.test(path)) return page(req, env, 200, false);

    const slug = /^\/([a-z0-9_-]{3,32})$/i.exec(path)?.[1].toLowerCase();
    if (slug) {
      try {
        const res = await followLink(req, env, ctx, slug);
        if (res) return res;
      } catch (err) {
        console.error(err);
        return page(req, env, 503, false);
      }
    }
    return page(req, env, 404, false);
  },

  async scheduled(event, env) {
    await recordCheck(env, event.scheduledTime);
  },
} satisfies ExportedHandler<Env>;
