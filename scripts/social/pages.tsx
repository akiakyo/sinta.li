// the pictures for our social pages, made from the site's own logo, icons and collage art (aky, 2026-12-27)
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import cat from '../../public/sintachat.png';
import { ChartArt } from '../../src/features/art/chart-art';
import { HeartLinks } from '../../src/features/art/heart-links';
import { PhoneArt } from '../../src/features/art/phone-art';
import { NoAds, NoCookies, NoPrice, NoSignUps } from '../../src/features/art/zero-art';
import { INKED_MARK } from '../../src/shared/brand/logo-mark';
import { CrayonDefs } from '../../src/shared/icons/crayon-defs';
import { Icon, type IconName } from '../../src/shared/icons/icon';

const Mark = ({ size }: { size: number }) => (
  <svg viewBox="0 0 48 48" width={size} height={size} style={{ flex: 'none' }}>
    <g filter="url(#crayon-big)" dangerouslySetInnerHTML={{ __html: INKED_MARK }} />
  </svg>
);
const Name = ({ size }: { size: number }) => (
  <div className="name" style={{ fontSize: size, gap: size * 0.22 }}>
    <Mark size={size * 1.15} />
    sinta.li
  </div>
);

type Strip = [width: number, fill: string, pattern?: string];
/** the striped paper ground. widths are parts of the whole */
const Paper = ({ w, h, strips, children }: { w: number; h: number; strips: Strip[]; children?: ReactNode }) => {
  const total = strips.reduce((sum, [n]) => sum + n, 0);
  let x = 0;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w * 2} height={h * 2} className="paper">
      {strips.map(([n, fill, pattern], i) => {
        const at = x;
        const width = (n / total) * w;
        x += width;
        return (
          <g key={i}>
            <rect x={at} width={width + 0.5} height={h} fill={`var(--art-${fill})`} />
            {pattern && <rect x={at} width={width} height={h} fill={`url(#art-${pattern})`} />}
          </g>
        );
      })}
      {children}
      <rect width={w} height={h} filter="url(#art-grain)" />
    </svg>
  );
};
const ring = (cx: number, cy: number, r: number, color = 'ink', dashed = false) => (
  <circle cx={cx} cy={cy} r={r} fill="none" stroke={`var(--art-${color})`} strokeWidth="1.2" strokeDasharray={dashed ? '1.5 6' : undefined} />
);
const Line = ({ d, color = 'ink' }: { d: string; color?: string }) => (
  <path d={d} fill="none" stroke={`var(--art-${color})`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
);

const Post = ({ title, text, dark, children }: { title: ReactNode; text: string; dark?: boolean; children: ReactNode }) => (
  <div className={`post ${dark ? 'dark' : ''}`}>
    <div className="words">
      <Name size={50} />
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
    <div className="art">{children}</div>
  </div>
);

const Story = ({ title, text, foot }: { title: ReactNode; text: string; foot: string }) => (
  <div className="story">
    <Paper w={540} h={960} strips={[[16, 'paper', 'dots'], [62, 'blush', 'graph'], [22, 'night']]}>
      {ring(270, 520, 196)}
      {ring(270, 520, 222, 'ink', true)}
      <Line d="M-10 380C60 330 100 390 74 440S-6 520 40 566s96-10 100-66" />
      <Line d="M400 500h20" />
      <Line d="M424 500h130" color="cream" />
      <g transform="translate(270 540) scale(1.42)">
        <HeartLinks at={[0, 0]} />
      </g>
    </Paper>
    <div className="slip top">
      <Name size={64} />
      <h1>{title}</h1>
    </div>
    <div className="slip foot">
      <p>{text}</p>
      <b>{foot}</b>
    </div>
  </div>
);

const Zero = ({ art, what }: { art: ReactNode; what: string }) => (
  <div>
    {art}
    <h2>{what}</h2>
  </div>
);
const Use = ({ icon, what, more }: { icon: IconName; what: string; more: string }) => (
  <li>
    <Icon name={icon} size={150} />
    <div>
      <h2>{what}</h2>
      <p>{more}</p>
    </div>
  </li>
);

const wide = (w: number, h: number, size: number) => (
  <div className="cover">
    <Paper w={w / 2} h={h / 2} strips={[[20, 'paper', 'dots'], [60, 'blush', 'graph'], [13, 'night'], [7, 'butter']]}>
      <Line d={`M-10 ${h * 0.12}C40 ${h * 0.02} 110 ${h * 0.05} 96 ${h * 0.2}S10 ${h * 0.34} 50 ${h * 0.42}s${w * 0.05} ${h * 0.02} ${w * 0.095} ${-h * 0.1}`} />
      <circle cx={w * 0.465} cy={h * 0.25} r={h * 0.1} fill="var(--art-rose)" filter="url(#art-crayon)" />
      {ring(w * 0.465, h * 0.25, h * 0.14, 'cream')}
      {ring(w * 0.465, h * 0.25, h * 0.175, 'cream', true)}
    </Paper>
    <div className="slip">
      <Name size={size} />
      <p style={{ fontSize: size * 0.27 }}>Free short links and QR codes for PUPian students and orgs</p>
    </div>
  </div>
);

/** the wide teaser. without the name it only hints, for posting before the site is ours to show, on white (aky, 2026-12-27) */
const Teaser = ({ named }: { named?: boolean }) => (
  <div className="teaser">
    <div className="say">
      {named && <Name size={84} />}
      <h1>Something is coming.</h1>
      <p>It’s short, it’s free, and it’s made for PUPian students and orgs.</p>
      <small>
        Built with heart by the <img src={cat} alt="" /> <b>SintaChat</b> developers
      </small>
    </div>
    <Paper w={570} h={540} strips={[[20, 'paper', 'dots'], [54, 'blush', 'graph'], [17, 'maroon'], [9, 'butter']]}>
      {ring(270, 270, 226)}
      {ring(270, 270, 250, 'ink', true)}
      <Line d="M-10 120C50 40 104 84 82 160S-4 276 42 346s74 8 84-58" />
      <Line d="M430 262h160" color="cream" />
      <g transform="translate(270 304) scale(1.75)">
        <HeartLinks at={[0, 0]} />
      </g>
    </Paper>
  </div>
);

const PAGES: { file: string; w: number; h: number; body: ReactNode }[] = [
  { file: 'profile/profile-light', w: 1080, h: 1080, body: <div className="face"><Mark size={760} /></div> },
  { file: 'profile/profile-dark', w: 1080, h: 1080, body: <div className="face dark"><Mark size={760} /></div> },
  {
    file: 'profile/profile-art',
    w: 1080,
    h: 1080,
    body: (
      <Paper w={540} h={540} strips={[[30, 'butter'], [70, 'blush', 'graph']]}>
        {ring(270, 270, 236)}
        <g transform="translate(270 302) scale(1.72)">
          <HeartLinks at={[0, 0]} />
        </g>
      </Paper>
    ),
  },
  { file: 'covers/facebook-cover', w: 1640, h: 720, body: wide(1640, 720, 150) },
  { file: 'covers/x-header', w: 1500, h: 500, body: wide(1500, 500, 120) },
  {
    file: 'posts/01-coming-soon',
    w: 1080,
    h: 1350,
    body: (
      <Post dark title="Something short is coming." text="Free short links and QR codes, made for PUPian students and orgs.">
        <Paper w={540} h={400} strips={[[24, 'paper', 'dots'], [50, 'blush', 'graph'], [18, 'maroon'], [8, 'butter']]}>
          {ring(270, 200, 180)}
          <Line d="M-10 90C40 30 90 60 74 120S0 210 40 262s84 4 100-62" />
          <Line d="M400 200h150" color="cream" />
          <g transform="translate(270 232) scale(1.36)">
            <HeartLinks at={[0, 0]} />
          </g>
        </Paper>
      </Post>
    ),
  },
  {
    file: 'posts/02-your-own-ending',
    w: 1080,
    h: 1350,
    body: (
      <Post title="Long link? Give it a short name." text="Paste it, write your own ending, and share something people can remember.">
        <Paper w={540} h={400} strips={[[22, 'butter'], [56, 'blush', 'graph'], [22, 'night']]}>
          {ring(270, 200, 190)}
        </Paper>
        <div className="names">
          <div className="long">https://docs.google.com/forms/d/e/1FAIpQLSc-example-registration-form-2027/viewform?usp=sf</div>
          <div className="short">
            <span>sinta.li/</span>
            <b>org-week</b>
          </div>
        </div>
      </Post>
    ),
  },
  { file: 'posts/03-live-analytics', w: 1080, h: 1350, body: <Post dark title="Watch the clicks come in." text="See clicks by day, by country and by app, live. We count clicks, not people."><ChartArt /></Post> },
  { file: 'posts/04-qr-codes', w: 1080, h: 1350, body: <Post title="A QR code with every link." text="Five colors, PNG or SVG. Good for posters, booths and the Wi-Fi password."><PhoneArt /></Post> },
  {
    file: 'posts/05-zeros',
    w: 1080,
    h: 1350,
    body: (
      <div className="post zeros">
        <div className="head">
          <Name size={50} />
          <h1>What you won’t find here</h1>
        </div>
        <div className="grid">
          <Zero art={<NoAds />} what="0 ads" />
          <Zero art={<NoSignUps />} what="0 sign-ups" />
          <Zero art={<NoCookies />} what="0 cookies" />
          <Zero art={<NoPrice />} what="₱0 to pay" />
        </div>
      </div>
    ),
  },
  {
    file: 'posts/06-for-pupians',
    w: 1080,
    h: 1350,
    body: (
      <div className="post uses">
        <Paper w={540} h={675} strips={[[14, 'maroon'], [78, 'paper', 'dots'], [8, 'butter']]} />
        <div className="sheet">
          <Name size={50} />
          <h1>Built for PUPians</h1>
          <ul>
            <Use icon="pin" what="Orgs" more="Event sign-ups, and one code on the poster" />
            <Use icon="cap" what="Classes" more="The block’s drive folder, easy to remember" />
            <Use icon="chat" what="Students" more="Research surveys, portfolios and bios" />
          </ul>
          <small>A student project, not an official PUP website.</small>
        </div>
      </div>
    ),
  },
  { file: 'pubmats/something-is-coming', w: 2180, h: 1080, body: <Teaser /> },
  { file: 'pubmats/something-is-coming-with-name', w: 2180, h: 1080, body: <Teaser named /> },
  { file: 'stories/story-coming-soon', w: 1080, h: 1920, body: <Story title="Coming soon" text="Free short links and QR codes for PUPian students and orgs" foot="From the SintaChat developers" /> },
  { file: 'stories/story-launch', w: 1080, h: 1920, body: <Story title="Shorten links with love." text="Paste a long link, get a short one with a QR code. No ads, no sign-up." foot="Try it at sinta.li" /> },
];

export const pages = PAGES.map(({ file, w, h, body }) => ({
  file,
  w,
  h,
  html: renderToStaticMarkup(
    <>
      <CrayonDefs />
      {body}
    </>,
  ),
}));
