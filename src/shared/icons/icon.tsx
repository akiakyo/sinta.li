import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import './icon.css';

// sinta.li's own crayon icons: rose fill, cream highlights and ink outlines, on a 48 grid (aky, 2026-12-27).
// the colors are theme tokens, so the ink turns light on the black ground. the i- classes are in icon.css.
const joined = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const line = { ...joined, stroke: 'var(--icon-line)', strokeWidth: 3, fill: 'none' } as const;
const rose = { ...line, fill: 'var(--icon-fill)' } as const;
const paper = { ...line, fill: 'var(--icon-paper)' } as const;
const wait = (s: number) => ({ '--wait': `${s}s` }) as CSSProperties;

// an ink stroke with a rose core
const Rope = ({ d }: { d: string }) => (
  <>
    <path d={d} {...line} strokeWidth={9} />
    <path d={d} {...line} stroke="var(--icon-fill)" strokeWidth={3.6} />
  </>
);

const icons = {
  link: (
    <>
      <g className="i-left">
        <Rope d="M27 32.5 21.5 38a8 8 0 0 1-11.5-11.5L16 20.5a8 8 0 0 1 11.5 0" />
      </g>
      <g className="i-right">
        <Rope d="M21 15.5 26.5 10a8 8 0 0 1 11.5 11.5L32 27.5a8 8 0 0 1-11.5 0" />
      </g>
    </>
  ),
  qr: (
    <>
      <g className="i-pop">
        <rect x="6" y="6" width="15" height="15" rx="3" {...rose} />
        <path d="M13.5 13.5h.01" {...line} strokeWidth={5} />
      </g>
      <g className="i-pop" style={wait(0.1)}>
        <rect x="27" y="6" width="15" height="15" rx="3" {...rose} />
        <path d="M34.5 13.5h.01" {...line} strokeWidth={5} />
      </g>
      <g className="i-pop" style={wait(0.2)}>
        <rect x="6" y="27" width="15" height="15" rx="3" {...rose} />
        <path d="M13.5 34.5h.01" {...line} strokeWidth={5} />
      </g>
      <g className="i-pop" style={wait(0.3)}>
        <path d="M28.5 28.5h5v5M41 28.5v5M28.5 41v-2M35 41h6" {...line} strokeWidth={4} />
      </g>
    </>
  ),
  wifi: (
    <>
      <path d="M24 41 4.5 18a29 29 0 0 1 39 0L24 41Z" {...rose} />
      <path className="i-rise" style={wait(0.1)} d="M10 24.3a21 21 0 0 1 28 0" {...line} />
      <path className="i-rise" d="M24 41 14.5 29.8a14 14 0 0 1 19 0L24 41Z" {...paper} />
    </>
  ),
  copy: (
    <>
      <rect x="6" y="6" width="25" height="27" rx="4" {...paper} />
      <g className="i-left">
        <rect x="17" y="15" width="25" height="27" rx="4" {...rose} />
        <path d="M24 25h11M24 33h7" {...line} />
      </g>
    </>
  ),
  trash: (
    <>
      <path d="M11 15h26l-2.5 25a3 3 0 0 1-3 2.5h-15a3 3 0 0 1-3-2.5L11 15Z" {...rose} />
      <path d="M20 23v12M28 23v12" {...line} />
      <g className="i-lid">
        <path d="M18 9.5V6h12v3.5" {...line} />
        <rect x="6" y="9" width="36" height="7" rx="2.5" {...paper} />
      </g>
    </>
  ),
  eye: (
    <>
      <path d="M3.5 24C9 14.5 16 10 24 10s15 4.5 20.5 14C39 33.5 32 38 24 38S9 33.5 3.5 24Z" {...paper} />
      <g className="i-look">
        <circle cx="24" cy="24" r="8.5" {...rose} />
        <path d="M24 24h.01" {...line} strokeWidth={6} />
      </g>
    </>
  ),
  box: (
    <>
      <path d="M8 18h32v21a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V18Z" {...rose} />
      <path d="M19 26h10" {...line} />
      <g className="i-lid">
        <rect x="5" y="7" width="38" height="11" rx="2.5" {...paper} />
      </g>
    </>
  ),
  shield: (
    <>
      <path d="M24 4.5 39 10v12c0 10.2-6.4 17.8-15 21-8.6-3.2-15-10.8-15-21V10l15-5.5Z" {...rose} />
      <path className="i-draw" pathLength={1} d="M18 17.5 30 29.5" {...line} strokeWidth={4} />
      <path className="i-draw" pathLength={1} style={wait(0.25)} d="M30 17.5 18 29.5" {...line} strokeWidth={4} />
    </>
  ),
  heart: (
    <g className="i-beat">
      <path d="M24 41.5C10 32 5 25 5 17.5A10 10 0 0 1 24 13a10 10 0 0 1 19 4.5C43 25 38 32 24 41.5Z" {...rose} />
      <path d="M12 18.5a4.5 4.5 0 0 1 3.5-4.5" {...line} stroke="var(--icon-paper)" />
    </g>
  ),
  sun: (
    <>
      <g className="i-spin">
        <path d="M24 3.5v4M24 40.5v4M3.5 24h4M40.5 24h4M9.5 9.5l2.8 2.8M35.7 35.7l2.8 2.8M38.5 9.5l-2.8 2.8M12.3 35.7l-2.8 2.8" {...line} strokeWidth={3.5} />
      </g>
      <circle cx="24" cy="24" r="10" {...rose} />
    </>
  ),
  moon: (
    <>
      <g className="i-turn">
        <path d="M40.5 29A18 18 0 0 1 19 7.5 18 18 0 1 0 40.5 29Z" {...rose} />
      </g>
      <g className="i-pop" style={wait(0.25)}>
        <path d="M36 6v8M32 10h8" {...line} />
      </g>
    </>
  ),
  chart: (
    <>
      <g className="i-grow">
        <rect x="8" y="26" width="8" height="15" rx="1.5" {...paper} />
      </g>
      <g className="i-grow" style={wait(0.1)}>
        <rect x="20" y="17" width="8" height="24" rx="1.5" {...rose} />
      </g>
      <g className="i-grow" style={wait(0.2)}>
        <rect x="32" y="7" width="8" height="34" rx="1.5" {...rose} />
      </g>
      <path d="M4.5 41.5h39" {...line} />
    </>
  ),
  check: (
    <>
      <circle cx="24" cy="24" r="18.5" {...rose} />
      <path className="i-draw" pathLength={1} d="M15.5 24.5l6 6 11-12.5" {...line} strokeWidth={4} />
    </>
  ),
  cookie: (
    <>
      <path d="M25 5a7 7 0 0 0 8.5 8.500A7 7 0 0 0 43 22.5 19 19 0 1 1 25 5Z" {...rose} />
      <g className="i-pop">
        <path d="M18 19h.01M29 25h.01M17 31h.01M28 35h.01" {...line} strokeWidth={5} />
      </g>
      <g className="i-pop" style={wait(0.2)}>
        <path d="M39 6h.01M43 13h.01" {...line} strokeWidth={4} />
      </g>
    </>
  ),
  cap: (
    <>
      <path d="M12 23v11c3 4 7 5.5 12 5.500S33 38 36 34V23" {...paper} />
      <g className="i-hop">
        <path d="M24 9 45 19.5 24 30 3 19.5 24 9Z" {...rose} />
      </g>
      <g className="i-turn">
        <path d="M41 22v12M41 38h.01" {...line} strokeWidth={3.5} />
      </g>
    </>
  ),
  pin: (
    <g className="i-hop">
      <path d="M24 43.500S38 31 38 19a14 14 0 0 0-28 0c0 12 14 24.5 14 24.500Z" {...rose} />
      <circle cx="24" cy="19" r="5.5" {...paper} />
    </g>
  ),
  cup: (
    <>
      <path d="M35 23h3.500a5.5 5.5 0 0 1 0 11H34" {...line} />
      <path d="M8 19h28v13a9 9 0 0 1-9 9H17a9 9 0 0 1-9-9V19Z" {...rose} />
      <g className="i-rise">
        <path d="M16 12.500c-2-3 2-4 0-7M27 12.500c-2-3 2-4 0-7" {...line} />
      </g>
    </>
  ),
  chat: (
    <>
      <path d="M6 13a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H22l-9 8v-8h-2a5 5 0 0 1-5-5V13Z" {...rose} />
      <g className="i-hop">
        <path d="M16 20h.01" {...line} strokeWidth={4.5} />
      </g>
      <g className="i-hop" style={wait(0.12)}>
        <path d="M24 20h.01" {...line} strokeWidth={4.5} />
      </g>
      <g className="i-hop" style={wait(0.24)}>
        <path d="M32 20h.01" {...line} strokeWidth={4.5} />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

/** always next to words or inside a labeled button, so it stays hidden from screen readers.
    plain leaves the crayon texture off, for lists where dozens would slow a cheap phone down */
export function Icon({ name, size = 28, plain }: { name: IconName; size?: number; plain?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el || plain) return;
    let timer = 0;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        el.dataset.play = '';
        // taken off again so the hover can play it a second time
        timer = window.setTimeout(() => delete el.dataset.play, 1500);
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      clearTimeout(timer);
    };
  }, [name, plain]);

  return (
    <svg ref={svg} viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="icon shrink-0">
      <g filter={plain ? undefined : 'url(#crayon)'}>{icons[name]}</g>
    </svg>
  );
}
