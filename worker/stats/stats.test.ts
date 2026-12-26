import { describe, expect, it } from 'vitest';
import { isRobot, sourceOf } from './sources';
import { slotOf, uptime, windowStart } from './uptime';

const now = Date.UTC(2026, 11, 27, 12);
const DAY = 288;

describe('uptime', () => {
  it('says nothing before a full day of checks', () => {
    expect(uptime(undefined, 0, now)).toBeNull();
    expect(uptime(slotOf(now) - DAY + 1, DAY, now)).toBeNull();
  });
  it('counts a missing check as down and never rounds up to 100', () => {
    expect(uptime(slotOf(now) - 2 * DAY, 2 * DAY + 1, now)).toEqual({ percent: 100, days: 2 });
    expect(uptime(slotOf(now) - 2 * DAY, 2 * DAY - 1, now)).toEqual({ percent: 99.82, days: 2 });
  });
  it('looks back 30 days at most', () => {
    const due = slotOf(now) - slotOf(windowStart(now));
    expect(uptime(1, due - 1, now)).toEqual({ percent: 99.98, days: 29 });
  });
});

describe('where a click came from', () => {
  it.each([
    [null, 'Direct'], ['nonsense', 'Direct'], ['https://l.facebook.com/', 'Facebook'], ['https://t.co/x', 'X'],
    ['https://www.google.com.ph/', 'Google'], ['https://notfacebook.com/', 'Other websites'], ['https://evil.com/?facebook.com', 'Other websites'],
  ])('%s is %s', (referrer, source) => expect(sourceOf(referrer)).toBe(source));

  it('skips preview robots but not phones or in-app browsers', () => {
    for (const a of ['facebookexternalhit/1.1', 'WhatsApp/2.23', 'Twitterbot/1.0', 'Mozilla/5.0 (compatible; Googlebot/2.1)']) expect(isRobot(a)).toBe(true);
    for (const a of [null, 'Mozilla/5.0 (Linux; Android 9; CUBOT X19)', 'Mozilla/5.0 (iPhone) [FBAN/FBIOS;FBAV/400]']) expect(isRobot(a)).toBe(false);
  });
});
