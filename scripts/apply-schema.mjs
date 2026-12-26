// creates the links table in the real turso database. set TURSO_URL and TURSO_TOKEN first.
import { readFileSync } from 'node:fs';

const { TURSO_URL, TURSO_TOKEN } = process.env;
if (!TURSO_URL || !TURSO_TOKEN) {
  console.error('set TURSO_URL and TURSO_TOKEN first (see README.md)');
  process.exit(1);
}
const res = await fetch(`${TURSO_URL.replace(/^libsql:/, 'https:')}/v2/pipeline`, {
  method: 'POST',
  headers: { authorization: `Bearer ${TURSO_TOKEN}`, 'content-type': 'application/json' },
  body: JSON.stringify({
    requests: [{ type: 'execute', stmt: { sql: readFileSync('db/schema.sql', 'utf8') } }, { type: 'close' }],
  }),
});
const text = await res.text();
if (!res.ok || JSON.parse(text).results[0].type !== 'ok') {
  console.error('the schema was not applied:', res.status, text);
  process.exit(1);
}
console.log('the links table is ready');
