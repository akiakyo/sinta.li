// what counts as a link we will shorten, and what a short ending may look like

// no 0/o or 1/l/i, so an ending can be read out loud or copied from a poster
const ALPHABET = '23456789abcdefghjkmnpqrstuvwxyz';

const RESERVED = new Set([
  'api', 'assets', 'qr', 'about', 'admin', 'login', 'signup', 'account', 'help', 'terms', 'privacy', 'cookies',
  'report', 'support', 'security', 'official', 'sintachat', 'index', 'favicon', 'logo', 'robots',
]);

// other shorteners hide where a link really goes, so they can't be wrapped a second time
const SHORTENERS = ['sinta.li', 'bit.ly', 'tinyurl.com', 't.co', 'is.gd', 'v.gd', 'cutt.ly', 'rb.gy', 'ow.ly', 'shorturl.at', 'goo.gl', 'tiny.cc'];

export type Checked = { ok: true; value: string } | { ok: false; message: string };

export function checkUrl(input: unknown): Checked {
  const text = typeof input === 'string' ? input.trim() : '';
  if (!text) return { ok: false, message: 'Paste a link first.' };
  if (text.length > 2048) return { ok: false, message: 'That link is too long. The limit is 2,048 characters.' };
  const invalid: Checked = { ok: false, message: 'That doesn’t look like a link. Try something like example.com/page.' };
  // "localhost:80" style input also matches a scheme, so only a real "name://" or a known bare scheme counts
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(text) || /^(javascript|data|mailto|tel|file|blob|vbscript):/i.test(text);
  let url: URL;
  try {
    url = new URL(hasScheme ? text : `https://${text}`);
  } catch {
    return invalid;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return { ok: false, message: 'Only web links (http or https) can be shortened.' };
  if (/\s/.test(text)) return invalid;
  if (url.username || url.password) return { ok: false, message: 'Remove the username or password from that link first.' };
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  if (!/\.[a-z][a-z0-9-]+$/.test(host) || /\.(local|localhost|internal)$/.test(host)) return invalid;
  if (SHORTENERS.some((s) => host === s || host === `www.${s}`)) return { ok: false, message: 'That link is already short. Paste the full link instead.' };
  if (url.href.length > 2048) return { ok: false, message: 'That link is too long. The limit is 2,048 characters.' };
  return { ok: true, value: url.href };
}

export function checkSlug(input: string): Checked {
  const slug = input.trim().toLowerCase();
  if (!/^[a-z0-9](?:[a-z0-9_-]*[a-z0-9])?$/.test(slug)) return { ok: false, message: 'Use letters, numbers and dashes only, starting and ending with a letter or number.' };
  if (slug.length < 3 || slug.length > 32) return { ok: false, message: 'Use 3 to 32 characters.' };
  if (RESERVED.has(slug)) return { ok: false, message: 'That ending is reserved. Try another one.' };
  return { ok: true, value: slug };
}

export function randomSlug(length = 6): string {
  let slug = '';
  while (slug.length < length) {
    for (const byte of crypto.getRandomValues(new Uint8Array(length))) {
      // 248 = 31 * 8: bytes past it would make some letters more likely
      if (byte < 248 && slug.length < length) slug += ALPHABET[byte % ALPHABET.length];
    }
  }
  return slug;
}
