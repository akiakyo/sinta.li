import { encode } from 'uqr';
import { FLAT_MARK } from '../../shared/brand/logo-mark';

export const INKS = [
  { name: 'Maroon', value: '#920022' },
  { name: 'Black', value: '#141414' },
  { name: 'Blue', value: '#12408f' },
  { name: 'Green', value: '#0b5a3a' },
  { name: 'Purple', value: '#54278f' },
] as const;

const QUIET = 4; // the empty border scanners need

/** the code as an svg string. throws when the text is too long to fit */
export function makeQr(text: string, ink: string, withLogo: boolean): string {
  // the logo covers the middle, so those codes carry the most backup data
  const { data, size } = encode(text, { ecc: withLogo ? 'H' : 'M', border: 0 });
  const full = size + QUIET * 2;
  const inEye = (x: number, y: number) => (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
  // odd, so it lines up with whole squares around the center
  const hole = withLogo ? Math.floor((size * 0.22) / 2) * 2 + 1 : 0;
  const from = (size - hole) / 2;
  const inHole = (x: number, y: number) => x >= from && x < from + hole && y >= from && y < from + hole;

  let dots = '';
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!data[y][x] || inEye(x, y) || inHole(x, y)) continue;
      let run = 1;
      while (x + run < size && data[y][x + run] && !inEye(x + run, y) && !inHole(x + run, y)) run++;
      dots += `M${x + QUIET} ${y + QUIET}h${run}v1h-${run}z`;
      x += run - 1;
    }
  }
  const eyes = [[0, 0], [size - 7, 0], [0, size - 7]]
    .map(([x, y]) => {
      const [ex, ey] = [x + QUIET, y + QUIET];
      return `<rect x="${ex + 0.5}" y="${ey + 0.5}" width="6" height="6" rx="1.6" fill="none" stroke="${ink}"/><rect x="${ex + 2}" y="${ey + 2}" width="3" height="3" rx=".8" fill="${ink}"/>`;
    })
    .join('');
  const middle = withLogo ? `<svg x="${from + QUIET + 0.5}" y="${from + QUIET + 0.5}" width="${hole - 1}" height="${hole - 1}" viewBox="0 0 48 48" color="${ink}">${FLAT_MARK}</svg>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" width="${full * 8}" height="${full * 8}"><rect width="${full}" height="${full}" fill="#fff"/><path d="${dots}" fill="${ink}" shape-rendering="crispEdges"/>${eyes}${middle}</svg>`;
}

export const svgSrc = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

function save(blob: Blob, name: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

export const saveSvg = (svg: string, name: string) => save(new Blob([svg], { type: 'image/svg+xml' }), `${name}.svg`);

export async function savePng(svg: string, name: string) {
  const image = new Image();
  image.src = svgSrc(svg);
  await image.decode();
  const canvas = document.createElement('canvas');
  // whole pixels per square keep the edges sharp in print
  const units = Number(/viewBox="0 0 (\d+)/.exec(svg)![1]);
  canvas.width = canvas.height = units * Math.ceil(1200 / units);
  canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
  if (!blob) throw new Error('no png');
  save(blob, `${name}.png`);
}
