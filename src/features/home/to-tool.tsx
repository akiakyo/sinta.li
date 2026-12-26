import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { buttonClass, type Look } from '../../shared/button';

let asked = false;

/** a button further down the page that goes back up to the tool, on the right tab */
export const ToTool = ({ to, look, className = '', children }: { to: '/' | '/qr'; look: Look; className?: string; children: ReactNode }) => (
  <Link to={to} preventScrollReset onClick={(e) => (asked = !(e.metaKey || e.ctrlKey || e.shiftKey))} className={`${buttonClass(look)} ${className}`}>
    {children}
  </Link>
);

/** scrolls once the router has finished moving, because it stops any scroll that started before that */
export function useToTool() {
  const { key, pathname } = useLocation();
  useEffect(() => {
    if (!asked) return;
    asked = false;
    const smooth = document.documentElement.classList.contains('has-motion');
    document.getElementById('make')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
    // on a phone this would throw the keyboard up mid-scroll
    if (matchMedia('(pointer: fine)').matches) document.getElementById(pathname.startsWith('/qr') ? 'qr-text' : 'url')?.focus({ preventScroll: true });
  }, [key, pathname]);
}
