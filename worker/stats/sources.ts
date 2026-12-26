// a short fixed list, so a made-up referrer can't fill the database with rows
const SOURCES: [string, RegExp][] = [
  ['SintaChat', /(^|\.)sintachat\.com$/],
  ['Messenger', /(^|\.)(messenger\.com|m\.me)$/],
  ['Facebook', /(^|\.)(facebook\.com|fb\.com|fb\.me)$/],
  ['Instagram', /(^|\.)instagram\.com$/],
  ['TikTok', /(^|\.)tiktok\.com$/],
  ['YouTube', /(^|\.)(youtube\.com|youtu\.be)$/],
  ['X', /(^|\.)(x\.com|twitter\.com|t\.co)$/],
  ['Reddit', /(^|\.)reddit\.com$/],
  ['Discord', /(^|\.)(discord\.com|discordapp\.com)$/],
  ['Telegram', /(^|\.)(telegram\.org|t\.me)$/],
  ['Google', /(^|\.)google\.[a-z.]+$/],
];

export function sourceOf(referrer: string | null): string {
  if (!referrer) return 'Direct';
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    return SOURCES.find(([, match]) => match.test(host))?.[0] ?? 'Other websites';
  } catch {
    return 'Direct';
  }
}

/** apps fetch a link to draw its preview card. those still get the redirect but aren't clicks. cubot is a phone brand */
export const isRobot = (agent: string | null) =>
  /(?<!cu)bot\b|crawler|spider|facebookexternalhit|facebookcatalog|^whatsapp\/|skypeuripreview|headlesschrome/i.test(agent ?? '');
