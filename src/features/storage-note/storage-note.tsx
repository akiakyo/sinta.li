import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { Button } from '../../shared/button';
import { Icon } from '../../shared/icons/icon';

const NAME = 'sinta-note';

const seen = () => {
  try {
    return localStorage.getItem(NAME) === 'seen';
  } catch {
    return false;
  }
};

/** there are no cookies to accept here, so this tells people instead of asking them */
export function StorageNote() {
  const [open, setOpen] = useState(() => !seen());
  const bar = useRef<HTMLElement>(null);
  if (!open) return null;
  const close = () => {
    try {
      localStorage.setItem(NAME, 'seen');
    } catch {
      // private browsing: it stays closed for this visit
    }
    if (!document.documentElement.classList.contains('has-motion')) return setOpen(false);
    // it goes back down the way it came, a little faster
    const leave = bar.current!.animate({ transform: 'translateY(100%)' }, { duration: 200, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'forwards' });
    leave.onfinish = () => setOpen(false);
  };
  return (
    <aside ref={bar} aria-label="About cookies" className="on-art note-in fixed inset-x-0 bottom-0 z-10 border-t border-(--art-ink)/20 bg-(--art-blush) text-(--art-ink)">
      <div className="mx-auto flex max-w-280 flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex flex-1 items-start gap-3" data-lively>
          <Icon name="cookie" size={40} />
          <p className="text-[15px] leading-snug text-pretty">
            <strong className="block">Our website has no cookies.</strong>
            We ate them all. No ads and no trackers either: your list of links and your theme stay in this browser.{' '}
            <Link to="/about#what-we-keep" className="font-semibold text-(--art-maroon) underline underline-offset-2">
              See what we keep
            </Link>
          </p>
        </div>
        <Button onClick={close} className="mr-1 mb-1 self-center">
          Got It
        </Button>
      </div>
    </aside>
  );
}
