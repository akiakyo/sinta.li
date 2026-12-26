import { ArtLink, Frame, ink } from './frame';

/** a long, tangled line goes into the heart and comes out short and straight */
export const LinkArt = () => (
  <Frame width={339} label="A long tangled line runs into two links shaped like a heart and comes out straight">
    <rect width="339" height="250" fill="var(--art-paper)" />
    <rect width="110" height="250" fill="url(#art-dots)" />
    <rect x="110" width="180" height="250" fill="var(--art-night)" />
    <rect x="290" width="49" height="250" fill="var(--art-butter)" />
    <circle cx="200" cy="125" r="112" fill="none" stroke="var(--art-cream)" strokeWidth="1.1" strokeDasharray="1.5 6" />
    <path d="M-10 70C30 20 70 40 60 90S5 150 25 180s70 10 78-40-25-90 7-90" {...ink} strokeWidth={4} />
    <path d="M110 50c30 0 34 75 60 75" {...ink} stroke="var(--art-cream)" strokeWidth={4} />
    <path d="M230 125h60" {...ink} stroke="var(--art-cream)" strokeWidth={4} />
    <path d="M290 125h60" {...ink} strokeWidth={4} />
    <defs>
      <mask id="link-behind" maskUnits="userSpaceOnUse" x="80" y="0" width="240" height="250">
        <rect x="80" width="240" height="250" fill="#fff" />
        <rect x="80" y="125" width="120" height="125" fill="#000" />
        <rect x="-47" y="-47" width="162" height="94" rx="47" transform="translate(153 84) rotate(45)" fill="#000" />
      </mask>
    </defs>
    <g mask="url(#link-behind)">
      <ArtLink at={[247, 84]} turn={135} />
    </g>
    <ArtLink at={[153, 84]} turn={45} />
  </Frame>
);
