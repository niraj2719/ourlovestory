# Our Special Memory — Modern Next.js Rebuild

Modernized rebuild of **Our Daily Surprises** (Niraj & Dikshika) using **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lucide Icons**, **Supabase (Postgres + Realtime + Storage)**, **Cloudinary (optional media uploads)**, and **Firebase Firestore + WebRTC**.

The original PHP/HTML files remain untouched in `../ourspecialememory.ct.ws/htdocs/`.

---

## Features & Improvements

- **Cinematic Hero & Couple Portrait**: Framed rotating couple photo showcase with date/location badges, subtle floating hearts, and staggered entrance animation.
- **Personalized Opening Experience**: Customized welcome greeting for Dikshika with an **"Open Your Surprise"** heart-burst reveal.
- **Interactive Memories & Full-Screen Slideshow**:
  - Photo dates, captions, and locations across curated memories and the 45-photo gallery.
  - **Add Memory** modal supporting photo URLs, Cloudinary unsigned uploads, or Supabase Storage uploads.
  - Full-screen slideshow with auto-play progress bar, keyboard shortcuts (`←`, `→`, `Space`, `Esc`), native fullscreen toggle, and download button.
- **Real-Time Multi-Device Sync (Supabase Recommended, Firebase Supported)**:
  - **Shared Memories**, **Kiss Counter**, **Visit Tracker**, and **Secret Chat** (`2806`) sync live across Niraj & Dikshika's phones via Supabase Realtime (or Firestore if configured), with automatic `localStorage` fallback when offline.
  - **WebRTC Voice & Video Calling**: Client-side offer/answer + ICE candidate exchange over Firestore `couple_calls`.

---

## Recommended Cloud Setup (GitHub + Vercel + Supabase + Cloudinary)

### 1. Supabase Database & Storage (Free Tier)
1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste the contents of `supabase_schema.sql`, and click **Run**.
3. Copy your **Project URL** and **anon public key** from **Project Settings → API**.
4. Add them to **Vercel → Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. Optional Cloudinary Upload (For New Photos)
If you want browser photo uploads in "Add Memory" stored on Cloudinary instead of Supabase Storage:
- Create an unsigned upload preset in Cloudinary and add `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` and `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` in Vercel Environment Variables.

### 3. Deploy on Vercel
Every push to GitHub automatically triggers a fresh Vercel build and deployment.
