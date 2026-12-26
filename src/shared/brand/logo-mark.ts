// two chain links that hook into a heart: "sinta" is someone you love. on a 48 by 48 grid (aky, 2026-12-27)
const link = (x: number, turn: number, rest = '') =>
  `<rect x="-7.5" y="-7.5" width="32" height="15" rx="7.5" transform="translate(${x} 18) rotate(${turn})"${rest}/>`;

// hides the back link wherever the front one covers it, and its end past the point of the heart
const behind = (id: string, width: number) =>
  `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48"><rect width="48" height="48" fill="#fff"/><rect y="24" width="24" height="24" fill="#000"/>${link(13, 45, ` fill="#000" stroke="#000" stroke-width="${width}"`)}</mask>`;

/** one flat color, for the middle of qr codes: texture there would get in a scanner's way */
export const FLAT_MARK =
  behind('sinta-flat', 8.7) +
  `<g fill="none" stroke="currentColor" stroke-width="5.5">${link(13, 45)}<g mask="url(#sinta-flat)">${link(35, 135)}</g></g>`;

/** ink outlines with a rose core, like the icons */
export const INKED_MARK =
  behind('sinta-inked', 7) +
  `<g fill="none"><g mask="url(#sinta-inked)"><g stroke="var(--icon-line)" stroke-width="8.6">${link(35, 135)}</g><g stroke="var(--icon-fill)" stroke-width="3.6">${link(35, 135)}</g></g>` +
  `<g stroke="var(--icon-line)" stroke-width="8.6">${link(13, 45)}</g><g stroke="var(--icon-fill)" stroke-width="3.6">${link(13, 45)}</g></g>`;
