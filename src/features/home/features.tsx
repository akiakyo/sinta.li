import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { buttonClass } from '../../shared/button';
import { Logo } from '../../shared/brand/logo';
import { Icon } from '../../shared/icons/icon';
import { Reveal } from '../../shared/motion/reveal';
import { ChartArt } from '../art/chart-art';
import { LinkArt } from '../art/link-art';
import { PhoneArt } from '../art/phone-art';
import { toTool } from './to-tool';

// only things that work today. each one is art, words, what is in it, and a way to try it (aky, 2026-12-27)
const PARTS: { art: ReactNode; title: string; text: string; has: string[]; to: string; action: string }[] = [
  {
    art: <LinkArt />,
    title: 'Short links',
    text: 'Turn an address nobody can type into one people remember. Write the ending yourself, like sinta.li/org-week, or let us pick one.',
    has: ['Your own ending', 'No look-alike letters', 'Check it with a +', 'Delete anytime'],
    to: '/',
    action: 'Shorten a Link',
  },
  {
    art: <ChartArt />,
    title: 'Link analytics',
    text: 'Open any of your links and watch the clicks come in. We count clicks, not people, so nobody gets followed around.',
    has: ['Updates live', 'Clicks by day', 'Countries', 'Where they came from'],
    to: '/',
    action: 'Make a Link to Track',
  },
  {
    art: <PhoneArt />,
    title: 'QR codes',
    text: 'Every short link comes with one. You can also make a code for plain text, or for the Wi-Fi so guests stop asking.',
    has: ['Five colors', 'PNG and SVG', 'Wi-Fi codes', 'Made on your device'],
    to: '/qr',
    action: 'Make a QR Code',
  },
];

export const Features = () => (
  <section aria-labelledby="features">
    <Reveal className="text-center">
      <Logo className="mx-auto size-20" />
      <h2 id="features" className="mt-4 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
        What comes with every link
      </h2>
    </Reveal>
    <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-3">
      {PARTS.map(({ art, title, text, has, to, action }, i) => (
        <li key={title}>
          <Reveal wait={i * 0.05} className="flex h-full flex-col">
            {art}
            <h3 className="mt-6 font-serif text-2xl">{title}</h3>
            <p className="mt-2 text-pretty text-muted">{text}</p>
            <ul className="mt-5 mb-6 grid grid-cols-2 gap-x-3 gap-y-2.5 md:grid-cols-1 lg:grid-cols-2">
              {has.map((what) => (
                <li key={what} className="flex items-start gap-2 text-[0.9375rem]/6">
                  <Icon name="check" size={22} plain />
                  {what}
                </li>
              ))}
            </ul>
            <Link to={to} preventScrollReset onClick={toTool} className={`mt-auto self-start ${buttonClass('secondary')}`}>
              {action}
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);
