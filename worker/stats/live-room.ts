import { DurableObject } from 'cloudflare:workers';
import { askedLinks, readClicks, readOwn } from '../links/store';
import type { Env } from '../shared/env';
import { readLinkStats, readTotals } from './store';

/** what one open page may see besides the totals. it is kept on the connection, so it survives the room falling asleep */
interface Watch {
  slugs: string[];
  open?: string;
  /** messages from this page in the current minute */
  minute: number;
  sent: number;
}

const MESSAGES_A_MINUTE = 60;

/** every open home page listens here. it gets the new totals right after any link is made or opened, and the clicks and
    chart of its own links. the room stores nothing: the numbers live in turso. it sleeps while nothing happens, so
    waiting pages use up nothing (aky, 2026-12-27) */
export class LiveRoom extends DurableObject<Env> {
  private sending = false;
  private clicked = new Set<string>();

  async fetch(): Promise<Response> {
    const { 0: page, 1: here } = new WebSocketPair();
    const totals = await readTotals(this.env);
    this.ctx.acceptWebSocket(here);
    here.send(JSON.stringify({ totals }));
    return new Response(null, { status: 101, webSocket: page });
  }

  /** a rush of clicks goes out as a few messages a second */
  async changed(slug?: string): Promise<void> {
    if (!this.ctx.getWebSockets().length) return;
    if (slug) this.clicked.add(slug);
    if (this.sending) return;
    this.sending = true;
    await scheduler.wait(150);
    // before the reads, so a click that lands during them still gets its own message
    this.sending = false;
    const clicked = this.clicked;
    this.clicked = new Set();

    const pages = this.ctx.getWebSockets().map((page) => ({ page, watch: page.deserializeAttachment() as Watch | null }));
    const watched = [...clicked].filter((s) => pages.some(({ watch }) => watch?.slugs.includes(s)));
    const opened = watched.filter((s) => pages.some(({ watch }) => watch?.open === s));
    const [totals, counts, charts] = await Promise.all([
      readTotals(this.env),
      watched.length ? readClicks(this.env, watched) : [],
      Promise.all(opened.map(async (s) => [s, await readLinkStats(this.env, s)] as const)).then((all) => new Map(all)),
    ]);

    for (const { page, watch } of pages) {
      const links = counts.filter((c) => watch?.slugs.includes(c.slug)).map(({ slug, clicks, status }) => ({ slug, clicks, status }));
      const chart = watch?.open ? charts.get(watch.open) : undefined;
      say(page, { totals, ...(links.length ? { links } : {}), ...(chart ? { open: { slug: watch!.open, stats: chart } } : {}) });
    }
  }

  /** a page says which links it made, with their keys, and which one's chart is open */
  async webSocketMessage(page: WebSocket, message: string | ArrayBuffer): Promise<void> {
    const minute = Math.floor(Date.now() / 60_000);
    const before = page.deserializeAttachment() as Watch | null;
    const sent = before?.minute === minute ? before.sent + 1 : 1;
    if (typeof message !== 'string' || message.length > 8192 || sent > MESSAGES_A_MINUTE) return page.close(1008);

    let asked: { links?: unknown; open?: unknown };
    try {
      asked = JSON.parse(message) ?? {};
    } catch {
      return page.close(1008);
    }
    const links = await readOwn(this.env, askedLinks(asked.links));
    const slugs = links.map((l) => l.slug);
    const open = typeof asked.open === 'string' ? asked.open : undefined;
    const mine = open !== undefined && slugs.includes(open);
    page.serializeAttachment({ slugs, open: mine ? open : undefined, minute, sent } satisfies Watch);
    say(page, { links, ...(open ? { open: { slug: open, stats: mine ? await readLinkStats(this.env, open) : null } } : {}) });
  }
}

function say(page: WebSocket, body: unknown) {
  try {
    page.send(JSON.stringify(body));
  } catch {
    // that page just left
  }
}

export const liveRoom = (env: Env) => env.LIVE_ROOM.get(env.LIVE_ROOM.idFromName('home'), { locationHint: 'apac' });
