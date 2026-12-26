import type { ReactNode } from 'react';

export const ink = { fill: 'none', stroke: 'var(--art-ink)', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** a collage piece. the colors stay the same in light and dark, like something printed */
export const Frame = ({ label, width = 700, children }: { label: string; width?: number; children: ReactNode }) => (
  <svg viewBox={`0 0 ${width} 250`} role="img" aria-label={label} className="block w-full rounded-xl">
    {children}
    <rect width={width} height="250" filter="url(#art-grain)" />
  </svg>
);

/** one link of the chain, inked and crayoned */
export const ArtLink = ({ at, turn }: { at: [number, number]; turn: number }) => {
  const shape = { x: -30, y: -30, width: 128, height: 60, rx: 30 };
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${turn})`} fill="none">
      <rect {...shape} stroke="var(--art-ink)" strokeWidth="34" />
      <rect {...shape} stroke="var(--art-cream)" strokeWidth="22" />
      <rect {...shape} stroke="var(--art-rose)" strokeWidth="22" filter="url(#art-crayon)" />
    </g>
  );
};
