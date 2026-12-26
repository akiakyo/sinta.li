import { useEffect, useState } from 'react';
import { Button, type Look } from './button';
import { Icon } from './icons/icon';

export function CopyButton({ text, look, label = 'Copy Link', name, icon }: { text: string; look?: Look; label?: string; name?: string; icon?: boolean }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  useEffect(() => {
    if (state === 'idle') return;
    const timer = setTimeout(() => setState('idle'), 2500);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <Button
      look={look}
      aria-label={state === 'idle' && name ? `${label} ${name}` : undefined}
      onClick={() => navigator.clipboard.writeText(text).then(() => setState('copied'), () => setState('failed'))}
    >
      {icon && <Icon name="copy" size={22} plain />}
      <span aria-live="polite">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Couldn’t Copy' : label}</span>
    </Button>
  );
}
