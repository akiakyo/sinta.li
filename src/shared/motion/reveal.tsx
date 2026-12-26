import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/** fades and rises the first time it scrolls into view */
export function Reveal({ children, className = '', wait = 0 }: { children: ReactNode; className?: string; wait?: number }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.shown = '';
        watch.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <div ref={box} className={`reveal ${className}`} style={{ '--wait': `${wait}s` } as CSSProperties}>
      {children}
    </div>
  );
}
