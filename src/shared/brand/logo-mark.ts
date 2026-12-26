// two chain links hooked through each other in the shape of a heart: "sinta" is someone you love. the left one goes
// over at the top and under at the bottom, like a real chain (aky, 2026-12-27). on a 48 by 48 grid
const PLACE = 'translate(24 29.2) scale(.904)';
// 0 0 is the middle of the hook. each link is a long ring that starts up in a corner and ends just past the middle
const ring = (side: 1 | -1) =>
  `<rect x="-8.5" y="-8.5" width="32" height="17" rx="8.5" transform="translate(${side * -13.64} -11.49) rotate(${side === 1 ? 50 : 130})"/>`;
const LEFT = ring(1);
const RIGHT = ring(-1);

/** cuts a link away where the other one passes over it. half is where that happens */
const under = (id: string, over: string, half: 'top' | 'bottom', width: number) =>
  `<clipPath id="${id}-half"><rect x="-30" y="${half === 'top' ? -30 : 0}" width="60" height="30"/></clipPath>` +
  `<mask id="${id}" maskUnits="userSpaceOnUse" x="-30" y="-30" width="60" height="60"><rect x="-30" y="-30" width="60" height="60" fill="#fff"/>` +
  `<g clip-path="url(#${id}-half)" fill="none" stroke="#000" stroke-width="${width}">${over}</g></mask>`;

/** one flat color, for the middle of qr codes: texture there would get in a scanner's way */
export const FLAT_MARK =
  `<g transform="${PLACE}" fill="none" stroke="currentColor" stroke-width="5.6">${under('sinta-flat-l', RIGHT, 'bottom', 8.6)}${under('sinta-flat-r', LEFT, 'top', 8.6)}` +
  `<g mask="url(#sinta-flat-l)">${LEFT}</g><g mask="url(#sinta-flat-r)">${RIGHT}</g></g>`;

const inked = (link: string) => `<g stroke="var(--icon-line)" stroke-width="7">${link}</g><g stroke="var(--icon-fill)" stroke-width="3.3">${link}</g>`;

/** ink outlines with a rose core, like the icons */
export const INKED_MARK =
  `<g transform="${PLACE}" fill="none">${under('sinta-inked', RIGHT, 'bottom', 6.7)}${inked(RIGHT)}<g mask="url(#sinta-inked)">${inked(LEFT)}</g></g>`;
