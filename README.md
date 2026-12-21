# NexaLink ERP — Marketing Website

A single-page, SEO-friendly marketing site for **NexaLink ERP**, built by **EDAC Multitech**.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lenis** (smooth scrolling).

The product screens on the page are not screenshots: they are small animated scenes drawn in code
(`src/components/scenes.tsx`) with made-up demo data, so no images are needed and no real customer
data can appear. They only animate while on screen, and everything stays readable with
"reduce motion" switched on.

---

## Quick start

Needs Node.js 20.9 or newer.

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
| Modules, the 11-step flow, "What's new" updates, In-action steps, platform points, stats | `src/config/content.ts` |
| Animated product scenes (demo data) | `src/components/scenes.tsx` |
| Logos (NexaLink, EDAC) | `public/images/`, sizes in `src/config/site.ts` (`logos`) |
| SEO metadata, Open Graph, keywords | `src/app/layout.tsx` |
| Structured data (JSON-LD) | `src/components/JsonLd.tsx` |
| Colours, fonts, animations | `tailwind.config.ts`, `src/app/globals.css` |
| Link-preview image (WhatsApp, LinkedIn) | `src/app/opengraph-image.tsx` (drawn at request time; no file needed) |

### Before going live — checklist

1. Fill in all `TODO:` values in `src/config/site.ts` (contact info + real domain in `url`).
   Values still marked `TODO:` are hidden on the page, so nothing fake is shown.
2. Confirm `site.url` is the final production domain — it drives canonical URLs, `sitemap.xml` and `robots.txt`.
3. Keep `public/brochure/` (PDF + page previews) up to date (below).
4. `npm run build` and `npm run lint` (ESLint 9, `eslint.config.mjs`) should pass with no errors.

---

## Demo-request form (e-mail)

The form in the Contact section posts to `src/app/api/contact/route.ts`, which e-mails the
enquiry through your own mail server (SMTP) using nodemailer. Every "Request a demo" button
scrolls to the form (`#demo`) and puts the cursor in the first field.

It sends nothing until these environment variables are set on the host
(copy `.env.example` to `.env.local` for local testing; never commit real values):

| Variable | Meaning |
|---|---|
| `SMTP_HOST` | mail server, e.g. `smtp.zoho.in`, `smtp.gmail.com` |
| `SMTP_PORT` | `587` (default, STARTTLS) or `465` (SSL) |
| `SMTP_SECURE` | `true` only for port 465 |
| `SMTP_USER` / `SMTP_PASS` | mailbox login (use an app password where the provider requires one) |
| `CONTACT_TO` | who receives enquiries; several allowed, comma separated |
| `CONTACT_FROM` | sender shown on the mail; defaults to `SMTP_USER` |

Until then (or if sending fails) the form shows "Send these details by e-mail instead", a
pre-filled e-mail to the first address in `site.contact.emails`, so no enquiry is lost.
Basic spam protection is built in: a hidden trap field, length limits, and at most 5
requests per 10 minutes from one address. The form needs a Node host (Vercel or
`npm run start`); a purely static export cannot run it.

## Brochure (downloadable PDF)

The download buttons serve `public/brochure/NexaLink-Brochure.pdf`. The preview pages shown in the
brochure section are `public/brochure/page-1.webp` ... `page-4.webp`, rendered from that PDF.
When the brochure changes, replace the PDF and re-render the page images (for example with PyMuPDF:
`page.get_pixmap(dpi=110)` saved as WebP), and update `brochure` in `src/config/site.ts` if the
file name or page count changes.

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
  components/
    SmoothScroll.tsx  # Lenis smooth scrolling + scroll progress bar
    Reveal.tsx        # fade/rise reveal, word-by-word headlines, count-up numbers
    scenes.tsx        # animated product scenes + app window frame
    Nav, Hero, Flow (marquee + scroll-driven 11-step flow), Modules,
    Showcase (pinned "in action" screens), Updates, Platform, Brochure,
    BrochureFan, About, Contact (with footer), Icons, JsonLd
  config/
    site.ts           # contact + identity (EDIT THIS)
    content.ts        # marketing copy + module data (EDIT THIS)
public/
  brochure/           # NexaLink-Brochure.pdf + page previews
  images/             # nexalink-logo.png, edac-logo.jpg
  site.webmanifest
```

---

## Deployment

Any Node host or static-friendly platform works. Vercel is the simplest:
push the repo and import it — no configuration needed. For a Node server,
`npm run build && npm run start` behind a reverse proxy.
