import { useMemo } from 'react';
import { makeQr, svgSrc } from '../qr/make-qr';
import { ArtLink, Frame, ink } from './frame';

/** a long, tangled line goes into the heart and comes out as a small code */
export function HomeArt() {
  const code = useMemo(() => svgSrc(makeQr('https://sinta.li', '#1c1014', false)), []);
  return (
    <Frame label="A long tangled line runs into two links shaped like a heart and comes out as a small QR code">
      <rect width="700" height="250" fill="var(--art-paper)" />
      <rect width="230" height="250" fill="url(#art-dots)" />
      <rect x="230" width="240" height="250" fill="var(--art-blush)" />
      <rect x="230" width="240" height="250" fill="url(#art-graph)" />
      <rect x="470" width="180" height="250" fill="var(--art-night)" />
      <rect x="650" width="50" height="250" fill="var(--art-butter)" />

      <circle cx="350" cy="125" r="118" {...ink} strokeWidth={1.1} />
      <circle cx="350" cy="125" r="150" {...ink} strokeWidth={1.1} strokeDasharray="1.5 6" />
      <g fill="none" stroke="var(--art-cream)" strokeWidth="1.1">
        <circle cx="560" cy="125" r="84" opacity="0.8" />
        <circle cx="560" cy="125" r="100" opacity="0.6" strokeDasharray="1.5 6" />
      </g>

      <path
        d="M-10 70C40 20 90 40 80 90S20 150 40 180s90 10 100-40S110 50 150 50s50 60 20 100-40 60 0 60 40-85 100-85"
        {...ink}
        strokeWidth={4}
      />
      <path d="M400 125h80" {...ink} strokeWidth={4} />
      <path d="M470 125h40" {...ink} stroke="var(--art-cream)" strokeWidth={4} />

      <defs>
        <mask id="home-behind" maskUnits="userSpaceOnUse" x="230" y="0" width="240" height="250">
          <rect x="230" width="240" height="250" fill="#fff" />
          <rect x="230" y="125" width="120" height="125" fill="#000" />
          <rect x="-47" y="-47" width="162" height="94" rx="47" transform="translate(303 84) rotate(45)" fill="#000" />
        </mask>
      </defs>
      <g mask="url(#home-behind)">
        <ArtLink at={[397, 84]} turn={135} />
      </g>
      <ArtLink at={[303, 84]} turn={45} />

      <g transform="rotate(-6 560 125)">
        <rect x="517" y="84" width="96" height="96" rx="6" fill="var(--art-rose)" filter="url(#art-crayon)" />
        <rect x="510" y="76" width="96" height="96" rx="6" fill="#fff" stroke="var(--art-ink)" strokeWidth="2.4" />
        <image href={code} x="513" y="79" width="90" height="90" />
      </g>
    </Frame>
  );
}
