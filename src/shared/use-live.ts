import { useEffect, useRef } from 'react';

const IDLE = 5 * 60_000;

/** runs load now and again every few seconds, but only while someone is really looking: it stops in a hidden tab
    and after five quiet minutes. every refresh uses up a little of the free plan (aky, 2026-12-27) */
export function useLive(load: () => void, seconds: number, key: unknown) {
  const latest = useRef(load);
  useEffect(() => {
    latest.current = load;
  });
  useEffect(() => {
    let active = Date.now();
    let last = Date.now();
    const run = () => {
      last = Date.now();
      latest.current();
    };
    const tick = () => {
      if (!document.hidden && Date.now() - active < IDLE) run();
    };
    const awake = () => {
      active = Date.now();
      if (!document.hidden && active - last > seconds * 1000) run();
    };
    run();
    const timer = setInterval(tick, seconds * 1000);
    const signs = ['visibilitychange', 'pointerdown', 'keydown', 'scroll'];
    signs.forEach((s) => document.addEventListener(s, awake, { passive: true }));
    return () => {
      clearInterval(timer);
      signs.forEach((s) => document.removeEventListener(s, awake));
    };
  }, [seconds, key]);
}
