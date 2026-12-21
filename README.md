# NexaLink ERP — Marketing Website

A single-page, SEO-friendly marketing site for **NexaLink ERP**, built by **EDAC Multitech**.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lenis** (smooth scrolling).

The product screens on the page are not screenshots: they are small animated scenes drawn in code
(`src/components/scenes.tsx`) with made-up demo data, so no images are needed and no real customer
data can appear. They only animate while on screen, and everything stays readable with
"reduce motion" switched on.

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Build for production

```bash
npm run build
npm run start
```

---

## Where to edit things

| What | File |
|---|---|
| Contact details (email, phone, address, website, socials) | `src/config/site.ts` — replace every value marked `TODO` |
| Company / product name, tagline, canonical URL | `src/config/site.ts` |
| Modules, the 12-step flow, "What's new" updates, In-action steps, platform points, stats | `src/config/content.ts` |
| Animated product scenes (demo data) | `src/components/scenes.tsx` |
| Brochure layout | `src/app/brochure/page.tsx` |
| SEO metadata, Open Graph, keywords | `src/app/layout.tsx` |
| Structured data (JSON-LD) | `src/components/JsonLd.tsx` |
| Colours, fonts, animations | `tailwind.config.ts`, `src/app/globals.css` |
| Link-preview image (WhatsApp, LinkedIn) | `src/app/opengraph-image.tsx` (drawn at request time; no file needed) |

### Before going live — checklist

1. Fill in all `TODO:` values in `src/config/site.ts` (contact info + real domain in `url`).
   Values still marked `TODO:` are hidden on the page and in the brochure, so nothing fake is shown.
2. Confirm `site.url` is the final production domain — it drives canonical URLs, `sitemap.xml` and `robots.txt`.
3. Regenerate the brochure (below) after changing contact details or content.
4. `npm run build` should pass with no errors.

---

## Brochure (downloadable PDF)

The brochure is a print-styled page at `/brochure` built from the same content as the site.
`npm run brochure` prints it with Microsoft Edge (or Chrome) to
`public/brochure/NexaLink-ERP-Brochure.pdf`, which the site's download buttons serve.

```bash
npm run dev          # in one terminal
npm run brochure     # in another (BROCHURE_URL=... if not http://localhost:3000/brochure)
```

The `/brochure` page itself is marked noindex and kept out of search engines; the PDF is not.

---

## SEO features included

- Per-page `metadata` (title, description, keywords, canonical, authors)
- Open Graph + Twitter card tags
- JSON-LD structured data: `SoftwareApplication` + `Organization`
- `sitemap.xml` (`src/app/sitemap.ts`) and `robots.txt` (`src/app/robots.ts`)
- Semantic landmarks, heading hierarchy, `alt` text, `aria-label`s
- `next/font` (no layout shift), `prefers-reduced-motion` respected

---

## Project structure

```
src/
  app/
    layout.tsx        # <head>, fonts, metadata, JSON-LD
    page.tsx          # the single page — section order
    globals.css       # Tailwind + base styles + component classes
    sitemap.ts
    robots.ts
    icon.svg          # favicon
    opengraph-image.tsx  # link-preview image
    brochure/page.tsx    # printable A4 brochure (source of the PDF)
  components/
    SmoothScroll.tsx  # Lenis smooth scrolling + scroll progress bar
    Reveal.tsx        # fade/rise reveal, word-by-word headlines, count-up numbers
    scenes.tsx        # animated product scenes + app window frame
    Nav, Hero, Flow (marquee + scroll-driven 12-step flow), Modules,
    Showcase (pinned "in action" screens), Updates, Platform, Brochure,
    BrochureFan, About, Contact (with footer), Icons, JsonLd
  config/
    site.ts           # contact + identity (EDIT THIS)
    content.ts        # marketing copy + module data (EDIT THIS)
scripts/
  make-brochure.mjs   # prints /brochure to PDF with Edge
public/
  brochure/           # NexaLink-ERP-Brochure.pdf
  site.webmanifest
```

---

## Deployment

Any Node host or static-friendly platform works. Vercel is the simplest:
push the repo and import it — no configuration needed. For a Node server,
`npm run build && npm run start` behind a reverse proxy.
