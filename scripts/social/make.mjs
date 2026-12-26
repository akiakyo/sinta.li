// node scripts/social/make.mjs <folder> [part of a name]: draws the pictures in pages.tsx with microsoft edge
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const out = resolve(process.argv[2] ?? 'social');
const temp = mkdtempSync(join(tmpdir(), 'sinta-social-'));
await build({ entryPoints: ['scripts/social/pages.tsx'], bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', outfile: join(temp, 'pages.cjs'), loader: { '.css': 'empty', '.png': 'dataurl' }, logLevel: 'error' });
const { pages } = (await import(pathToFileURL(join(temp, 'pages.cjs')))).default;
const font = (file) => `url(data:font/woff2;base64,${readFileSync(`node_modules/${file}`, 'base64')})`;
const css = `@font-face{font-family:SintaSerif;src:${font('@fontsource/libre-caslon-text/files/libre-caslon-text-latin-400-normal.woff2')}}
@font-face{font-family:SintaSans;font-weight:100 1000;src:${font('@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2')}}${readFileSync('scripts/social/social.css', 'utf8')}`;

const port = 9917;
const edge = spawn(process.env.EDGE_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${join(temp, 'edge')}`, 'about:blank']);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let tab;
for (let i = 0; i < 80 && !tab; i++) {
  await wait(250);
  tab = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((all) => all.find((t) => t.type === 'page'), () => undefined);
}
const socket = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => (socket.onopen = r));
let id = 0;
const waiting = new Map();
socket.onmessage = (e) => {
  const message = JSON.parse(e.data);
  waiting.get(message.id)?.(message.result);
};
const send = (method, params = {}) => new Promise((r) => {
  waiting.set(++id, r);
  socket.send(JSON.stringify({ id, method, params }));
});

await send('Page.enable');
for (const { file, w, h, html } of pages.filter((p) => p.file.includes(process.argv[3] ?? ''))) {
  const page = join(temp, 'page.html');
  writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>${css}</style>${html}`);
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: pathToFileURL(page).href });
  await wait(500);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => new Promise((r) => setTimeout(r, 300)))', awaitPromise: true });
  const { data } = await send('Page.captureScreenshot');
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, `${file}.png`), Buffer.from(data, 'base64'));
  console.log(`${file}.png ${w}x${h}`);
}
edge.kill();
process.exit(0);
