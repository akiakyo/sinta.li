import type { ReactNode } from 'react';

export const ink = { fill: 'none', stroke: 'var(--art-ink)', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** a collage piece. the colors stay the same in light and dark, like something printed */
export const Frame = ({ label, children }: { label: string; children: ReactNode }) => (
  <svg viewBox="0 0 700 250" role="img" aria-label={label} className="mb-10 block w-full rounded-xl">
    {children}
    <rect width="700" height="250" filter="url(#art-grain)" />
  </svg>
);

/** one link of the chain, inked and crayoned */
export const ArtLink = ({ at, turn, size = 1 }: { at: [number, number]; turn: number; size?: number }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${turn}) scale(${size})`} fill="none">
    <rect x="-30" y="-30" width="128" height="60" rx="30" stroke="var(--art-ink)" strokeWidth="34" />
    <rect x="-30" y="-30" width="128" height="60" rx="30" stroke="var(--art-ink)" strokeWidth="22" />
    <rect x="-30" y="-30" width="128" height="60" rx="30" stroke="var(--art-cream)" strokeWidth="22" />
    <rect x="-30" y="-30" width="128" height="60" rx="30" stroke="var(--art-rose)" strokeWidth="22" filter="url(#art-crayon)" />
  </g>
);
