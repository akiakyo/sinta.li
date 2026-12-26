import { useSyncExternalStore } from 'react';

export interface SavedLink {
  slug: string;
  url: string;
  /** proves this browser made the link, for its clicks and for deleting it */
  key: string;
}

const NAME = 'sinta-links';
const LIMIT = 50;
const listeners = new Set<() => void>();
let links = read();

function read(): SavedLink[] {
  try {
    const list = JSON.parse(localStorage.getItem(NAME) ?? '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function write(change: (now: SavedLink[]) => SavedLink[]) {
  // another tab may have saved something since, so start from what is stored
  const stored = read();
  links = change(stored.length ? stored : links).slice(0, LIMIT);
  try {
    localStorage.setItem(NAME, JSON.stringify(links));
  } catch {
    // private browsing: the list lasts for this visit
  }
  listeners.forEach((tell) => tell());
}

export const saveLink = (link: SavedLink) => write((now) => [link, ...now]);
export const forgetLink = (slug: string) => write((now) => now.filter((l) => l.slug !== slug));

function subscribe(tell: () => void) {
  const fromOtherTab = (e: StorageEvent) => {
    if (e.key !== NAME) return;
    links = read();
    tell();
  };
  listeners.add(tell);
  addEventListener('storage', fromOtherTab);
  return () => {
    listeners.delete(tell);
    removeEventListener('storage', fromOtherTab);
  };
}

export const useSavedLinks = () => useSyncExternalStore(subscribe, () => links);
