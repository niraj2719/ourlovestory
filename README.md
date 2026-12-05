# Our Special Memory — Modern Next.js Rebuild

Modernized rebuild of **Our Daily Surprises** (Niraj & Dikshika) using **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lucide Icons**, and **Firebase Firestore + WebRTC**.

The original PHP/HTML files remain untouched in `../ourspecialememory.ct.ws/htdocs/`.

---

## Features & Improvements Over the Original

- **Clean Modern Architecture**: Modular TypeScript React components instead of a monolithic 2,264-line `index.html` with duplicate `<head>`/`<body>` tags.
- **Self-Contained Media Assets**: All 45 photos (`public/images/`) and 6 MP3 tracks (`public/audio/`) are bundled locally so the gallery and music player load reliably.
- **Interactive Scrapbook Sections**:
  - Hero with floating Message-in-a-Bottle & heart bursts
  - Live Days Together & Next Anniversary countdown
  - Interactive Love Note envelopes, Song Lyrics switcher, and Reasons carousel
  - Daily Surprises, Daily Challenges, Midnight Countdown, and Love Meter
  - Custom Audio Player with scrubber & playlist pills + Love Forecast
  - Curated Memory Categories, Memory Jar, Video Gallery modal, and Special YouTube modal
  - 45-Photo Masonry Gallery with keyboard-navigable Lightbox (`Esc`, `←`, `→`), Slideshow, and Download
  - Journey Timeline, Dreams Together, 10 Reasons, and Secret Code Unlock (`2810` / `october28`)
- **Real-Time Cloud Sync (Firestore) + Automatic Local Fallback**:
  - **Kiss Counter**, **Visit Tracker**, and **Secret Chat** (`2806`) sync live across devices via Firestore, and gracefully fall back to `localStorage` + `BroadcastChannel` if offline or unconfigured.
  - **WebRTC Voice & Video Calling**: Complete client-side offer/answer + ICE candidate exchange over Firestore `couple_calls`.
- **Security Fixes**: Removed hardcoded MySQL credentials and SQL-injection-prone PHP scripts; moved configuration to `.env.local` / `.env.example`.

---

## Getting Started (Where Node.js 20+ Is Available)

1. Install dependencies:
   ```bash
   cd rebuild
   npm install
   ```

2. Verify environment variables in `.env.local` (already pre-populated from `.env.example` with your Firebase project config).

3. Enable **Cloud Firestore** in your Firebase Console (`videochatapp-70720`) and publish the rules from `firestore.rules` (for production, consider adding Firebase Anonymous Auth).

4. Run locally:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

5. Typecheck & production build:
   ```bash
   npm run typecheck
   npm run build
   ```

---

## Deploying to Vercel (Recommended)

1. Push the `rebuild/` folder (or repo with Root Directory set to `rebuild`) to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Add the `NEXT_PUBLIC_*` variables from `.env.example` in Vercel Project Settings -> Environment Variables.
4. Click **Deploy**.
