import { useState } from 'react';
import { api } from '../../shared/api';
import { Bone, Skeleton } from '../../shared/skeleton/skeleton';
import { useLive } from '../../shared/use-live';
import './analytics.css';

interface Totals {
  links: number;
  clicks: number;
  uptime: { percent: number; days: number } | null;
}

const short = (n: number) => n.toLocaleString('en-US', n < 1_000_000 ? {} : { notation: 'compact', maximumFractionDigits: 2 });

/** real counts only. uptime joins in once there is a full day of checks behind it */
export function LiveStats() {
  const [totals, setTotals] = useState<Totals>();
  const [failed, setFailed] = useState(false);
  useLive(() => void api<Totals>('/stats').then(setTotals, () => setFailed(true)), 20, 'totals');

  const parts = totals?.links
    ? [
        [short(totals.links), totals.links === 1 ? 'link made' : 'links made'],
        [short(totals.clicks), totals.clicks === 1 ? 'click' : 'clicks'],
        ...(totals.uptime ? [[`${totals.uptime.percent}%`, `uptime (last ${totals.uptime.days === 1 ? 'day' : `${totals.uptime.days} days`})`]] : []),
      ]
    : [];

  return (
    <div className="mt-8 flex min-h-8 flex-wrap items-center justify-center gap-x-6 gap-y-1 px-5 text-lg">
      {!totals && !failed && (
        <Skeleton label="Loading live numbers" className="flex gap-6">
          <Bone className="h-5 w-12" />
          <Bone className="h-5 w-28" />
          <Bone className="h-5 w-20" />
        </Skeleton>
      )}
      {parts.length > 0 && <LiveMark />}
      {parts.map(([number, what]) => (
        <p key={what} className="text-muted">
          <strong key={number} className="count-in inline-block font-bold text-ink tabular-nums">
            {number}
          </strong>{' '}
          {what}
        </p>
      ))}
    </div>
  );
}

export const LiveMark = () => (
  <span className="flex items-center gap-2 text-base font-semibold">
    <span aria-hidden="true" className="live-dot" />
    Live
  </span>
);
