import { describe, expect, it } from 'vitest';
import { checkSlug, checkUrl, randomSlug } from './rules';

describe('checkUrl', () => {
  it.each([
    ['example.com/page', 'https://example.com/page'],
    [' http://example.com ', 'http://example.com/'],
    ['example.com:8080/a?b=c#d', 'https://example.com:8080/a?b=c#d'],
    ['https://notbit.ly.example.com', 'https://notbit.ly.example.com/'],
  ])('accepts %s', (input, value) => expect(checkUrl(input)).toEqual({ ok: true, value }));

  it.each([
    '', null, 'hello', 'hello world.com', 'javascript:alert(1)', 'data:text/html,hi', 'ftp://example.com', 'mailto:a@b.co',
    'http://localhost:3000', 'http://127.0.0.1', 'http://printer.local', 'https://user:pass@example.com',
    'https://sinta.li/abc', 'https://www.bit.ly/abc', 'https://bit.ly./abc', `https://example.com/${'a'.repeat(2048)}`,
  ])('refuses %s', (input) => expect(checkUrl(input).ok).toBe(false));
});

describe('checkSlug', () => {
  it('ignores case', () => expect(checkSlug('My-Link')).toEqual({ ok: true, value: 'my-link' }));
  it.each(['ab', 'a'.repeat(33), '-abc', 'abc-', 'a b c', 'a/b', 'abc+', 'api', 'QR', 'logo.png'])('refuses %s', (s) =>
    expect(checkSlug(s).ok).toBe(false));
});

it('makes endings that pass their own rules', () => {
  for (let i = 0; i < 200; i++) expect(checkSlug(randomSlug()).ok).toBe(true);
});
