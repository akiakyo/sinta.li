import { useState } from 'react';
import { Icon } from './icons/icon';

export function ThemeToggle() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const flip = () => {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('sinta-theme', theme);
    } catch {
      // private browsing: the theme still changes for this visit
    }
    setDark(!dark);
  };
  return (
    <button type="button" onClick={flip} aria-label={dark ? 'Use light theme' : 'Use dark theme'} className="grid size-11 place-items-center text-brand">
      <Icon name={dark ? 'sun' : 'moon'} size={26} />
    </button>
  );
}
