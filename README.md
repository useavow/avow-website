# avow-website

Marketing site for [useavow.com](https://useavow.com). React 19 + TypeScript + Tailwind CSS 4, built with Vite. Icons from Font Awesome (free solid set). Static output, no server, no environment variables.

## Run it

```
npm install
npm run dev        # local dev server at http://localhost:5173
npm run build      # type-check, then build to dist/
npm run preview    # serve the built dist/
```

## Where things are

- `src/content.ts`: the copy that repeats (nav, timeline, features, FAQ, contact email).
- `src/components/`: one component per page section. `ui.tsx` holds the shared page width and side padding (`wrap`), section spacing, headings and buttons, so every section lines up the same.
- `src/index.css`: Tailwind setup, fonts and the colour tokens (light and dark follow the visitor's system setting).
- `src/player/`: the example walkthrough. `scenes.ts` is the scene markup and timing, `engine.ts` runs it outside React (one animation loop that only runs while the player is playing, on screen and in a visible tab; it stays still for visitors who turn off motion), `Player.tsx` mounts it.
- `public/`: fonts (self-hosted, SIL Open Font License), icons, `og.png` link preview, `404.html`, `robots.txt`, `sitemap.xml`.
- Traffic: Vercel Web Analytics and Speed Insights (free Hobby tier, no cookies) via `@vercel/analytics` and `@vercel/speed-insights` in `src/App.tsx`. They only send data on the Vercel deployment.
- `vercel.json`: Vite build settings, long caching for hashed assets and fonts, security headers.

## Deploy on Vercel

1. Vercel > Add New > Project > import `useavow/avow-website`.
2. Vercel detects Vite. Leave the defaults (build `npm run build`, output `dist`). No environment variables.
3. Deploy. Every push to `main` redeploys; other branches get preview links.

## Point useavow.com at Vercel (Porkbun)

1. Vercel: Project > Settings > Domains > add `useavow.com` and `www.useavow.com`. If Vercel shows different DNS values from the ones below, use Vercel's.
2. Porkbun: Domain Management > useavow.com > DNS. Delete the default parking records (the ALIAS/A on the bare domain and the `*` and `www` CNAMEs).
3. Add an `A` record: host blank, answer `76.76.21.21`.
4. Add a `CNAME` record: host `www`, answer `cname.vercel-dns.com`.
5. Wait until Vercel shows both domains as valid. HTTPS is set up automatically.

## Contact email

The site shows `hello@useavow.com`. It only receives mail once the domain has email, for example Porkbun's free email forwarding (Domain Management > Email Forwarding: `hello` to your inbox). That adds MX records, which don't clash with the Vercel records above.

## Renaming

The name is in `src/content.ts` (`BRAND`), the headings in `src/components/`, `index.html` meta tags, `public/404.html`, `public/site.webmanifest`, `public/og.png` and the favicons.
