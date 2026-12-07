# CMC Polyclinics - Astro website

A complete marketing site for CMC Polyclinics built with Astro.
Design is original; the menu structure follows a classic clinic site
(Home, About, Services, Laboratory, Insurance, Corporate Health, Health.AI,
Careers, Locations, Blog, Contact).

**Nothing was installed on your PC.** This folder contains source code only.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # preview the production build
```

Deploy the `dist/` folder to Netlify, Cloudflare Pages, Vercel or any static host.

## Project structure

```
src/
  components/     Header, Footer, PageHero, CtaBand, cards
  content/blog/   Markdown blog posts
  content.config.ts  Blog collection schema
  data/           services.ts, locations.ts (shared content)
  layouts/        BaseLayout.astro (SEO head, header, footer)
  pages/          One file per page
  styles/         global.css design system
public/           favicon.svg, robots.txt
```

## Blog

Add a Markdown file in `src/content/blog/`:

```md
---
title: "Post title"
description: "Short summary shown in listings"
date: 2026-12-01
author: "CMC Care Team"
tags: ["Family medicine"]
draft: false
---

Body in **Markdown**.
```

It appears automatically at `/blog` and `/blog/<filename>`.

## Before going live - placeholders to replace

- **Contact details**: phone numbers, emergency line, email and address
  (Header, Footer, Contact, Appointments, `src/data/locations.ts`).
- **Branch names/addresses** in `src/data/locations.ts`.
- **Insurance partners** (`src/pages/insurance.astro`) - currently generic names.
- **Forms**: the Contact and Appointments forms post to
  `https://formspree.io/f/YOUR_FORM_ID`. Create a free form at formspree.io
  (or use Netlify Forms) and replace `YOUR_FORM_ID`.
- **Domain**: `site` in `astro.config.mjs`.
- **Map**: replace the `.map-placeholder` on the Locations page with a Google
  Maps iframe.
- **Photos**: the site uses CSS/SVG art panels on purpose. Swap in real photos
  when you have them.
- Stats on the homepage (25+ doctors, 6 branches, 15k+ families) - update to real numbers.

## Later features (already planned for)

- **Appointment booking / availability / home care requests**: the form is
  ready to wire to a backend. Recommended next step: a booking service embed
  (Cal.com, Calendly, Square Appointments) or Astro SSR + Supabase for custom
  booking. The appointment page already has visit-type options for in-clinic,
  home care, teleconsultation and lab collection.
- **Telegram-to-blog publishing**: blog posts are plain Markdown files, so a
  Telegram bot + serverless function can commit new posts to the repo and the
  site rebuilds automatically. Ask the agent for this setup when you're ready.
