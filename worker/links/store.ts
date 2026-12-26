import { query } from '../db/turso';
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

export const countClick = (env: Env, slug: string) => query(env, 'UPDATE links SET clicks = clicks + 1 WHERE slug = ?', [slug]);

/** the row stays so nobody can claim the ending later and point old posters somewhere else */
export async function deleteLink(env: Env, slug: string, keyHash: string): Promise<boolean> {
  const { changed } = await query(
    env,
    "UPDATE links SET status = 'deleted', url = '' WHERE slug = ? AND key_hash = ? AND status = 'live'",
    [slug, keyHash],
  );
  return changed === 1;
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
