const Ring = ({ side }: { side: 1 | -1 }) => (
  <rect x={-34} y={-34} width={128} height={68} rx={34} transform={`translate(${side * -54.6} -46) rotate(${side === 1 ? 50 : 130})`} />
);

const Inked = ({ side }: { side: 1 | -1 }) => (
  <>
    <g stroke="var(--art-ink)" strokeWidth="29"><Ring side={side} /></g>
    <g stroke="var(--art-cream)" strokeWidth="18"><Ring side={side} /></g>
    <g stroke="var(--art-rose)" strokeWidth="18" filter="url(#art-crayon)"><Ring side={side} /></g>
  </>
);

/** the logo as a big collage piece: two links hooked through each other. the left one is over at the top, under below */
export const HeartLinks = ({ at }: { at: [number, number] }) => (
  <g transform={`translate(${at[0]} ${at[1]})`} fill="none">
    <defs>
      <clipPath id="hook-below">
        <rect x="-120" width="240" height="120" />
      </clipPath>
      <mask id="hook" maskUnits="userSpaceOnUse" x="-120" y="-120" width="240" height="240">
        <rect x="-120" y="-120" width="240" height="240" fill="#fff" />
        <g clipPath="url(#hook-below)" stroke="#000" strokeWidth="28">
          <Ring side={-1} />
        </g>
      </mask>
    </defs>
    <Inked side={-1} />
    <g mask="url(#hook)">
      <Inked side={1} />
    </g>
  </g>
);
