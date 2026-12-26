import type { ReactNode } from 'react';

// sinta.li's own crayon icons: rose fill, cream highlights and ink outlines, on a 48 grid (aky, 2026-12-27).
// the colors are theme tokens, so the ink turns light on the black ground.
const joined = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const line = { ...joined, stroke: 'var(--icon-line)', strokeWidth: 3, fill: 'none' } as const;
const rose = { ...line, fill: 'var(--icon-fill)' } as const;
const paper = { ...line, fill: 'var(--icon-paper)' } as const;

// an ink stroke with a rose core
const Rope = ({ d }: { d: string }) => (
  <>
    <path d={d} {...line} strokeWidth={9} />
    <path d={d} {...line} stroke="var(--icon-fill)" strokeWidth={3.6} />
  </>
);

const icons = {
  link: (
    <>
      <Rope d="M27 32.5 21.5 38a8 8 0 0 1-11.5-11.5L16 20.5a8 8 0 0 1 11.5 0" />
      <Rope d="M21 15.5 26.5 10a8 8 0 0 1 11.5 11.500L32 27.500a8 8 0 0 1-11.5 0" />
    </>
  ),
  qr: (
    <>
      <rect x="6" y="6" width="15" height="15" rx="3" {...rose} />
      <rect x="27" y="6" width="15" height="15" rx="3" {...rose} />
      <rect x="6" y="27" width="15" height="15" rx="3" {...rose} />
      <path d="M13.5 13.500h.01M34.5 13.500h.01M13.5 34.500h.01" {...line} strokeWidth={5} />
      <path d="M28.5 28.500h5v5M41 28.500v5M28.5 41v-2M35 41h6" {...line} strokeWidth={4} />
    </>
  ),
  pen: (
    <>
      <path d="M9 39l2.5-9L31 10.500a3.5 3.5 0 0 1 5 0l1.5 1.500a3.5 3.5 0 0 1 0 5L18 36.5 9 39Z" {...rose} />
      <path d="M11.5 30 18 36.5 9 39l2.5-9Z" {...paper} />
      <path d="M27.5 14l6.5 6.5" {...line} />
    </>
  ),
  note: (
    <>
      <path d="M9 6h30v24L28 42H9V6Z" {...rose} />
      <path d="M39 30H28v12l11-12Z" {...paper} />
      <path d="M16 15h16M16 23h9" {...line} />
    </>
  ),
  wifi: (
    <>
      <path d="M24 41 4.5 18a29 29 0 0 1 39 0L24 41Z" {...rose} />
      <path d="M24 41 14.5 29.800a14 14 0 0 1 19 0L24 41Z" {...paper} />
      <path d="M10 24.300a21 21 0 0 1 28 0" {...line} />
    </>
  ),
  key: (
    <>
      <path d="M24 26 40 10M34 16l5 5M29 21l4 4" {...line} strokeWidth={9} />
      <path d="M24 26 40 10M34 16l5 5M29 21l4 4" {...line} stroke="var(--icon-fill)" strokeWidth={3.6} />
      <circle cx="17" cy="32" r="10.5" {...rose} />
      <circle cx="15.5" cy="33.5" r="3.8" {...paper} />
    </>
  ),
  copy: (
    <>
      <rect x="6" y="6" width="25" height="27" rx="4" {...paper} />
      <rect x="17" y="15" width="25" height="27" rx="4" {...rose} />
      <path d="M24 25h11M24 33h7" {...line} />
    </>
  ),
  trash: (
    <>
      <path d="M11 15h26l-2.5 25a3 3 0 0 1-3 2.500h-15a3 3 0 0 1-3-2.500L11 15Z" {...rose} />
      <path d="M18 9.500V6h12v3.5" {...line} />
      <rect x="6" y="9" width="36" height="7" rx="2.5" {...paper} />
      <path d="M20 23v12M28 23v12" {...line} />
    </>
  ),
  eye: (
    <>
      <path d="M3.5 24C9 14.5 16 10 24 10s15 4.5 20.5 14C39 33.5 32 38 24 38S9 33.5 3.5 24Z" {...paper} />
      <circle cx="24" cy="24" r="8.5" {...rose} />
      <path d="M24 24h.01" {...line} strokeWidth={6} />
    </>
  ),
  box: (
    <>
      <path d="M8 18h32v21a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V18Z" {...rose} />
      <rect x="5" y="7" width="38" height="11" rx="2.5" {...paper} />
      <path d="M19 26h10" {...line} />
    </>
  ),
  shield: (
    <>
      <path d="M24 4.5 39 10v12c0 10.2-6.4 17.8-15 21-8.6-3.2-15-10.8-15-21V10l15-5.500Z" {...rose} />
      <path d="M18 17.5 30 29.500M30 17.5 18 29.5" {...line} strokeWidth={4} />
    </>
  ),
  heart: (
    <>
      <path d="M24 41.500C10 32 5 25 5 17.500A10 10 0 0 1 24 13a10 10 0 0 1 19 4.500C43 25 38 32 24 41.500Z" {...rose} />
      <path d="M12 18.500a4.5 4.5 0 0 1 3.5-4.5" {...line} stroke="var(--icon-paper)" />
    </>
  ),
  sun: (
    <>
      <path d="M24 3.500v4M24 40.500v4M3.5 24h4M40.5 24h4M9.5 9.500l2.8 2.800M35.7 35.700l2.8 2.800M38.5 9.500l-2.8 2.800M12.3 35.700l-2.8 2.8" {...line} strokeWidth={3.5} />
      <circle cx="24" cy="24" r="10" {...rose} />
    </>
  ),
  moon: (
    <>
      <path d="M40.5 29A18 18 0 0 1 19 7.5 18 18 0 1 0 40.5 29Z" {...rose} />
      <path d="M36 6v8M32 10h8" {...line} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

/** always next to words or inside a labeled button, so it stays hidden from screen readers.
    plain leaves the crayon texture off, for lists where dozens would slow a cheap phone down */
export const Icon = ({ name, size = 28, plain }: { name: IconName; size?: number; plain?: boolean }) => (
  <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="shrink-0">
    <g filter={plain ? undefined : 'url(#crayon)'}>{icons[name]}</g>
  </svg>
);
