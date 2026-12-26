// a stand-in for turso on localhost, so developing needs no account and never touches real links.
// it speaks the small part of turso's http api that worker/db/turso.ts uses.
import { createServer } from 'node:http';
import { mkdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

mkdirSync('.local', { recursive: true });
const db = new DatabaseSync('.local/links.db');
db.exec(readFileSync('db/schema.sql', 'utf8'));

const fromTurso = (a) => (a.type === 'integer' ? Number(a.value) : a.type === 'null' ? null : a.value);
const toTurso = (v) =>
  v === null ? { type: 'null' } : typeof v === 'number' ? { type: 'integer', value: String(v) } : { type: 'text', value: String(v) };

function run({ type, sql, stmt }) {
  try {
    if (type === 'sequence') {
      db.exec(sql);
      return { type: 'ok', response: { type } };
    }
    const query = db.prepare(stmt.sql);
    const args = (stmt.args ?? []).map(fromTurso);
    const cols = query.columns();
    const rows = cols.length ? query.all(...args) : [];
    const changes = cols.length ? 0 : Number(query.run(...args).changes);
    const result = {
      cols: cols.map((c) => ({ name: c.name })),
      rows: rows.map((r) => cols.map((c) => toTurso(r[c.name]))),
      affected_row_count: changes,
    };
    return { type: 'ok', response: { type: 'execute', result } };
  } catch (err) {
    return { type: 'error', error: { message: err.message } };
  }
}

createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    if (req.url !== '/v2/pipeline') return res.writeHead(404).end();
    const { requests } = JSON.parse(body);
    const results = requests.map((r) => (r.type !== 'close' ? run(r) : { type: 'ok', response: { type: 'close' } }));
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ results }));
  });
}).listen(3011, '127.0.0.1', () => console.log('local links database on http://127.0.0.1:3011'));
