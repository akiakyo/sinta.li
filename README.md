<p align="center">
  <img src="public/favicon.svg" alt="sinta.li logo: two chain links hooked into a heart" width="112"/>
</p>

<h1 align="center">sinta.li</h1>

<p align="center">
  <b>Shorten links with love.</b><br/>
  A free link shortener and QR code maker for PUPian students and orgs.<br/>
  Live click counts, no ads and no sign-up.<br/>
  <sub>Built with heart by the <a href="https://sintachat.com">SintaChat</a> developers</sub>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/sinta.li-coming_soon-920022?style=plastic" alt="sinta.li-coming soon"/>
  <img src="https://img.shields.io/badge/Price-free-920022?style=plastic" alt="Price-free"/>
  <img src="https://img.shields.io/badge/Ads-none-181717?style=plastic" alt="Ads-none"/>
  <img src="https://img.shields.io/badge/Cookies-none-181717?style=plastic" alt="Cookies-none"/>
  <a href="https://sintachat.com"><img src="https://img.shields.io/badge/From-SintaChat-920022?style=plastic" alt="From-SintaChat"/></a>
</p>

<p align="center">
  <img src="public/og-image.jpg" alt="A long tangled line runs into two links shaped like a heart and comes out as a small QR code" width="820"/>
</p>

---

## Introduction

**sinta.li** turns a long link into a short one people can remember, with a QR code to go with it.

Paste a link, pick your own ending or let us choose one, and share it. You can watch the clicks come in as they happen. There is no account to make, nothing to pay and no ads to get past.

---

## Showcase

<p align="center">
  <img src=".github/readme/home-desktop.png" alt="sinta.li home page on desktop" width="820"/>
</p>

### Shorten a link

<p align="center">
  <img src=".github/readme/home.png" alt="Home page on a phone" width="250"/>
  &nbsp;
  <img src=".github/readme/home-dark.png" alt="Home page in the dark theme" width="250"/>
  &nbsp;
  <img src=".github/readme/result.png" alt="A new short link with its QR code" width="250"/>
</p>
<p align="center"><sub>Home · Dark theme · Your short link and its QR code</sub></p>

### Analytics and QR codes

<p align="center">
  <img src=".github/readme/analytics.png" alt="Clicks by day, countries and sources for one link" width="250"/>
  &nbsp;
  <img src=".github/readme/analytics-dark.png" alt="Link analytics in the dark theme" width="250"/>
  &nbsp;
  <img src=".github/readme/qr.png" alt="The QR code maker" width="250"/>
</p>
<p align="center"><sub>Live link analytics · Dark theme · QR code maker</sub></p>

### Drawn by hand, in code

<p align="center">
  <img src=".github/readme/features.png" alt="Short links, link analytics and QR codes, each with its own collage" width="820"/>
</p>
<p align="center">
  <img src=".github/readme/zeros.png" alt="Four paper zeros: no ads, no sign-ups, no cookies, nothing to pay" width="820"/>
</p>
<p align="center"><sub>Every icon and collage is an SVG made for sinta.li. The links and numbers in these pictures are samples.</sub></p>

---

## About

### Why "sinta"?

**Sinta** is a Filipino word for someone held dear. It is the same word behind SintaChat, and it's why the logo is two links hooked into a heart.

### Built for PUPians

sinta.li is made for students and organizations of the **Polytechnic University of the Philippines (PUP)**, by student developers from PUP. Use it for:

- **Orgs:** event sign-ups, membership forms, and one QR code on the poster
- **Classes:** the block's drive folder, with an ending everyone remembers
- **Students:** portfolios, surveys for research, and bios

Everyone else is welcome to use it too. It's a student project, not an official PUP website.

### We count clicks, not people

A link keeps totals only: how many clicks, in which hour, from which country and from which app or site. Nobody's IP address, device or identity goes into the database, and only the browser that made a link can see its numbers.

---

## Features

**Short links**

- Your own ending, or a random one without look-alike letters
- Add a `+` to any short link to see where it goes before opening it
- Delete a link anytime. Its ending is never given to anyone else

**Link analytics**

- Clicks by day, countries, and where people came from
- New clicks show up by themselves, usually in under a second
- Robots that fetch link previews aren't counted

**QR codes**

- For links, plain text and Wi-Fi
- Five colors, with an optional heart in the middle
- Download as PNG or SVG. Codes are made on your device and never sent to us

**Everywhere**

- Light and dark themes, on plain white or plain black
- Light on low-end phones, and still for people who turn motion off
- Works with a keyboard and a screen reader

---

## Tech stack

<p align="left">
  <img src="https://img.shields.io/badge/React_19-61DAFB?style=plastic&logo=react&logoColor=black" alt="React 19"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=plastic&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=plastic&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4"/>
  <img src="https://img.shields.io/badge/Vite_8-646CFF?style=plastic&logo=vite&logoColor=white" alt="Vite 8"/>
  <img src="https://img.shields.io/badge/Cloudflare_Workers-F38020?style=plastic&logo=cloudflare&logoColor=white" alt="Cloudflare Workers"/>
  <img src="https://img.shields.io/badge/Durable_Objects-F38020?style=plastic&logo=cloudflare&logoColor=white" alt="Durable Objects"/>
  <img src="https://img.shields.io/badge/Turso-181717?style=plastic&logo=turso&logoColor=white" alt="Turso"/>
</p>

```text
Visitor
 |
 v
sinta.li  ->  Cloudflare Worker
 |
 +--> /            the React app
 +--> /my-link     redirect, then add one to its totals
 +--> /api/live    WebSocket  ->  LiveRoom (Durable Object), pushes new counts
 |
 v
Turso (SQLite)     links and click totals
```

### Project structure

```text
sinta.li/
├── src/
│   ├── features/   one folder per screen, plus art for the collages
│   └── shared/     icons, logo, buttons, motion, skeletons
├── worker/
│   ├── links/      link rules, storage and routes
│   ├── stats/      click counts, live updates and uptime
│   └── db/         the Turso connection
├── db/             the database schema
└── scripts/        local database and schema setup
```

---

## Getting started

You need Node.js 24 or newer.

```powershell
git clone https://github.com/akiakyo/sinta.li.git
cd sinta.li
npm install
Copy-Item .dev.vars.example .dev.vars
npm run dev
```

Open http://localhost:3010. Local links are saved in `.local/links.db`, so no account is needed.

| Command | What it does |
| --- | --- |
| `npm run dev` | the site and a local database |
| `npm test` | checks the link rules, click sources and uptime |
| `npm run build` | checks the types and builds the site |

Never commit `.dev.vars` or a database token.

---

## What it costs

Nothing to run, as long as both accounts stay on their free plans:

| Service | Free plan | At the limit |
| --- | --- | --- |
| Cloudflare Workers | 100,000 requests a day | visits fail until midnight UTC, no bill |
| Turso | 5 GB, 10 million writes and 500 million reads a month | keep overages turned off in the Turso settings |

Each visit to a short link is one request, one read and five small writes, so the Turso plan covers about 2 million clicks a month. New totals are pushed to open home pages by a Durable Object, which has its own free 100,000 requests a day and also stops instead of billing. The same connection carries the counts and charts of a visitor's own links, so nothing asks on a timer. The uptime check runs every five minutes on a free cron trigger. The domain name is paid yearly to its registrar.

---

## Releasing

1. Make a free Turso account and a database, then copy its URL and a token.
2. Create the tables:

   ```powershell
   $env:TURSO_URL = "libsql://your-database.turso.io"
   $env:TURSO_TOKEN = "your-token"
   npm run db:schema
   ```

3. Add the `sinta.li` domain to the Cloudflare account, then deploy and save the two secrets:

   ```powershell
   npx wrangler whoami
   npm run deploy
   npx wrangler secret put TURSO_URL
   npx wrangler secret put TURSO_TOKEN
   ```

Later releases only need `npm run deploy`.

### Turn off a bad link

Run this in the Turso SQL console. Visitors then see that the link was turned off.

```sql
UPDATE links SET status = 'blocked' WHERE slug = 'the-ending';
```

The date on the terms, privacy and cookies pages is in `src/features/legal/legal-page.tsx`. Change it when their words change.

---

## Contact

Found a harmful link, or have a question? Write to [official.sintachat@gmail.com](mailto:official.sintachat@gmail.com).

<p align="left">
  <a href="https://sintachat.com"><img src="https://img.shields.io/badge/Website-sintachat.com-920022?style=plastic&logo=googlechrome&logoColor=white" alt="Website-sintachat.com"/></a>
  <a href="https://www.facebook.com/officialsintachat"><img src="https://img.shields.io/badge/Facebook-@officialsintachat-1877F2?style=plastic&logo=facebook&logoColor=white" alt="Facebook-@officialsintachat"/></a>
  <a href="https://www.instagram.com/sintachat"><img src="https://img.shields.io/badge/Instagram-@sintachat-E4405F?style=plastic&logo=instagram&logoColor=white" alt="Instagram-@sintachat"/></a>
  <a href="https://www.tiktok.com/@sintachat"><img src="https://img.shields.io/badge/TikTok-@sintachat-000000?style=plastic&logo=tiktok&logoColor=white" alt="TikTok-@sintachat"/></a>
</p>

---

<p align="center">
  <img src="public/favicon.svg" alt="" width="48"/><br/>
  <b>sinta.li</b> · Est. 2026<br/>
  Built with heart by the <img src="public/sintachat.png" alt="" width="20" align="center"/> <a href="https://sintachat.com">SintaChat</a> developers<br/>
  <sub>© 2026 SintaChat. All rights reserved.</sub>
</p>
