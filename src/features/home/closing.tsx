import { Icon } from '../../shared/icons/icon';
import { Link } from 'react-router';
import { buttonClass } from '../../shared/button';

export const Closing = () => (
  <section aria-labelledby="closing" className="on-art relative overflow-hidden bg-(--art-blush) px-5 py-20 text-center text-(--art-ink) sm:py-28">
    <svg aria-hidden="true" className="absolute inset-0 size-full">
      <rect width="100%" height="100%" fill="url(#art-graph)" />
      <rect width="12%" height="100%" fill="var(--art-night)" />
      <rect x="88%" width="12%" height="100%" fill="var(--art-butter)" />
      <g fill="none" stroke="var(--art-ink)" strokeWidth="1.2">
        <circle cx="50%" cy="50%" r="250" />
        <circle cx="50%" cy="50%" r="290" strokeDasharray="1.5 6" />
      </g>
    </svg>
    <div className="relative mx-auto max-w-150 px-[8%] sm:px-0" data-lively>
      <span className="inline-block">
        <Icon name="heart" size={72} />
      </span>
      <h2 id="closing" className="mt-4 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
        Got a long link?
      </h2>
      <p className="mt-4 text-lg text-balance">Paste it in and get a short one with its own QR code.</p>
      <Link
        to="/"
        preventScrollReset
        onClick={() => document.getElementById('make')?.scrollIntoView({ behavior: document.documentElement.classList.contains('has-motion') ? 'smooth' : 'auto' })}
        className={`mt-8 ${buttonClass('primary')}`}
      >
        Shorten a Link
      </Link>
    </div>
  </section>
);
