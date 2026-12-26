import { Icon } from '../../shared/icons/icon';

const SAMPLE = [
  { slug: 'org-week', to: 'docs.google.com/forms/d/e/1FAIpQLSc…', clicks: 214 },
  { slug: 'block-files', to: 'drive.google.com/drive/folders/1xQ…', clicks: 38 },
];

/** the real "your links" list with sample links in it, on a piece of the collage */
export const ListPreview = () => (
  <figure>
    <div className="relative overflow-hidden rounded-xl bg-(--art-blush) px-4 py-8 sm:px-12 sm:py-10">
      <svg aria-hidden="true" className="absolute inset-0 size-full">
        <rect width="70%" height="100%" fill="url(#art-graph)" />
        <rect x="70%" width="22%" height="100%" fill="var(--art-paper)" />
        <rect x="70%" width="22%" height="100%" fill="url(#art-dots)" />
        <rect x="92%" width="8%" height="100%" fill="var(--art-night)" />
      </svg>
      <ul className="relative divide-y divide-line rounded-2xl bg-ground px-5">
        {SAMPLE.map(({ slug, to, clicks }) => (
          <li key={slug} className="py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-semibold text-brand">sinta.li/{slug}</span>
              <span className="shrink-0 text-sm text-muted tabular-nums">{clicks} clicks</span>
            </div>
            <p className="truncate text-sm text-muted">{to}</p>
            <p aria-hidden="true" className="mt-3 flex gap-6 font-semibold">
              <span className="flex items-center gap-2 text-brand">
                <Icon name="copy" size={22} plain /> Copy
              </span>
              <span className="flex items-center gap-2 text-muted">
                <Icon name="trash" size={22} plain /> Delete
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
    <figcaption className="mt-2 text-sm text-muted">Example links</figcaption>
  </figure>
);
