import { DurableObject } from 'cloudflare:workers';
import type { Env } from '../shared/env';
import { readTotals } from './store';

/** every open home page listens here, and gets the new totals right after a link is made or opened. it stores nothing:
    the numbers live in turso. it sleeps while nothing happens, so waiting pages use up nothing (aky, 2026-12-27) */
export class LiveRoom extends DurableObject<Env> {
  private sending = false;

  async fetch(): Promise<Response> {
    const { 0: page, 1: here } = new WebSocketPair();
    const totals = JSON.stringify(await readTotals(this.env));
    this.ctx.acceptWebSocket(here);
    here.send(totals);
    return new Response(null, { status: 101, webSocket: page });
  }

  /** a rush of clicks goes out as a few messages a second */
  async changed(): Promise<void> {
    if (this.sending || !this.ctx.getWebSockets().length) return;
    this.sending = true;
    await scheduler.wait(150);
    // before the read, so a click that lands during it still gets its own message
    this.sending = false;
    const totals = JSON.stringify(await readTotals(this.env));
    for (const page of this.ctx.getWebSockets()) {
      try {
        page.send(totals);
      } catch {
        // that page just left
      }
    }
  }

  // pages only listen
  webSocketMessage(page: WebSocket) {
    page.close(1008);
  }
}

export const liveRoom = (env: Env) => env.LIVE_ROOM.get(env.LIVE_ROOM.idFromName('home'), { locationHint: 'apac' });
