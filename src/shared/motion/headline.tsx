/** letters pop in one after another, like sintachat's home page. words stay whole when the line wraps */
export function Headline({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ');
  let count = 0;
  return (
    <h1 aria-label={text} className={`font-serif tracking-tight text-balance ${className}`}>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {[...word].map((letter, i) => (
              <span key={i} className="letter inline-block" style={{ animationDelay: `${count++ * 22}ms` }}>
                {letter}
              </span>
            ))}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </h1>
  );
}
