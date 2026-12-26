import { Frame, ink } from './frame';
import { HeartLinks } from './heart-links';

/** a long, tangled line goes into the heart and comes out short and straight */
export const LinkArt = () => (
  <Frame width={339} label="A long tangled line runs into two chain links hooked into a heart and comes out straight">
    <rect width="339" height="250" fill="var(--art-paper)" />
    <rect width="110" height="250" fill="url(#art-dots)" />
    <rect x="110" width="180" height="250" fill="var(--art-night)" />
    <rect x="290" width="49" height="250" fill="var(--art-butter)" />
    <circle cx="200" cy="125" r="114" fill="none" stroke="var(--art-cream)" strokeWidth="1.1" strokeDasharray="1.5 6" />
    <path d="M-10 50C30 0 76 30 62 84S0 150 22 188s74 6 84-52" {...ink} strokeWidth={4} />
    <path d="M296 125h50" {...ink} strokeWidth={4} />
    <HeartLinks at={[200, 148]} />
  </Frame>
);
