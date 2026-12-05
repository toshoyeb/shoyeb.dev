# shoyeb.dev

Source for [shoyeb.dev](https://shoyeb.dev), the portfolio of Shoyeb Akhtar, a React Native developer working across Expo, iOS and Android.

The site is written for founders: what I fix and build, apps I've shipped, plain-language case studies, and one call to action, a 15-minute call booked through Cal.com.

## What is here

- Hero, work, services, websites teaser, features, about and contact sections on one page
- A `/websites` catalogue of ten website styles clients can pick from, with animated CSS/SVG previews and a homepage teaser
- Case studies for RangeNow, Kuttl and Smriti, powered by Astro content collections
- Public App Store, Google Play and product links
- A booking link (`src/site.ts`) that every "Book a call" button reads
- Responsive images, a light-only theme, reduced-motion support and SEO metadata

## Stack

- [Astro](https://astro.build/) and TypeScript
- Plain Astro components and CSS, with no client-side framework
- Cloudflare Pages
- GitHub Actions for build and deployment

## Project structure

```text
public/                  Static images, icons and crawler files
src/components/          Homepage sections and shared UI
src/content/posts/       Project case studies
src/data/websites.ts     Website styles shown on /websites (previews in WebsitePreview.astro)
src/layouts/             Shared document layout and metadata
src/pages/               Homepage, websites catalogue and case-study routes
src/styles/              Design tokens and motion styles
src/site.ts              Booking link and contact email
```

## Local development

Requires Node.js 22.12 or later.

```sh
npm install
npm run dev
```

The development server starts at `http://localhost:4321` by default.

To create and inspect a production build:

```sh
npm run build
npm run preview
```

## Deployment

Every push to `main` runs the GitHub Actions deployment workflow. The workflow installs dependencies with `npm ci`, builds the static site, verifies the expected output and deploys `dist/` to the `shoyeb-dev` Cloudflare Pages project.

Deployment requires the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
