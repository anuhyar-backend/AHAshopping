# AHA Shopping Mall (Next.js)

Same AHA Shopping Mall website, rebuilt with **Next.js** (App Router) + React.

## Run locally

```bash
cd aha-next
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

## Store settings

Edit `lib/config.ts` for WhatsApp, phone, timings, address, maps link, and video slots.

Set `showSampleNotes: false` when real store details are in place.

## Project layout

- `app/` — Next.js App Router (`layout.tsx`, `page.tsx`, `globals.css`)
- `components/` — UI (hero carousel, showroom, bag, chat, sheet)
- `lib/config.ts` — store details
- `lib/data.ts` — products, floors, hero slides, occasions, reels
- `public/cut/` — cut-out model photos
- `public/img/` — occasion / silk / reel photos

