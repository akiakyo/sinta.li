export const CHECK_EVERY = 5 * 60_000;
const DAY = 86_400_000;
export const DAYS = 30;

export const slotOf = (time: number) => Math.floor(time / CHECK_EVERY);
export const dayOf = (time: number) => new Date(time).toISOString().slice(0, 10);
export const windowStart = (now: number) => Math.floor(now / DAY) * DAY - (DAYS - 1) * DAY;

/** passed checks out of the ones that should have run, so a check that never came counts as down.
    null until there is a full day of them. rounded down, so it never says 100% after a miss */
export function uptime(from: number | undefined, passed: number, now: number): { percent: number; days: number } | null {
  if (from === undefined) return null;
  const start = Math.max(from, slotOf(windowStart(now)));
  // the check for the current five minutes may still be on its way
  const due = slotOf(now) - start;
  if (due < DAY / CHECK_EVERY) return null;
  return {
    percent: Math.floor(Math.min(1, passed / due) * 10_000) / 100,
    days: Math.min(DAYS, Math.floor((due * CHECK_EVERY) / DAY)),
  };
}
