# Lumen AI — Portfolio

A standalone, mobile-first showcase of websites built for local businesses.
Dark, editorial gallery: tap a project → in-page case study (desktop + phone
screenshots, brief, what was built, tech) → **Visit live site**.

Built for three moments: an Upwork browser, a cold email link, and — the big one —
whipping out a phone in-store to show a prospect real work.

## Stack

- Vite + React + TypeScript
- Tailwind v4
- Motion (animation)
- Playwright (screenshot capture) + Sharp (WebP optimization) — dev only

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
```

## Adding / updating a project

1. Edit `projects.json` (single source of truth). Each project:
   - `url`: the live deployment, or `null` if not deployed yet (renders a
     tasteful "live link coming soon" placeholder instead of a screenshot).
   - `accent`: brand colour that tints the project's case-study view.
   - `brief`, `built[]`, `tech[]`: case-study copy.

2. Capture + optimize screenshots (only sites with a `url` are captured):

   ```bash
   node scripts/shots.mjs                 # all live sites → public/shots/*.png
   node scripts/shots.mjs satori-hair     # just one
   node scripts/optimize.mjs              # *.png → optimized *.webp (served)
   ```

   The site references the `.webp` files. The heavy source `.png` files are
   git-ignored — regenerate them any time with `shots.mjs`.

   Flags for stubborn sites:
   - `SHOT_SETTLE=10000` — wait longer before capture (slow GSAP intros).
   - `SHOT_NUDGE=1` — gently scroll to trigger lazy-loaded hero images.

## Brand / contact

Edit `src/data/site.ts` (brand name, enquiry email, homepage link).
