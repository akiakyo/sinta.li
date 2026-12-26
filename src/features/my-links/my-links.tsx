import { useEffect, useState } from 'react';
import { api, showUrl, shortUrl } from '../../shared/api';
import { Button } from '../../shared/button';
import { CopyButton } from '../../shared/copy-button';
import { Icon } from '../../shared/icons/icon';
import { DeleteDialog } from './delete-dialog';
import { useSavedLinks, type SavedLink } from './saved-links';

type Stat = { slug: string; clicks: number; status: 'live' | 'deleted' | 'blocked' };

export function MyLinks() {
  const links = useSavedLinks();
  const [stats, setStats] = useState<Record<string, Stat>>({});
  const [deleting, setDeleting] = useState<SavedLink>();

  // read once per visit and when the list changes. no polling, to stay inside the free plan
  useEffect(() => {
    if (!links.length) return;
    let current = true;
    api<{ links: Stat[] }>('/clicks', { method: 'POST', body: { links: links.map(({ slug, key }) => ({ slug, key })) } })
      .then((res) => current && setStats(Object.fromEntries(res.links.map((l) => [l.slug, l]))))
      .catch(() => {}); // the list still works without the counts
    return () => {
      current = false;
    };
  }, [links]);

  if (!links.length) return null;
  return (
    <section aria-labelledby="my-links" className="mt-16">
      <h2 id="my-links" className="font-serif text-2xl">
        Your links
      </h2>
      <p className="mt-1 text-muted">Kept in this browser only. Clearing your browsing data clears this list.</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {links.map((link) => {
          const stat = stats[link.slug];
          return (
            <li key={link.slug} className="page-in py-4">
              <div className="flex items-baseline justify-between gap-4">
                <a href={`/${link.slug}+`} className="min-w-0 py-1 font-semibold break-all text-brand underline-offset-4 hover:underline">
                  sinta.li/{link.slug}
                </a>
                {stat && (
                  <span className="shrink-0 text-sm text-muted tabular-nums">
                    {stat.status === 'blocked' ? 'Turned off' : `${stat.clicks.toLocaleString('en-US')} ${stat.clicks === 1 ? 'click' : 'clicks'}`}
                  </span>
                )}
              </div>
              <p className="truncate text-sm text-muted">{showUrl(link.url)}</p>
              <div className="-ml-3 flex">
                <CopyButton look="quiet" icon label="Copy" name={`sinta.li/${link.slug}`} text={shortUrl(link.slug)} />
                <Button look="quiet" className="text-muted" aria-label={`Delete sinta.li/${link.slug}`} onClick={() => setDeleting(link)}>
                  <Icon name="trash" size={22} plain />
                  <span>Delete</span>
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
      {deleting && <DeleteDialog link={deleting} onClose={() => setDeleting(undefined)} />}
    </section>
  );
}
