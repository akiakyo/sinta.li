import { Link, useLocation } from 'react-router';
import { Logo } from '../../shared/brand/logo';
import { Icon } from '../../shared/icons/icon';
import { usePageTitle, WIDE } from '../../shared/layout';
import { Headline } from '../../shared/motion/headline';
import { Reveal } from '../../shared/motion/reveal';
import { LiveStats } from '../analytics/live-stats';
import { MyLinks } from '../my-links/my-links';
import { QrTool } from '../qr/qr-tool';
import { ShortenTool } from '../shorten/shorten-tool';
import { Closing } from './closing';
import { Features } from './features';
import { Ideas } from './ideas';
import { Stage } from './stage';
import { useToTool } from './to-tool';
import { Zeros } from './zeros';
import './folder.css';

const TABS = [
  { to: '/', label: 'Short Link', icon: 'link' },
  { to: '/qr', label: 'QR Code', icon: 'qr' },
] as const;

/** the tool first, then what it does. both tools stay mounted, so switching tabs loses nothing */
export function HomePage() {
  const { pathname } = useLocation();
  const onQr = pathname.startsWith('/qr');
  useToTool();
  usePageTitle(onQr ? 'Free QR code maker' : 'Free short links and QR codes');

  return (
    <>
      <section className={`${WIDE} pt-6 text-center sm:pt-10`}>
        {/* the name itself is the headline (aky, 2026-12-27) */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <Logo big className="page-in size-16 shrink-0 sm:size-24 lg:size-28" />
          <Headline text="sinta.li" className="text-6xl leading-[1.1] sm:text-7xl lg:text-8xl" />
        </div>
        <p className="page-in mx-auto mt-5 max-w-150 text-lg text-balance text-muted">
          A free link shortener and QR code maker for PUPian students and orgs. No ads, no sign-up.
        </p>
      </section>

      <div id="make" className="panel-rise mx-auto mt-8 max-w-280 scroll-mt-4 sm:mt-10 sm:px-5">
        <Stage>
          <nav aria-label="What to make" className="flex items-end justify-center gap-2">
            {TABS.map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                preventScrollReset
                aria-current={onQr === (to === '/qr') ? 'page' : undefined}
                className="on-art folder-tab flex min-h-12 items-center justify-center gap-2 px-4 font-semibold text-ink aria-[current=page]:min-h-14 sm:min-w-44 sm:px-6"
              >
                <Icon name={icon} />
                {label}
              </Link>
            ))}
          </nav>
          <div className="folder-sheet p-5 pt-7 sm:p-10">
            <div hidden={onQr} className="tab-in">
              <ShortenTool />
            </div>
            <div hidden={!onQr} className="tab-in">
              <QrTool />
            </div>
          </div>
        </Stage>
      </div>

      <LiveStats />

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
