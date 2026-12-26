/** letters pop in one after another, like sintachat's home page. words stay whole when the line wraps.
    the last word can carry a crayon underline that draws itself */
export function Headline({ text, underline, className = '' }: { text: string; underline?: boolean; className?: string }) {
  const words = text.split(' ');
  let count = 0;
  return (
    <h1 aria-label={text} className={`font-serif tracking-tight text-balance ${className}`}>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="relative inline-block whitespace-nowrap">
            {[...word].map((letter, i) => (
              <span key={i} className="letter inline-block" style={{ animationDelay: `${count++ * 22}ms` }}>
                {letter}
              </span>
            ))}
            {underline && w === words.length - 1 && (
              <svg viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-0 h-[0.2em] w-full overflow-visible">
                <path className="underline-draw" pathLength={1} d="M4 10C50 3 120 3 196 8" fill="none" stroke="var(--icon-fill)" strokeWidth="6" strokeLinecap="round" />
              </svg>
            )}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </h1>
  );
}
