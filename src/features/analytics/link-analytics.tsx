import { useState } from 'react';
import { api, ApiError } from '../../shared/api';
import { useLive } from '../../shared/use-live';
import type { SavedLink } from '../my-links/saved-links';
import { AnalyticsSkeleton } from './analytics-skeleton';
import { clicksByDay, type Count } from './by-day';
import { LiveMark } from './live-stats';
import './analytics.css';

interface Stats {
  clicks: number;
  hours: Count[];
  countries: Count[];
  sources: Count[];
}

const names = new Intl.DisplayNames('en', { type: 'region' });
const countryName = (code: string) => {
  try {
    return /^[A-Z]{2}$/.test(code) && code !== 'XX' ? (names.of(code) ?? code) : 'Unknown';
  } catch {
    return 'Unknown';
  }
};

const Shares = ({ title, counts }: { title: string; counts: Count[] }) => {
  const total = counts.reduce((sum, c) => sum + c.clicks, 0);
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-2 space-y-3">
        {counts.slice(0, 5).map(({ name, clicks }) => (
          <li key={name}>
            <p className="flex justify-between gap-4 text-sm">
              <span className="min-w-0 truncate">{name}</span>
              <span className="text-muted tabular-nums">{clicks.toLocaleString('en-US')}</span>
            </p>
            <div aria-hidden="true" className="share-bar mt-1" style={{ width: `${(clicks / total) * 100}%` }} />
          </li>
        ))}
      </ul>
    </div>
  );
};

/** one link's clicks, refreshed while it is open */
export function LinkAnalytics({ link: { slug, key } }: { link: SavedLink }) {
  const [stats, setStats] = useState<Stats>();
  const [error, setError] = useState('');
  useLive(
    () =>
      void api<Stats>(`/links/${slug}/stats`, { key }).then(
        (s) => {
          setStats(s);
          setError('');
        },
        (err: ApiError) => setError(err.message),
      ),
    10,
    slug,
  );

  if (!stats)
    return error ? (
      <p role="alert" className="py-4 text-danger">
        {error}
      </p>
    ) : (
      <AnalyticsSkeleton />
    );
  if (!stats.clicks) return <p className="py-4 text-muted">No clicks yet. Share the link and they’ll show up here by themselves.</p>;

  const days = clicksByDay(stats.hours, 7);
  const most = Math.max(1, ...days.map((d) => d.clicks));
  const week = days.reduce((sum, d) => sum + d.clicks, 0);

  return (
    <div className="result-pop space-y-8 pt-4 pb-2">
      <div>
        <div className="flex items-center justify-between gap-4">
          <h4 className="font-semibold">
            <span className="tabular-nums">{week.toLocaleString('en-US')}</span> {week === 1 ? 'click' : 'clicks'} in the last 7 days
          </h4>
          <LiveMark />
        </div>
        <ol className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-3">
          {days.map(({ date, clicks }, i) => (
            <li key={date.getTime()} className="text-center text-sm">
              <div className="flex h-32 flex-col items-center justify-end border-b-2 border-(--icon-line)">
                <span className={`tabular-nums ${clicks ? 'font-semibold' : 'text-muted'}`}>
                  {clicks.toLocaleString('en-US', { notation: 'compact' })}
                  <span className="sr-only"> clicks on </span>
                </span>
                <div className="day-bar mt-1" data-empty={clicks ? undefined : ''} style={{ height: `${(clicks / most) * 96}px` }} />
              </div>
              <time dateTime={date.toLocaleDateString('en-CA')} title={date.toLocaleDateString('en-US', { dateStyle: 'long' })} className="mt-1 block text-muted">
                {i === 6 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' })}
              </time>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <Shares title="Countries" counts={merge(stats.countries.map((c) => ({ ...c, name: countryName(c.name) })))} />
        <Shares title="Where they came from" counts={stats.sources} />
      </div>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

// several unknown codes end up under one name
function merge(counts: Count[]): Count[] {
  const sums = new Map<string, number>();
  for (const { name, clicks } of counts) sums.set(name, (sums.get(name) ?? 0) + clicks);
  return [...sums].map(([name, clicks]) => ({ name, clicks })).sort((a, b) => b.clicks - a.clicks);
}
