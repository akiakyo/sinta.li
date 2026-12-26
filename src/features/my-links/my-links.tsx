import { useEffect, useState } from 'react';
import { showUrl, shortUrl } from '../../shared/api';
import { Button } from '../../shared/button';
import { CopyButton } from '../../shared/copy-button';
import { Icon } from '../../shared/icons/icon';
import { Bone, Skeleton } from '../../shared/skeleton/skeleton';
import { LinkAnalytics } from '../analytics/link-analytics';
import { useLive, watch } from '../analytics/live';
import { DeleteDialog } from './delete-dialog';
import { useSavedLinks, type SavedLink } from './saved-links';

export function MyLinks() {
  const links = useSavedLinks();
  const { counts, counted, failed } = useLive();
  const [open, setOpen] = useState<string>();
  const [deleting, setDeleting] = useState<SavedLink>();

  useEffect(() => watch(links, open), [links, open]);

  if (!links.length) return null;
  return (
    <section aria-labelledby="my-links" className="mt-16">
      <h2 id="my-links" className="font-serif text-2xl">
        Your links
      </h2>
      <p className="mt-1 text-muted">Kept in this browser only. Clearing your browsing data clears this list.</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {links.map((link) => {
          const stat = counts[link.slug];
          return (
            <li key={link.slug} className="page-in py-4">
              <div className="flex items-baseline justify-between gap-4">
                <a href={`/${link.slug}+`} className="min-w-0 py-1 font-semibold break-all text-brand hover:text-brand-hover">
                  sinta.li/{link.slug}
                </a>
                {!stat && !failed && counted !== links && (
                  <Skeleton label="Counting clicks">
                    <Bone className="h-4 w-14" />
                  </Skeleton>
                )}
                {stat && (
                  <span key={stat.clicks} className="count-in shrink-0 text-sm text-muted tabular-nums">
                    {stat.status === 'blocked' ? 'Turned off' : `${stat.clicks.toLocaleString('en-US')} ${stat.clicks === 1 ? 'click' : 'clicks'}`}
                  </span>
                )}
              </div>
              <p className="truncate text-sm text-muted">{showUrl(link.url)}</p>
              <div className="-ml-3 flex">
                <CopyButton look="quiet" icon label="Copy" name={`sinta.li/${link.slug}`} text={shortUrl(link.slug)} />
                <Button
                  look="quiet"
                  aria-expanded={open === link.slug}
                  aria-label={`Analytics for sinta.li/${link.slug}`}
                  onClick={() => setOpen(open === link.slug ? undefined : link.slug)}
                >
                  <Icon name="chart" size={22} plain />
                  <span>Analytics</span>
                </Button>
                <Button look="quiet" className="text-muted" aria-label={`Delete sinta.li/${link.slug}`} onClick={() => setDeleting(link)}>
                  <Icon name="trash" size={22} plain />
                  <span>Delete</span>
                </Button>
              </div>
              {open === link.slug && <LinkAnalytics slug={link.slug} />}
            </li>
          );
        })}
      </ul>
      {deleting && <DeleteDialog link={deleting} onClose={() => setDeleting(undefined)} />}
    </section>
  );
}
