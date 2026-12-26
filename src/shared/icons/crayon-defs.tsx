// the hand-drawn look: a slight wobble on the edges and paper grain, the same hand as cogniadevs (aky, 2026-12-27).
// drawn once in the layout. for still things only, never on something that moves (low-end phones).
export const CrayonDefs = () => (
  <svg width="0" height="0" aria-hidden="true" className="absolute">
    <defs>
      <filter id="crayon" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="4" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="1.1" xChannelSelector="R" yChannelSelector="G" result="rough" />
        <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="9" result="grain" />
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.5" result="mask" />
        <feComposite in="rough" in2="mask" operator="in" />
      </filter>
      <filter id="art-crayon" x="-30%" y="-30%" width="160%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.45" result="mask" />
        <feComposite in="SourceGraphic" in2="mask" operator="in" />
      </filter>
      <filter id="art-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="7" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0 0.12  0 0 0 0.32 -0.06" />
      </filter>
      <pattern id="art-dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.1" fill="var(--art-ink)" opacity="0.32" />
      </pattern>
      <pattern id="art-graph" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M16 0H0V16" fill="none" stroke="var(--art-maroon)" strokeWidth="0.6" opacity="0.4" />
      </pattern>
      <pattern id="art-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 0V5" stroke="var(--art-ink)" strokeWidth="1.1" />
      </pattern>
    </defs>
  </svg>
);
