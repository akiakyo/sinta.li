import type { Env } from '../shared/env';

export type Value = string | number | null;
type Cell = { type: 'null' } | { type: 'integer' | 'text'; value: string };
type Result =
  | { type: 'ok'; response: { result: { cols: { name: string }[]; rows: Cell[][]; affected_row_count: number } } }
  | { type: 'error'; error: { message: string } };

const toCell = (v: Value): Cell =>
  v === null ? { type: 'null' } : typeof v === 'number' ? { type: 'integer', value: String(v) } : { type: 'text', value: v };
const fromCell = (c: Cell): Value => (c.type === 'null' ? null : c.type === 'integer' ? Number(c.value) : c.value);

/** runs one statement over turso's http api */
export async function query<Row = Record<string, Value>>(env: Env, sql: string, args: Value[] = []) {
  const res = await fetch(`${env.TURSO_URL.replace(/^libsql:/, 'https:')}/v2/pipeline`, {
    method: 'POST',
    headers: { authorization: `Bearer ${env.TURSO_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({ requests: [{ type: 'execute', stmt: { sql, args: args.map(toCell) } }, { type: 'close' }] }),
  });
  if (!res.ok) throw new Error(`database answered ${res.status}`);
  const first = (await res.json<{ results: Result[] }>()).results[0];
  if (first.type === 'error') throw new Error(first.error.message);
  const { cols, rows, affected_row_count } = first.response.result;
  return {
    rows: rows.map((r) => Object.fromEntries(r.map((c, i) => [cols[i].name, fromCell(c)])) as Row),
    changed: affected_row_count,
  };
}
