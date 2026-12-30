# Secretly Bloom ♡

A cute, handmade confession website in a pastel pink scrapbook — with a hidden Momo horror Easter egg tucked inside.

Cute outside. Momo inside.

**Live:** [secretly-bloom.vercel.app](https://secretly-bloom.vercel.app) · [zomop.github.io/secretly-bloom](https://zomop.github.io/secretly-bloom/)

## Stack

- Next.js 16 (App Router, static prerender) + TypeScript
- Tailwind CSS v4
- Framer Motion + Lucide React
- Self-hosted Google Fonts (`@fontsource`: Caveat, Patrick Hand, Quicksand, Space Mono)

No database, no API keys, no server-side infrastructure — deploys cleanly to Vercel Hobby (Free) and GitHub Pages.

## Deployment

The site is a fully static export (`output: "export"`), so it works on any static host:

- **GitHub Pages:** `.github/workflows/deploy.yml` builds with `NEXT_PUBLIC_BASE_PATH=/secretly-bloom` and publishes `out/` via `actions/deploy-pages` on every push to `main`. Enable Pages with **Settings → Pages → Build and deployment → GitHub Actions**.
- **Vercel Hobby:** import `zomop/secretly-bloom` with the Next.js preset (no environment variables needed); production branch `main`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Test & build

```bash
npm test        # response detection + full interaction flow (68 tests)
npm run typecheck
npm run build
npm run start
```

## How the response detection works

`src/lib/response.ts` normalizes input (lowercase, trim, accents stripped, punctuation to spaces) and uses whitespace word-boundary-aware patterns, so `"ew"` inside `"view"` or `"review"` never triggers the horror ending.

- **Horror keywords:** `ew`/`eww`, `yuck`, `disgusting`, `gross`, `nope`, `najis`, `jijik`, `gamau`, `nggak mau`, `tidak mau` (plus `ga/gak mau`), `males`, `ogah` — with natural elongations like `ewwww` or `gamauuu`.
- **Positive:** love ending with floating hearts and flower petals.
- **Uncertain:** playful confused bunny ending with a retry option.
- **Negative (non-horror) or anything else:** gentle, respectful ending.

The Momo photograph (`public/images/momo.jpg`) is only referenced by `src/components/HorrorEnding.tsx`, so it is never sent to the browser unless the Easter egg is triggered.

## Image assets

The three supplied reference images were prepared with `scripts/prepare-assets.py`:

- `public/images/bunny.png` — pink pixel-art bunny, background made transparent
- `public/images/notebook-page.jpg` — doodled notebook paper (main page background)
- `public/images/notebook-lines.jpg` — seamless ruled-paper tile for the surrounding desk
- `public/images/momo.jpg` — hidden horror ending only
