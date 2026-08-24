# Coach Nat — Personal Trainer Landing Page Template

A bilingual (Thai/English) landing page template for a personal trainer / fitness
coach, built with Next.js, TypeScript, and Tailwind CSS. Designed to be resold
and re-skinned for different coaches with minimal code changes.

## Stack

- Next.js 16 (App Router, Turbopack) + TypeScript
- Tailwind CSS v4 (theme tokens in `src/app/globals.css`)
- No external UI/animation libraries — scroll reveals use a small
  `IntersectionObserver` hook, everything else is CSS

## Project structure

```
src/
  app/
    layout.tsx        SEO metadata, JSON-LD, fonts, viewport
    page.tsx           Assembles all sections
    globals.css         Design tokens (colors, fonts) + reveal animation
    icon.svg             Favicon
  config/
    coach.ts             Coach identity + contact links (EDIT THIS per coach)
  content/
    content.ts            All TH/EN copy, keyed by section (EDIT THIS per coach)
    media.ts               Image paths, decoupled from copy
  context/
    LanguageContext.tsx    Language state + localStorage persistence
  components/
    Navbar.tsx, Hero.tsx, About.tsx, Programs.tsx, Benefits.tsx,
    Transformations.tsx, Process.tsx, Testimonials.tsx, FAQ.tsx,
    FinalCTA.tsx, Contact.tsx, Footer.tsx, StickyMobileCTA.tsx,
    LanguageSwitcher.tsx, Reveal.tsx (scroll-reveal wrapper)
    ui/Button.tsx, ui/Container.tsx, ui/SectionHeading.tsx
public/
  images/
    coach/          hero + about portraits
    programs/         3 program card images
    transformations/    before/after pairs per client
    testimonials/        client avatar photos
    og/                 Open Graph share image
```

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000. Production build: `npm run build && npm run start`.

## Reskinning for a new coach

1. **Identity & contact info** — edit `src/config/coach.ts` (name, brand name,
   certification, socials, LINE, phone, email, `consultationUrl`).
2. **All copy (Thai + English)** — edit `src/content/content.ts`. Thai and
   English are independent, hand-written copy blocks (not translations of
   each other), organized by section (`hero`, `about`, `programs`, `faq`, …).
   Array-based content (programs, transformations, testimonials, FAQ items)
   must keep the same array length between `th` and `en` since components
   render them by index.
3. **Colors** — edit the CSS variables at the top of `src/app/globals.css`
   (`--accent`, `--background`, etc.). One accent color drives every button,
   highlight, and gradient in the site.
4. **Images** — replace files in `public/images/...` keeping the same
   filenames (or update the paths in `src/content/media.ts`). See below.

## Replacing images

All images currently ship as clearly-labeled placeholder SVGs (dark gradient
cards with a "replace me" caption) so nothing looks broken before real photos
exist. Replace them 1:1 by filename:

- `public/images/coach/coach-hero.svg`, `coach-about.svg` — portrait photos, 4:5 aspect ratio recommended
- `public/images/programs/program-*.svg` — 16:10 aspect ratio
- `public/images/transformations/client-0X-before.svg` / `-after.svg` — 3:4 aspect ratio
- `public/images/testimonials/testimonial-0X.svg` — square avatar
- `public/images/og/og-image.svg` — 1200×630 social share image

You can drop in `.jpg`/`.png`/`.webp` files instead of `.svg` — just update
the corresponding path in `src/content/media.ts`. Every `<Image>` usage
already has descriptive, translated `alt` text driven from `content.ts`.

## Connecting the contact form

`src/components/Contact.tsx` is fully built (validation, loading state,
success/error states) but **does not send data anywhere yet** — this is
intentional so the template never falsely claims a message was sent. The
integration point is marked with a comment inside `handleSubmit`. To wire it
up:

1. Create a Next.js API route (e.g. `src/app/api/contact/route.ts`) that
   emails you (Resend, SendGrid, Nodemailer) or forwards to a CRM.
2. Replace the `setTimeout` placeholder in `Contact.tsx`'s `handleSubmit`
   with a `fetch("/api/contact", { method: "POST", body: JSON.stringify(form) })`
   call, and branch `success`/`error` state on the response.
3. Alternatively, point the form at a third-party form backend (Formspree,
   Getform, Basin) with minimal changes.

## Deploying to Vercel

```bash
npm run build   # sanity-check the production build locally first
```

Then either run `vercel` from the project root, or push to a Git repo and
import it at vercel.com/new. No environment variables are required until the
contact form is wired to a backend.

## Still needed before a real coach goes live with this

- Real coach photography (hero + about)
- Real before/after transformation photos, with each client's consent to
  publish, replacing the 3 demo pairs
- Real client testimonials, replacing the 3 clearly-marked demo reviews in
  `content.ts` (`testimonials.demoNotice` calls this out on the page too)
- Real contact details in `coach.ts` (Instagram, LINE, phone, email are all
  placeholders)
- A backend for the contact form (see above)
- A real `1200×630` OG share image in `public/images/og/`
- A production domain, set as `coachConfig.siteUrl` in `src/config/coach.ts`
  so canonical/OG URLs resolve correctly
