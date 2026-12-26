import { expect, it } from 'vitest';
import { clicksByDay } from './by-day';

it('groups utc hours into the reader’s own days', () => {
  const today = new Date(2026, 11, 27, 12);
  const hour = (d: Date) => d.toISOString().slice(0, 13);
  const days = clicksByDay(
    [
      { name: hour(new Date(2026, 11, 27, 1)), clicks: 3 },
      { name: hour(new Date(2026, 11, 26, 22)), clicks: 2 },
      { name: hour(new Date(2026, 11, 1, 1)), clicks: 9 },
    ],
    7,
    today,
  );
  expect(days.map((d) => d.clicks)).toEqual([0, 0, 0, 0, 0, 2, 3]);
});
