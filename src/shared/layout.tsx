import { useEffect, type ReactNode } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router';
import { StorageNote } from '../features/storage-note/storage-note';
import { Logo } from './brand/logo';
import { CrayonDefs } from './icons/crayon-defs';
import { Icon } from './icons/icon';
import { Headline } from './motion/headline';
import './motion/motion.css';
import { ThemeToggle } from './theme-toggle';

const NAV = [
  { to: '/', label: 'Shorten', icon: 'link', phone: true },
  { to: '/qr', label: 'QR Code', icon: 'qr', phone: true },
  { to: '/about', label: 'About', icon: 'heart', phone: false },
] as const;

const FOOTER = [
  { title: 'Make', links: [['/', 'Short Link'], ['/qr', 'QR Code']] },
  { title: 'sinta.li', links: [['/about', 'About'], ['/about#what-we-keep', 'What We Keep'], ['/about#rules', 'What Isn’t Allowed']] },
] as const;

export const WIDE = 'mx-auto w-full max-w-280 px-5';

/** brings a #section into view after moving to its page */
function useHashScroll() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, pathname]);
}

export function Layout() {
  useHashScroll();
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-20 rounded-full bg-brand px-6 py-3 font-semibold text-on-brand focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
        Skip to Content
      </a>
      <CrayonDefs />
      <header className={`${WIDE} flex items-center justify-between py-4`}>
        <Link to="/" data-lively className="press flex min-h-11 items-center gap-2 font-serif text-xl text-ink sm:text-2xl">
          <Logo className="size-8 sm:size-9" />
          sinta.li
        </Link>
        <nav aria-label="Main" className="-mr-3 flex items-center">
          {NAV.map(({ to, label, icon, phone }) => (
            <NavLink
              key={to}
              to={to}
              className={`${phone ? 'flex' : 'hidden sm:flex'} min-h-11 items-center px-2 text-[15px] text-nowrap text-muted underline-offset-8 hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-brand aria-[current=page]:underline aria-[current=page]:decoration-2 sm:px-3`}
            >
              <span className="mr-1.5 hidden sm:block">
                <Icon name={icon} size={24} />
              </span>
              {label}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>
      </header>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <footer className="border-t border-line text-[15px] text-muted">
        <div className={`${WIDE} grid grid-cols-2 gap-x-6 gap-y-8 py-12 md:grid-cols-4`}>
          <div className="col-span-2">
            <p className="flex items-center gap-2 font-serif text-2xl text-ink">
              <Logo className="size-9" />
              sinta.li
            </p>
            <p className="mt-2">No ads, and free as always.</p>
          </div>
          {FOOTER.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <p className="font-semibold text-ink">{title}</p>
              <ul className="mt-1">
                {links.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-brand hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className={WIDE}>
          <p className="flex flex-wrap items-center justify-center gap-x-1.5 border-t border-line py-6">
            <span data-lively className="inline-flex items-center gap-1.5">
              Built with heart <Icon name="heart" size={22} /> by the
            </span>
            <span className="inline-flex items-center gap-1.5">
              <a href="https://sintachat.com" className="inline-flex min-h-11 items-center gap-1 font-semibold text-brand underline underline-offset-4">
                <img src="/sintachat.png" alt="" width="28" height="28" />
                SintaChat
              </a>
              developers
            </span>
          </p>
        </div>
      </footer>
      <StorageNote />
      <ScrollRestoration getKey={({ pathname, key }) => (pathname === '/' || pathname === '/qr' ? 'home' : key)} />
    </div>
  );
}

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title.replace(/\.$/, '')} | sinta.li`;
  }, [title]);
}

/** the narrow reading column for every page but home */
export const Page = ({ children }: { children: ReactNode }) => (
  <div className="page-in mx-auto max-w-150 px-5 pt-8 pb-16 sm:pt-12">{children}</div>
);

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  usePageTitle(title);
  return (
    <div className="mb-10">
      <Headline key={title} text={title} className="text-[2.125rem] leading-tight sm:text-5xl" />
      {children && <p className="mt-3 text-lg text-pretty text-muted">{children}</p>}
    </div>
  );
}
