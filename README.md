# Grih Pravesh Invitation & Live Photo Gallery

A responsive, Indian festive **Grih Pravesh (Housewarming) Invitation & Live Photo Gallery** web application built with **Next.js (App Router)**, **Tailwind CSS**, **Lucide Icons**, and **Cloudinary**.

## Features

- **Traditional Festive Aesthetic**: Warm cream/ivory canvas (`#FFFDF7`), deep maroon (`#7A1C1C`), marigold saffron (`#E67E22`), subtle gold borders (`#D4AF37`), custom SVG Toran & Mandala motifs, and Playfair Display + Poppins + Noto Sans Devanagari typography.
- **Hero Invitation (`/`)**: Sacred `"|| श्री गणेशाय नमः ||"` header, family invitation message, live celebration countdown, event date, Shubh Muhurat/Puja timing, and Maha Prasad (Lunch & Dinner) timings.
- **Schedule & Venue**: Ritual timeline (Kalash Yatra, Ganesh Vandana & Griha Pravesh, Pavitra Havan, Maha Prasad, Sandhya Aarti & Dinner), full venue address, embedded Google Maps iframe, and a **Navigate via Google Maps** CTA button.
- **Dynamic Live Photo Gallery**: Fetches photos dynamically from Cloudinary tagged `grih-pravesh` via `/api/photos` (`no-store`) so newly uploaded photos appear immediately without redeploying. Includes category filters (`All`, `Puja`, `Family`, `Decor`, `Feast`), responsive masonry layout with lazy loading, full-screen lightbox viewer, and direct photo download button.
- **Guest Blessings Wall**: Guests can post warm wishes via `/api/blessings`. Blessings persist in Cloudinary context metadata when Cloudinary is configured (ideal for Vercel serverless), or fall back to `data/blessings.json` locally.
- **Host Photo Upload (`/admin`)**: PIN-protected page (`NEXT_PUBLIC_ADMIN_PIN`) featuring the multi-photo Cloudinary Upload Widget with automatic `grih-pravesh` tagging and optional category/caption metadata.

---

## 1. Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create your environment file by copying `.env.example`:

```bash
cp .env.example .env.local
```

3. Fill in `.env.local`:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_unsigned_upload_preset
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NEXT_PUBLIC_ADMIN_PIN=2026
```

4. Customize your family names, dates, rituals, and Google Maps venue links in:
   - `src/lib/event-config.ts`

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the invitation & live gallery, and [http://localhost:3000/admin](http://localhost:3000/admin) for the host photo uploader.

---

## 2. Cloudinary Setup Guide

1. Sign in to your [Cloudinary Console](https://console.cloudinary.com/).
2. From the **Dashboard** (or **Programmable Media -> Dashboard**), copy:
   - **Cloud Name** -> `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - **API Key** -> `CLOUDINARY_API_KEY`
   - **API Secret** -> `CLOUDINARY_API_SECRET`
3. Create an **Unsigned Upload Preset** for the `/admin` upload widget:
   - Go to **Settings** (gear icon) -> **Upload** -> **Upload presets** -> **Add upload preset**.
   - Set **Signing Mode** to **Unsigned**.
   - Copy the **Upload preset name** -> `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`.
   - Ensure tags and contextual metadata are allowed (enabled by default on unsigned presets).
4. Uploaded photos from `/admin` are automatically tagged with `grih-pravesh` and immediately queried by `/api/photos`.

> **Note:** Before Cloudinary keys are added, the gallery displays curated sample preview cards (`Preview Mode`) so you can test the layout, category filters, lightbox, and download flow locally.

---

## 3. Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [Vercel](https://vercel.com/new) and import your repository.
3. In **Project Settings -> Environment Variables**, add all five variables from `.env.local`:
   - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
   - `NEXT_PUBLIC_ADMIN_PIN`
4. Click **Deploy**.

Once deployed, anyone with the `/admin` PIN can upload photos straight from their phone during the Grih Pravesh ceremony, and all guests can refresh the gallery on `/` to view and download photos live!
