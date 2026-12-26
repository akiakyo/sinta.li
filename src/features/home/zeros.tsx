import { Reveal } from '../../shared/motion/reveal';

// only numbers that are true today
const ZEROS = [
  { number: '0', what: 'Ads', more: 'on any page' },
  { number: '0', what: 'Sign-ups', more: 'just paste a link' },
  { number: '0', what: 'Cookies', more: 'and no trackers' },
  { number: '₱0', what: 'To pay', more: 'there’s no paid plan' },
];

export const Zeros = () => (
  <section aria-labelledby="zeros">
    <Reveal>
      <h2 id="zeros" className="text-center font-serif text-4xl tracking-tight text-balance sm:text-5xl">
        What you won’t find here
      </h2>
    </Reveal>
    <ul className="mt-12 grid grid-cols-2 gap-y-10 md:grid-cols-4">
      {ZEROS.map(({ number, what, more }, i) => (
        <li key={what} className="border-line px-2 text-center odd:border-r md:not-last:border-r">
          <Reveal wait={i * 0.05}>
            <p className="font-serif text-6xl sm:text-7xl">{number}</p>
            <p className="mt-2 text-lg font-semibold">{what}</p>
            <p className="text-muted">{more}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);
