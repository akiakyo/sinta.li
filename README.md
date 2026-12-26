# sinta.li

A free link shortener and QR code maker. No ads, no sign-up. Built with heart by the SintaChat developers.

React, TypeScript and Tailwind CSS on Vite, served by one Cloudflare Worker. Links are kept in Turso.

## Run it

```powershell
npm install
Copy-Item .dev.vars.example .dev.vars
npm run dev
```

Open http://localhost:3010. Local links are saved in `.local/links.db`, so no account is needed.

`npm test` checks the link rules. `npm run build` checks the types and builds the site.

## What it costs

Nothing to run, as long as both accounts stay on their free plans:

| Service | Free plan | At the limit |
| --- | --- | --- |
| Cloudflare Workers | 100,000 requests a day | visits fail until midnight UTC, no bill |
| Turso | 5 GB, 10 million writes and 500 million reads a month | keep overages turned off in the Turso settings |

Each visit to a short link is one request, one read and five small writes, so the Turso plan covers about 2 million clicks a month. New totals are pushed to open home pages by a Durable Object, which has its own free 100,000 requests a day and also stops instead of billing. The same connection carries the counts and charts of a visitor's own links, so nothing asks on a timer. The uptime check runs every five minutes on a free cron trigger. The domain name is paid yearly to its registrar.

## First release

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

## Turn off a bad link

Run this in the Turso SQL console. Visitors then see that the link was turned off.

```sql
UPDATE links SET status = 'blocked' WHERE slug = 'the-ending';
```

## Where things are

- `worker/links` the link rules, storage and routes, `worker/stats` the click counts and uptime
- `src/features` one folder per screen, plus `art` for the collage pieces
- `src/features/legal` the terms, privacy and cookies pages. Change the date in `legal-page.tsx` when their words change
- `src/shared/icons` the crayon icon set, `src/shared/brand` the logo
