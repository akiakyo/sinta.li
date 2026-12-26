import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Icon } from './icons/icon';

export function ThemeToggle() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const busy = useRef(false);
  const button = useRef<HTMLButtonElement>(null);

  const apply = () => {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('sinta-theme', theme);
    } catch {
      // private browsing: the theme still changes for this visit
    }
    flushSync(() => setDark(!dark));
  };

  // the new theme opens as a circle from the button, the same as on sintachat
  const flip = async () => {
    if (busy.current) return;
    if (!document.startViewTransition || !document.documentElement.classList.contains('has-motion')) return apply();
    busy.current = true;
    const box = button.current!.getBoundingClientRect();
    const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const change = document.startViewTransition(apply);
    try {
      await change.ready;
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
        { duration: 520, easing: 'cubic-bezier(.22,.85,.3,1)', pseudoElement: '::view-transition-new(root)' },
      );
      await change.finished;
    } catch {
      // the browser skipped the animation. the theme itself has still changed
    } finally {
      busy.current = false;
    }
  };

  return (
    <button ref={button} type="button" onClick={flip} aria-label={dark ? 'Use light theme' : 'Use dark theme'} className="press grid size-11 place-items-center">
      <Icon key={String(dark)} name={dark ? 'sun' : 'moon'} size={28} />
    </button>
  );
}
