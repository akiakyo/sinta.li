import type { ReactNode } from 'react';
import { Reveal } from '../../shared/motion/reveal';
import { NoAds, NoCookies, NoPrice, NoSignUps } from '../art/zero-art';

// only numbers that are true today
const ZEROS: { art: ReactNode; what: string; more: string }[] = [
  { art: <NoAds />, what: '0 ads', more: 'on any page' },
  { art: <NoSignUps />, what: '0 sign-ups', more: 'just paste a link' },
  { art: <NoCookies />, what: '0 cookies', more: 'and no trackers' },
  { art: <NoPrice />, what: '₱0 to pay', more: 'there’s no paid plan' },
];

export const Zeros = () => (
  <section aria-labelledby="zeros">
    <Reveal>
      <h2 id="zeros" className="text-center font-serif text-4xl tracking-tight text-balance sm:text-5xl">
        What you won’t find here
      </h2>
    </Reveal>
    <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
      {ZEROS.map(({ art, what, more }, i) => (
        <li key={what} className="text-center">
          <Reveal wait={i * 0.05}>
            {art}
            <p className="mt-4 font-serif text-2xl">{what}</p>
            <p className="mt-1 text-muted">{more}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);
