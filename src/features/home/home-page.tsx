import { Link, useLocation } from 'react-router';
import { Icon } from '../../shared/icons/icon';
import { usePageTitle, WIDE } from '../../shared/layout';
import { Headline } from '../../shared/motion/headline';
import { Reveal } from '../../shared/motion/reveal';
import { MyLinks } from '../my-links/my-links';
import { QrTool } from '../qr/qr-tool';
import { ShortenTool } from '../shorten/shorten-tool';
import { Closing } from './closing';
import { Features } from './features';
import { Ideas } from './ideas';
import { Stage } from './stage';
import { Zeros } from './zeros';

const TABS = [
  { to: '/', label: 'Short Link', icon: 'link' },
  { to: '/qr', label: 'QR Code', icon: 'qr' },
] as const;

const INCLUDED = ['Your own endings', 'Click counts', 'Wi-Fi codes'];

/** the tool first, then what it does. both tools stay mounted, so switching tabs loses nothing */
export function HomePage() {
  const { pathname } = useLocation();
  const onQr = pathname.startsWith('/qr');
  usePageTitle(onQr ? 'Free QR code maker' : 'Free short links and QR codes');

  return (
    <>
      <section className={`${WIDE} pt-6 text-center sm:pt-10`}>
        <Headline text="Shorten links with love" underline className="text-[2.5rem] leading-[1.1] sm:text-6xl lg:text-7xl" />
        <p className="page-in mx-auto mt-5 max-w-150 text-lg text-balance text-muted">
          Paste a long link and get a short one with a QR code. Free, with no ads and no sign-up.
        </p>
      </section>

      <div id="make" className="panel-rise mx-auto mt-8 max-w-280 scroll-mt-4 sm:mt-10 sm:px-5">
        <Stage>
          <nav aria-label="What to make" className="flex justify-center gap-2">
            {TABS.map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                preventScrollReset
                aria-current={onQr === (to === '/qr') ? 'page' : undefined}
                className="on-art mb-2 flex min-h-13 items-center gap-2 tab-paper px-4 font-semibold text-(--art-ink) aria-[current=page]:mb-0 aria-[current=page]:bg-ground aria-[current=page]:pb-2 aria-[current=page]:text-ink sm:px-6"
              >
                <Icon name={icon} />
                {label}
              </Link>
            ))}
          </nav>
          <div className="rounded-3xl bg-ground p-5 sm:p-10">
            <div hidden={onQr} className="tab-in">
              <ShortenTool />
            </div>
            <div hidden={!onQr} className="tab-in">
              <QrTool />
            </div>
          </div>
        </Stage>
      </div>

      <ul className={`${WIDE} mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2`}>
        {INCLUDED.map((what) => (
          <li key={what} data-lively className="flex items-center gap-2">
            <Icon name="check" size={24} />
            {what}
          </li>
        ))}
      </ul>

      <div className="mx-auto max-w-150 px-5">
        <MyLinks />
      </div>

      <div className={`${WIDE} space-y-24 py-24 sm:space-y-32 sm:py-32`}>
        <Features />
        <Zeros />
        <Ideas />
      </div>
      <Reveal>
        <Closing />
      </Reveal>
    </>
  );
}
