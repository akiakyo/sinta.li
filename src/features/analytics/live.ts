import { useSyncExternalStore } from 'react';
import { api, type ApiError } from '../../shared/api';
import type { SavedLink } from '../my-links/saved-links';
import type { Count } from './by-day';

export interface Totals {
  links: number;
  clicks: number;
  uptime: { percent: number; days: number } | null;
}
export interface LinkCount {
  slug: string;
  clicks: number;
  status: 'live' | 'deleted' | 'blocked';
}
export interface LinkStats {
  clicks: number;
  hours: Count[];
  countries: Count[];
  sources: Count[];
}
interface Message {
  totals?: Totals;
  links?: LinkCount[];
  open?: { slug: string; stats: LinkStats | null };
}

interface State {
  /** the line is open, so what is on screen is what just happened */
  live: boolean;
  totals?: Totals;
  failed: boolean;
  counts: Record<string, LinkCount>;
  /** the list the counts were last read for. a link in it with no count isn't in the database */
  counted?: SavedLink[];
  /** null when the link is gone */
  charts: Record<string, LinkStats | null>;
  chartError: string;
}

// one connection for the whole page. the server speaks first and again whenever something changes, so nothing here
// asks on a timer (aky, 2026-12-27)
let state: State = { live: false, failed: false, counts: {}, charts: {}, chartError: '' };
let watched: { links: SavedLink[]; open?: string } = { links: [] };
const listeners = new Set<() => void>();
let socket: WebSocket | undefined;
let retry = 0;
let wait = 2000;
let leaving = 0;

function set(change: Partial<State>) {
  state = { ...state, ...change };
  listeners.forEach((tell) => tell());
}

const keys = () => watched.links.map(({ slug, key }) => ({ slug, key }));

function take({ totals, links, open }: Message, asked?: SavedLink[]) {
  set({
    failed: false,
    ...(totals ? { totals } : {}),
    ...(links ? { counts: { ...state.counts, ...Object.fromEntries(links.map((l) => [l.slug, l])) } } : {}),
    ...(asked ? { counted: asked } : {}),
    ...(open ? { charts: { ...state.charts, [open.slug]: open.stats }, chartError: '' } : {}),
  });
}

/** says which links are ours. each one is answered in order, so the oldest question is the one being answered */
let questions: SavedLink[][] = [];
function ask() {
  if (socket?.readyState !== WebSocket.OPEN || (!watched.links.length && !watched.open)) return;
  questions.push(watched.links);
  socket.send(JSON.stringify({ links: keys(), open: watched.open }));
}

/** the line is down: read everything once the normal way */
function readOnce() {
  const { links, open } = watched;
  api<Totals>('/stats').then((totals) => take({ totals }), () => set({ failed: true }));
  if (links.length) api<{ links: LinkCount[] }>('/clicks', { method: 'POST', body: { links: keys() } }).then((res) => take(res, links), () => {});
  const link = links.find((l) => l.slug === open);
  if (link) {
    api<LinkStats>(`/links/${link.slug}/stats`, { key: link.key }).then(
      (stats) => take({ open: { slug: link.slug, stats } }),
      (err: ApiError) => (err.status === 404 ? take({ open: { slug: link.slug, stats: null } }) : set({ chartError: err.message })),
    );
  }
}

function hangUp() {
  clearTimeout(retry);
  retry = 0;
  const old = socket;
  socket = undefined;
  old?.close();
  if (state.live) set({ live: false });
}

function call() {
  hangUp();
  questions = [];
  const line = new WebSocket(`${location.origin.replace(/^http/, 'ws')}/api/live`);
  socket = line;
  line.onopen = () => {
    if (socket !== line) return;
    set({ live: true });
    ask();
  };
  line.onmessage = (e) => {
    if (socket !== line) return;
    wait = 2000;
    const message = JSON.parse(e.data) as Message;
    // news carries the totals, an answer doesn't
    take(message, message.totals ? undefined : questions.shift());
  };
  line.onclose = () => {
    if (socket !== line) return;
    set({ live: false });
    readOnce();
    retry = window.setTimeout(call, wait);
    wait = Math.min(wait * 2, 60_000);
  };
}

// a hidden tab hangs up and calls again when someone is back
const onVisibility = () => (document.hidden ? hangUp() : call());

function subscribe(tell: () => void) {
  listeners.add(tell);
  clearTimeout(leaving);
  if (!socket && !retry && !document.hidden) call();
  if (listeners.size === 1) document.addEventListener('visibilitychange', onVisibility);
  return () => {
    listeners.delete(tell);
    if (listeners.size) return;
    document.removeEventListener('visibilitychange', onVisibility);
    // a moment later, because moving around the page takes everything off and puts it back
    leaving = window.setTimeout(hangUp, 200);
  };
}

export const useLive = () => useSyncExternalStore(subscribe, () => state);

/** which links this browser made, and the one whose chart is open */
export function watch(links: SavedLink[], open?: string) {
  if (links === watched.links && open === watched.open) return;
  watched = { links, open };
  if (state.chartError) set({ chartError: '' });
  if (socket?.readyState === WebSocket.OPEN) ask();
  else if (retry) readOnce();
}
