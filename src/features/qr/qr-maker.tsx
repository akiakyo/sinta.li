import { useMemo, useState } from 'react';
import { Button } from '../../shared/button';
import { INKS, makeQr, savePng, saveSvg, svgSrc } from './make-qr';

/** the code, its color and logo, and the downloads. quiet when another button on the screen is the main one. an empty text shows a sample */
export function QrMaker({ text, name, alt, quiet, onMissing }: { text: string; name: string; alt: string; quiet?: boolean; onMissing?: () => void }) {
  const [ink, setInk] = useState<string>(INKS[0].value);
  const [withLogo, setWithLogo] = useState(true);
  const [failed, setFailed] = useState(false);

  const svg = useMemo(() => {
    try {
      return makeQr(text || 'https://sinta.li', ink, withLogo);
    } catch {
      return null;
    }
  }, [text, ink, withLogo]);

  const download = async (kind: 'png' | 'svg') => {
    if (!text) return onMissing?.();
    if (!svg) return;
    setFailed(false);
    try {
      if (kind === 'png') await savePng(svg, name);
      else saveSvg(svg, name);
    } catch {
      setFailed(true);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {svg ? (
        <img src={svgSrc(svg)} alt={text ? alt : 'Sample QR code'} className={`size-64 rounded-2xl border border-line bg-white ${text ? '' : 'opacity-35'}`} />
      ) : (
        <p role="alert" className="py-8 text-center text-danger">
          That’s too much text for one QR code. Try something shorter{withLogo ? ', or take the heart out' : ''}.
        </p>
      )}

      <fieldset className="flex flex-col items-center">
        <legend className="sr-only">QR code color</legend>
        <div className="flex">
          {INKS.map((c) => (
            <label key={c.value} title={c.name} className="grid size-12 cursor-pointer place-items-center">
              <input type="radio" name={`ink-${name}`} checked={ink === c.value} onChange={() => setInk(c.value)} aria-label={c.name} className="peer sr-only" />
              <span
                style={{ background: c.value }}
                className="size-8 rounded-full border border-edge ring-ink ring-offset-3 ring-offset-ground peer-checked:ring-2 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-6 peer-focus-visible:outline-brand"
              />
            </label>
          ))}
        </div>
        <label className="flex min-h-12 cursor-pointer items-center gap-3">
          <input type="checkbox" checked={withLogo} onChange={(e) => setWithLogo(e.target.checked)} className="size-5 accent-brand" />
          Put the heart in the middle
        </label>
      </fieldset>

      <div className="flex flex-wrap justify-center gap-x-5 gap-y-4">
        <Button look={quiet ? 'secondary' : 'primary'} onClick={() => download('png')}>Download PNG</Button>
        <Button look="secondary" onClick={() => download('svg')}>
          Download SVG
        </Button>
      </div>
      {failed && (
        <p role="alert" className="text-sm text-danger">
          The download didn’t work. Try again, or save the SVG instead.
        </p>
      )}
    </div>
  );
}
