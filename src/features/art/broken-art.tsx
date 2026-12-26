import { ArtLink, Frame, ink } from './frame';

/** two links that have come apart */
export const BrokenArt = () => (
  <Frame label="Two chain links that have come apart">
    <rect width="700" height="250" fill="var(--art-night)" />
    <rect width="350" height="250" fill="var(--art-paper)" />
    <rect width="350" height="250" fill="url(#art-dots)" />
    <rect x="600" width="100" height="250" fill="var(--art-butter)" />
    <circle cx="350" cy="125" r="105" {...ink} strokeWidth={1.1} />
    <path d="M350 20a105 105 0 0 1 0 210" fill="none" stroke="var(--art-cream)" strokeWidth="1.1" />
    <path d="M-10 160c60-60 90 40 150-20M560 100c50-50 80 40 150-10" {...ink} strokeWidth={4} />
    <ArtLink at={[170, 140]} turn={-12} />
    <ArtLink at={[460, 105]} turn={16} />
    <path d="M350 85V60M328 92l-12-20" {...ink} strokeWidth={3} />
    <path d="M352 85V60M372 92l12-20" fill="none" stroke="var(--art-cream)" strokeWidth="3" strokeLinecap="round" />
  </Frame>
);
