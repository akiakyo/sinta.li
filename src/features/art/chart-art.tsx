import { Frame, ink } from './frame';

const BARS = [46, 78, 62, 108, 90, 150];

/** clicks stacking up day by day, with a heart on the best one */
export const ChartArt = () => (
  <Frame width={339} label="Paper bars growing taller, with a heart above the tallest">
    <rect width="339" height="250" fill="var(--art-blush)" />
    <rect width="339" height="250" fill="url(#art-graph)" />
    <rect x="248" width="91" height="250" fill="var(--art-night)" />
    <circle cx="248" cy="96" r="78" {...ink} strokeWidth={1.1} />
    <path d="M248 18a78 78 0 0 1 0 156" fill="none" stroke="var(--art-cream)" strokeWidth="1.1" />
    {BARS.map((h, i) => {
      const x = 34 + i * 46;
      const best = i === BARS.length - 1;
      return (
        <g key={x}>
          <rect x={x + 5} y={211 - h} width="34" height={h + 5} rx="3" fill="var(--art-ink)" />
          <rect x={x} y={206 - h} width="34" height={h + 4} rx="3" fill="var(--art-cream)" stroke="var(--art-ink)" strokeWidth="2.4" />
          <rect x={x + 2} y={208 - h} width="30" height={h} rx="2" fill={best ? 'var(--art-rose)' : i % 2 ? 'var(--art-maroon)' : 'var(--art-butter)'} filter="url(#art-crayon)" />
        </g>
      );
    })}
    <path d="M18 211h230" {...ink} strokeWidth={4} />
    <path d="M248 211h73" {...ink} stroke="var(--art-cream)" strokeWidth={4} />
    <path d="M281 47c-15-10-21-18-21-26a10.500 10.500 0 0 1 21-4.500 10.500 10.500 0 0 1 21 4.500c0 8-6 16-21 26Z" fill="var(--art-rose)" stroke="var(--art-cream)" strokeWidth="2.4" />
  </Frame>
);
