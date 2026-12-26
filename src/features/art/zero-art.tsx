import type { ReactNode } from 'react';
import { Frame, ink } from './frame';

// four big paper zeros, each made of the thing there is none of (aky, 2026-12-27)
const cream = { ...ink, stroke: 'var(--art-cream)' } as const;

/** a fat crayoned 0. bite cuts a piece out of it */
const Zero = ({ color, mask }: { color: string; mask?: string }) => (
  <g fill="none" mask={mask}>
    <ellipse cx="131" cy="132" rx="60" ry="78" stroke="var(--art-ink)" strokeWidth="46" />
    <ellipse cx="125" cy="125" rx="60" ry="78" stroke="var(--art-ink)" strokeWidth="46" />
    <ellipse cx="125" cy="125" rx="60" ry="78" stroke="var(--art-cream)" strokeWidth="38" />
    <ellipse cx="125" cy="125" rx="60" ry="78" stroke={color} strokeWidth="38" filter="url(#art-crayon)" />
  </g>
);

const Square = ({ label, children }: { label: string; children: ReactNode }) => (
  <Frame width={250} label={label}>
    {children}
  </Frame>
);

export const NoAds = () => (
  <Square label="A paper zero crossing out a megaphone">
    <rect width="250" height="250" fill="var(--art-blush)" />
    <rect width="250" height="250" fill="url(#art-graph)" />
    <rect x="190" width="60" height="250" fill="var(--art-night)" />
    <Zero color="var(--art-rose)" />
    <g transform="rotate(-12 125 125)">
      <path d="M94 114h16l36-22v66l-36-22H94a5 5 0 0 1-5-5v-12a5 5 0 0 1 5-5Z" fill="var(--art-butter)" stroke="var(--art-ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M103 137l5 24h13l-6-21" fill="var(--art-cream)" stroke="var(--art-ink)" strokeWidth="4" strokeLinejoin="round" />
    </g>
    <path d="M70 196 180 54" stroke="var(--art-ink)" strokeWidth="21" strokeLinecap="round" />
    <path d="M70 196 180 54" stroke="var(--art-maroon)" strokeWidth="12" strokeLinecap="round" />
  </Square>
);

export const NoSignUps = () => (
  <Square label="A paper zero with a pencil lying across an empty form">
    <rect width="250" height="250" fill="var(--art-night)" />
    <rect width="70" height="250" fill="var(--art-butter)" />
    <circle cx="125" cy="125" r="112" {...cream} strokeDasharray="1.5 6" />
    <g transform="rotate(5 125 125)">
      <rect x="86" y="68" width="78" height="114" rx="4" fill="var(--art-cream)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M98 104h54M98 124h54M98 144h30" {...ink} strokeWidth={3.5} />
    </g>
    <Zero color="var(--art-blush)" />
    <g transform="rotate(-38 125 125)" stroke="var(--art-ink)" strokeWidth="4" strokeLinejoin="round">
      <path d="M52 184h108v24H52Z" fill="var(--art-rose)" />
      <path d="M52 184h-12a6 6 0 0 0-6 6v12a6 6 0 0 0 6 6h12Z" fill="var(--art-blush)" />
      <path d="M160 184l28 12-28 12Z" fill="var(--art-cream)" />
      <path d="M179 192l9 4-9 4Z" fill="var(--art-ink)" />
      <path d="M56 196h100" strokeWidth="2" />
    </g>
  </Square>
);

export const NoCookies = () => (
  <Square label="A zero that is a cookie with a bite taken out of it">
    <rect width="250" height="250" fill="var(--art-paper)" />
    <rect width="250" height="250" fill="url(#art-dots)" />
    <rect y="176" width="250" height="74" fill="var(--art-maroon)" />
    <defs>
      {/* the ink gets a slightly smaller bite than the dough, which leaves a line along the edge */}
      {[['ink', 0], ['dough', 4]].map(([part, more]) => (
        <mask key={part} id={`bite-${part}`} maskUnits="userSpaceOnUse" x="0" y="0" width="250" height="250">
          <rect width="250" height="250" fill="#fff" />
          <circle cx="196" cy="52" r={22 + +more} />
          <circle cx="172" cy="34" r={18 + +more} />
          <circle cx="210" cy="82" r={16 + +more} />
        </mask>
      ))}
    </defs>
    <ellipse cx="125" cy="125" rx="60" ry="78" fill="none" stroke="var(--art-ink)" strokeWidth="46" mask="url(#bite-ink)" />
    <Zero color="var(--art-butter)" mask="url(#bite-dough)" />
    <g fill="var(--art-ink)">
      <circle cx="104" cy="50" r="7" />
      <circle cx="70" cy="92" r="6" />
      <circle cx="64" cy="142" r="8" />
      <circle cx="88" cy="186" r="6" />
      <circle cx="136" cy="203" r="8" />
      <circle cx="177" cy="172" r="6" />
      <circle cx="186" cy="124" r="7" />
      <circle cx="136" cy="40" r="4" />
    </g>
    <g fill="var(--art-butter)" stroke="var(--art-ink)" strokeWidth="3">
      <circle cx="203" cy="48" r="7" />
      <circle cx="222" cy="66" r="5" />
      <circle cx="214" cy="28" r="4" />
    </g>
  </Square>
);

export const NoPrice = () => (
  <Square label="A zero that is a coin with a peso sign in it">
    <rect width="250" height="250" fill="var(--art-butter)" />
    <rect x="125" width="125" height="250" fill="var(--art-blush)" />
    <rect x="125" width="125" height="250" fill="url(#art-graph)" />
    <circle cx="125" cy="125" r="116" {...ink} strokeWidth={1.1} />
    <ellipse cx="125" cy="125" rx="50" ry="68" fill="var(--art-cream)" />
    <Zero color="var(--art-maroon)" />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" stroke="var(--art-ink)" strokeWidth="8">
      <path d="M112 160V92h14a17 17 0 0 1 0 34h-14" />
      <path d="M99 103h53M99 115h53" strokeWidth="5" />
    </g>
  </Square>
);
