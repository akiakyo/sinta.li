import { useMemo } from 'react';
import { makeQr, svgSrc } from '../qr/make-qr';
import { Frame, ink } from './frame';

/** a phone reading a code off a wall */
export function PhoneArt() {
  const code = useMemo(() => svgSrc(makeQr('https://sinta.li/qr', '#1c1014', false)), []);
  return (
    <Frame width={339} label="A phone held up to a QR code on a poster">
      <rect width="339" height="250" fill="var(--art-butter)" />
      <rect width="150" height="250" fill="var(--art-night)" />
      <circle cx="150" cy="125" r="104" {...ink} strokeWidth={1.1} />
      <path d="M150 21a104 104 0 0 0 0 208" fill="none" stroke="var(--art-cream)" strokeWidth="1.1" />
      <g transform="rotate(-5 120 120)">
        <rect x="56" y="38" width="130" height="164" rx="4" fill="var(--art-rose)" filter="url(#art-crayon)" />
        <rect x="48" y="30" width="130" height="164" rx="4" fill="var(--art-cream)" stroke="var(--art-ink)" strokeWidth="2.4" />
        <rect x="62" y="44" width="102" height="102" fill="#fff" />
        <image href={code} x="62" y="44" width="102" height="102" />
        <path d="M66 162h94M66 176h58" {...ink} strokeWidth={4} />
      </g>
      <g transform="rotate(9 250 150)">
        <rect x="206" y="72" width="88" height="160" rx="14" fill="var(--art-ink)" />
        <rect x="213" y="84" width="74" height="132" rx="5" fill="var(--art-blush)" />
        <path d="M226 116v-12h12M262 104h12v12M274 152v12h-12M238 164h-12v-12" {...ink} strokeWidth={4} />
        <path d="M250 147c-9-6-13-11-13-16a6.5 6.5 0 0 1 13-3 6.5 6.5 0 0 1 13 3c0 5-4 10-13 16Z" fill="var(--art-rose)" stroke="var(--art-ink)" strokeWidth="2.4" />
        <path d="M228 184h44M228 196h26" {...ink} strokeWidth={3} />
      </g>
    </Frame>
  );
}
