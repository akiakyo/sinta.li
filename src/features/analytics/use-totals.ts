import { useEffect, useState } from 'react';
import { api } from '../../shared/api';

export interface Totals {
  links: number;
  clicks: number;
  uptime: { percent: number; days: number } | null;
}

/** the server sends new totals the moment they change. a hidden tab hangs up and calls again when it is back.
    if the line can't stay open, the numbers are fetched the normal way between tries */
export function useTotals() {
  const [totals, setTotals] = useState<Totals>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let socket: WebSocket | undefined;
    let retry = 0;
    let wait = 2000;

    const hangUp = () => {
      clearTimeout(retry);
      const old = socket;
      socket = undefined;
      old?.close();
    };
    const call = () => {
      hangUp();
      const line = new WebSocket(`${location.origin.replace(/^http/, 'ws')}/api/live`);
      socket = line;
      line.onmessage = (e) => {
        if (socket !== line) return;
        wait = 2000;
        setTotals(JSON.parse(e.data));
      };
      line.onclose = () => {
        if (socket !== line) return;
        api<Totals>('/stats').then(setTotals, () => setFailed(true));
        retry = window.setTimeout(call, wait);
        wait = Math.min(wait * 2, 60_000);
      };
    };
    const onVisibility = () => (document.hidden ? hangUp() : call());

    if (!document.hidden) call();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      hangUp();
    };
  }, []);

  return { totals, failed };
}
