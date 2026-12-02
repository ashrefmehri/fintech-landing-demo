# Kova: fintech landing page

A responsive landing page for **Kova**, a concept bank account for freelancers. Kova automatically splits every incoming payment into three pots: tax, savings and spending.

**Live demo:** [kova-fintech-demo.vercel.app](https://kova-fintech-demo.vercel.app)

![Kova landing page](https://kova-fintech-demo.vercel.app/opengraph-image)

> Kova is a fictional product, built as a portfolio project. Brand names mentioned on the page belong to their owners.

## Features

- **Interactive payment simulator.** Enter any amount or pick a preset to see it split into tax, savings and spending in real time. The phone mockup in the hero updates at the same time.
- **Animated phone mockup.** The pots fill up on load, an iOS-style notification slides in, and the phone moves with a parallax effect as you scroll.
- **Scroll animations.** In "How it works", the payment splits into three pots as you scroll.
- **Fully responsive.** The layout is designed and tested from 375px phones to 1440px desktops.
- **Accessible.** The page uses semantic HTML, works with the keyboard and shows a visible focus ring. Text contrast meets WCAG AA, and all motion is turned off when the user prefers reduced motion.
- **Ready to share.** Each link comes with an Open Graph preview image, a custom favicon and complete metadata.
- **Secure headers.** HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, COOP and Permissions-Policy are configured in `next.config.ts`.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) for animations
- [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), loaded with `next/font`
- `next/og` for the generated preview image
- Deployed on [Vercel](https://vercel.com)

## Getting started

You need Node.js 18.18 or later.

```bash
git clone https://github.com/ashrefmehri/fintech-landing-demo.git
cd fintech-landing-demo
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint the code
```

## Project structure

```
app/
  layout.tsx             root layout, font and metadata
  page.tsx               assembles the page sections
  globals.css            Tailwind import and design tokens
  opengraph-image.tsx    generated link preview image
  icon.svg               Kova favicon
components/
  Hero.tsx               header, headline and call to action
  PhoneMockup.tsx        animated phone with the three pots
  ProofStrip.tsx         "Get paid from anywhere you work"
  HowItWorks.tsx         payment simulator and pot breakdown
  TaxDay.tsx             tax bill vs. tax pot comparison
  Security.tsx           security features
  Faq.tsx                frequently asked questions
  FinalCta.tsx           closing call to action and footer
assets/                  font files used by the preview image
next.config.ts           security headers
```

## Design notes

- **Colour palette:** deep spruce green and gold, chosen to feel trustworthy and warm. Each pot has its own colour (gold for tax, green for savings, blue for spending), and that colour is used everywhere the pot appears.
- **Typography:** one typeface, Schibsted Grotesk. Every amount uses tabular figures, so numbers don't shift as they change.
- **Shared state:** the simulator and the hero phone read the same payment amount, so the whole page tells one consistent story.

## Author

Designed and built by **Achref Mehri**.

- GitHub: [@ashrefmehri](https://github.com/ashrefmehri)
