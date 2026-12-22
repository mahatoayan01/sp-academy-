# SP Beauty Salon and Academy — Demo Website

A standalone React + Vite + Tailwind CSS demo website built for **SP Beauty Salon and Academy** (exclusively ladies’ salon & beauty academy in Bodakdev, Ahmedabad).

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Editing Salon Content

ALL editable content lives in one single file:
- `src/data/salonData.js` (business info, opening hours, services, packages, academy courses, team members, FAQ, real Google Maps reviews, image paths & license notes, demo bookings, demo owner credentials).

Replace any marked placeholders (`[Editable Course Name]`, `[Team Member Name — Editable]`, `Price on request`) and swap sample stock images in `public/images/` with real salon photography before launching.

## Demo Owner Dashboard

- Route: `/owner/login` → `/owner/dashboard`
- Demo Email: `owner@spbeautydemo.in`
- Demo Password: `SPBeautyDemo@2026`
- All bookings (including preloaded sample entries and new bookings from `/book`) are stored locally in browser `localStorage`. No backend server or real payment processing is used.

## Deployment

### Vercel
Includes `vercel.json` with an SPA rewrite so refreshing nested routes (`/services`, `/book`, `/owner/dashboard`, etc.) works out of the box.

### Netlify
Includes `public/_redirects` (`/* /index.html 200`) for SPA routing on refresh and direct links.

### Other Static Hosts (GitHub Pages / Apache / Basic S3)
If your host supports neither `vercel.json` nor `_redirects`, either:
1. Copy `dist/index.html` to `dist/404.html` after building, **or**
2. Switch `BrowserRouter` to `HashRouter` inside `src/main.jsx`.
