import type { ReactNode } from 'react';

/** the collage the tool sits on. sizes are in percent, so it follows the tool as the result makes it taller */
export const Stage = ({ children }: { children: ReactNode }) => (
  <div className="relative overflow-hidden bg-(--art-paper) px-3 pt-5 pb-5 sm:rounded-3xl sm:px-8 sm:pt-8 sm:pb-12">
    <svg aria-hidden="true" className="absolute inset-0 size-full">
      <rect width="24%" height="100%" fill="url(#art-dots)" />
      <rect x="24%" width="40%" height="100%" fill="var(--art-blush)" />
      <rect x="24%" width="40%" height="100%" fill="url(#art-graph)" />
      <rect x="64%" width="28%" height="100%" fill="var(--art-night)" />
      <rect x="92%" width="8%" height="100%" fill="var(--art-butter)" />
      <g className="hidden lg:block" fill="none" strokeLinecap="round">
        <path
          className="underline-draw"
          pathLength={1}
          d="M-10 150C50 90 130 110 116 180S22 260 50 320s180 10 200-70"
          stroke="var(--art-ink)"
          strokeWidth="5"
        />
        <circle cx="93%" cy="190" r="62" fill="var(--art-rose)" filter="url(#art-crayon)" />
        <circle cx="93%" cy="190" r="86" stroke="var(--art-cream)" strokeWidth="1.2" />
        <circle cx="93%" cy="190" r="108" stroke="var(--art-cream)" strokeWidth="1.2" strokeDasharray="1.5 6" />
      </g>
    </svg>
    <div className="relative mx-auto max-w-180">{children}</div>
  </div>
);
