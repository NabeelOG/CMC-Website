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
  content/        Editable content (Markdown): blog/, jobs/, branches/, services/
  content.config.ts  Collection schemas
  layouts/        BaseLayout.astro (SEO head, header, footer)
  pages/          One file per page
  styles/         global.css design system, fonts.css
public/           logo, favicon, fonts, admin/ (CMS), robots.txt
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

## Admin panel - edit content without touching code

The site includes a CMS at **`/admin`** (Decap CMS), with menus for:

- **Blog** - write and publish posts
- **Careers** - add or delete job postings
- **Branches** - add a new clinic, mark one as "upcoming"
- **Services** - add or remove services

Each edit is committed to the git repository, which triggers a rebuild and
deploy. Content lives in `src/content/` as Markdown.

### One-time setup (Netlify)

1. Deploy the site to Netlify (connect the GitHub repo).
2. Netlify dashboard -> **Identity** -> Enable Identity.
3. **Identity -> Services** -> enable **Git Gateway**.
4. **Identity -> Invite users** -> invite the clinic's email address.
5. The invite email lets them set their own password, then they log in at
   `/admin`.

There is no hardcoded password: a password stored in the page code would be
readable by anyone, so login is handled by Netlify Identity instead.

### Local testing

Run `bunx decap-server` in another terminal and add `local_backend: true`
to `public/admin/config.yml` temporarily, then open `http://localhost:4321/admin`.

## Before going live - placeholders to replace

- **Contact details**: phone numbers, emergency line, email and address
  (Header, Footer, Contact, Appointments, `src/content/branches/`).
- **Branch names/addresses**: `src/content/branches/` (or the Branches menu in `/admin`).
- **Insurance partners** (`src/pages/insurance.astro`) - currently generic names.
- **Forms**: the Contact and Appointments forms post to
  `https://formspree.io/f/YOUR_FORM_ID`. Create a free form at formspree.io
  (or use Netlify Forms) and replace `YOUR_FORM_ID`.
- **Domain**: `site` in `astro.config.mjs`.
- **Map**: replace the `.map-placeholder` on the Locations page with a Google
  Maps iframe.
- **Photos**: the site uses CSS/SVG art panels on purpose. Swap in real photos
  when you have them.
- Stats on the homepage (25+ doctors, 5 clinics, 15k+ families) - update to real numbers.

## Later features (already planned for)

- **Appointment booking / availability / home care requests**: the form is
  ready to wire to a backend. Recommended next step: a booking service embed
  (Cal.com, Calendly, Square Appointments) or Astro SSR + Supabase for custom
  booking. The appointment page already has visit-type options for in-clinic,
  home care, teleconsultation and lab collection.
- **Telegram-to-blog publishing**: blog posts are plain Markdown files, so a
  Telegram bot + serverless function can commit new posts to the repo and the
  site rebuilds automatically. Ask the agent for this setup when you're ready.
