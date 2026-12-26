import { batch, query, type Statement } from '../db/turso';
import type { Env } from '../shared/env';
import { CHECK_EVERY, DAYS, dayOf, slotOf, uptime, windowStart } from './uptime';

type Tally = [slug: string, kind: string, name: string];

const bump = (...tallies: Tally[]): Statement => [
  `INSERT INTO tallies (slug, kind, name, n) VALUES ${tallies.map(() => '(?, ?, ?, 1)').join(', ')}
   ON CONFLICT (slug, kind, name) DO UPDATE SET n = n + 1`,
  tallies.flat(),
];

export const countLink = (env: Env) => batch(env, [bump(['', 'total', 'links'])]);

export const countClick = (env: Env, slug: string, country: string, source: string) =>
  batch(env, [
    ['UPDATE links SET clicks = clicks + 1 WHERE slug = ?', [slug]],
    bump(
      ['', 'total', 'clicks'],
      [slug, 'hour', new Date().toISOString().slice(0, 13)],
      [slug, 'country', country],
      [slug, 'source', source],
    ),
  ]);

/** null when the link is gone, or when a key is given and it's the wrong one */
export async function readLinkStats(env: Env, slug: string, keyHash?: string) {
  const [link, tallies] = await batch(env, [
    ["SELECT clicks FROM links WHERE slug = ? AND key_hash = coalesce(?, key_hash) AND status <> 'deleted'", [slug, keyHash ?? null]],
    ['SELECT kind, name, n FROM tallies WHERE slug = ? ORDER BY n DESC', [slug]],
  ]);
  if (!link.rows[0]) return null;
  const pick = (kind: string) => tallies.rows.filter((t) => t.kind === kind).map((t) => ({ name: String(t.name), clicks: Number(t.n) }));
  return { clicks: Number(link.rows[0].clicks), hours: pick('hour'), countries: pick('country'), sources: pick('source') };
}

export async function readTotals(env: Env, now = Date.now()) {
  const { rows } = await query<{ kind: string; name: string; n: number }>(
    env,
    "SELECT kind, name, n FROM tallies WHERE slug = '' AND (kind IN ('total', 'up-from') OR (kind = 'up' AND name >= ?))",
    [dayOf(windowStart(now))],
  );
  const one = (kind: string, name: string) => rows.find((r) => r.kind === kind && r.name === name)?.n;
  const passed = rows.reduce((sum, r) => (r.kind === 'up' ? sum + r.n : sum), 0);
  return { links: one('total', 'links') ?? 0, clicks: one('total', 'clicks') ?? 0, uptime: uptime(one('up-from', 'slot'), passed, now) };
}

/** runs every five minutes. it only gets written down when the worker and the database both answer */
export async function recordCheck(env: Env, now: number) {
  const statements: Statement[] = [
    ["INSERT OR IGNORE INTO tallies (slug, kind, name, n) VALUES ('', 'up-from', 'slot', ?)", [slotOf(now)]],
    bump(['', 'up', dayOf(now)]),
  ];
  // once a day, clear the hours no chart shows anymore
  if (slotOf(now) % (86_400_000 / CHECK_EVERY) === 0) {
    const old = dayOf(now - (DAYS + 2) * 86_400_000);
    statements.push(["DELETE FROM tallies WHERE kind IN ('hour', 'up') AND name < ?", [old]]);
  }
  await batch(env, statements);
}
