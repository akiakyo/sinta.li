import { batch, query } from '../db/turso';
import type { Env } from '../shared/env';

export interface Link {
  url: string;
  status: 'live' | 'deleted' | 'blocked';
  created_at: number;
}

export async function hashKey(key: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** false when the ending is already taken */
export async function addLink(env: Env, slug: string, url: string, keyHash: string): Promise<boolean> {
  const { changed } = await query(
    env,
    'INSERT INTO links (slug, url, key_hash, created_at) VALUES (?, ?, ?, ?) ON CONFLICT (slug) DO NOTHING',
    [slug, url, keyHash, Date.now()],
  );
  return changed === 1;
}

export async function findLink(env: Env, slug: string): Promise<Link | null> {
  return (await query<Link>(env, 'SELECT url, status, created_at FROM links WHERE slug = ?', [slug])).rows[0] ?? null;
}

/** the row stays so nobody can claim the ending later and point old posters somewhere else */
export async function deleteLink(env: Env, slug: string, keyHash: string): Promise<boolean> {
  const { changed } = await query(
    env,
    "UPDATE links SET status = 'deleted', url = '' WHERE slug = ? AND key_hash = ? AND status = 'live'",
    [slug, keyHash],
  );
  if (changed !== 1) return false;
  await batch(env, [['DELETE FROM tallies WHERE slug = ?', [slug]]]);
  return true;
}

export async function readClicks(env: Env, slugs: string[]) {
  const marks = slugs.map(() => '?').join(', ');
  const { rows } = await query<{ slug: string; clicks: number; key_hash: string; status: Link['status'] }>(
    env,
    `SELECT slug, clicks, key_hash, status FROM links WHERE slug IN (${marks})`,
    slugs,
  );
  return rows;
}

/** at most 50 links with their keys, from whatever a page sent */
export const askedLinks = (links: unknown) =>
  (Array.isArray(links) ? links : [])
    .filter((l): l is { slug: string; key: string } => typeof l?.slug === 'string' && typeof l?.key === 'string')
    .slice(0, 50);

/** clicks for the links whose keys are right. the others are left out */
export async function readOwn(env: Env, asked: { slug: string; key: string }[]) {
  if (!asked.length) return [];
  const rows = new Map((await readClicks(env, asked.map((l) => l.slug))).map((r) => [r.slug, r]));
  const found = await Promise.all(
    asked.map(async ({ slug, key }) => {
      const row = rows.get(slug);
      return row && row.key_hash === (await hashKey(key)) ? [{ slug, clicks: row.clicks, status: row.status }] : [];
    }),
  );
  return found.flat();
}
