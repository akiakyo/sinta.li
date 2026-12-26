import { useEffect, type ReactNode } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { Logo } from './brand/logo';
import { CrayonDefs } from './icons/crayon-defs';
import { Icon } from './icons/icon';
import { ThemeToggle } from './theme-toggle';

const NAV = [['/', 'Shorten', 'link'], ['/qr', 'QR Code', 'qr']] as const;

export function Layout() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-150 flex-col px-5">
      <CrayonDefs />
      <header className="flex items-center justify-between pt-4 sm:pt-6">
        <Link to="/" className="flex min-h-11 items-center gap-2 font-serif text-xl text-ink sm:text-2xl">
          <Logo className="size-8 sm:size-9" />
          sinta.li
        </Link>
        <nav aria-label="Main" className="-mr-3 flex items-center">
          {NAV.map(([to, label, icon]) => (
            <NavLink
              key={to}
              to={to}
              className="flex min-h-11 items-center px-2 text-nowrap text-[15px] text-muted underline-offset-8 hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-brand aria-[current=page]:underline aria-[current=page]:decoration-2 sm:px-3"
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
      <main className="flex-1 pt-12 pb-16 sm:pt-16">
        <Outlet />
      </main>
      <footer className="border-t border-line py-8 text-center text-[15px] text-pretty text-muted">
        <p className="flex flex-wrap items-center justify-center gap-x-1.5">
          <span className="inline-flex items-center gap-1.5">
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
        <p>No ads, and free as always.</p>
        <Link to="/about" className="mt-2 inline-flex min-h-11 items-center text-brand underline underline-offset-4">
          About sinta.li
        </Link>
      </footer>
    </div>
  );
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  useEffect(() => {
    document.title = `${title.replace(/\.$/, '')} | sinta.li`;
  }, [title]);
  return (
    <div className="mb-10">
      <h1 className="font-serif text-[2.125rem] leading-tight tracking-tight text-balance text-ink sm:text-5xl">{title}</h1>
      {children && <p className="mt-3 text-lg text-pretty text-muted">{children}</p>}
    </div>
  );
}
