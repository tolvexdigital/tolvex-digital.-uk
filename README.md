# Tolvex Digital — Static Portfolio & Agency Website

A fast, accessible, fully responsive static website for **Tolvex Digital** (`tolvexdigital.online`), built for UK small and medium-sized businesses.

- **Stack:** Next.js (App Router) + Tailwind CSS v4 + TypeScript
- **Rendering:** Fully static (SSG) — every route is prerendered at build time
- **Dependencies:** Only Next.js, React and Tailwind; CSS-only animations, no animation or icon libraries
- **Copy:** British English throughout, quotes in GBP (£)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Static production build |
| `npm run start` | Serve the production build locally |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint check |

## Deploy to Vercel via GitHub

1. Push this folder to a new GitHub repository.
2. In Vercel, choose **Add New → Project → Import** your repository.
3. Keep the default Next.js framework preset (no build command overrides needed).
4. Add the optional environment variables below, then click **Deploy**.
5. Point your `tolvexdigital.online` domain to Vercel and set it as the production domain.

Because all pages are statically generated, there are no server costs or runtime APIs to maintain.

## Contact & messaging options

Messaging works without any backend or API keys. Visitors always get two clear options — **1. WhatsApp** and **2. Gmail**:

- **Direct cards (contact section, FAQ, footer):** WhatsApp opens `wa.me/923258899892` (`+92 325 8899892` by default) and Gmail opens a prefilled Gmail compose window to `tolvexdigital@gmail.com` (with a `mailto:` fallback for other mail apps).
- **Enquiry form:** Visitors fill in their details once and then click either **Send via WhatsApp** or **Send via Gmail** — both open a new tab with the message prefilled.

### Changing the WhatsApp number

By default the site uses `+92 325 8899892` (`923258899892`). To override it without editing code, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER` in international format **without `+` or spaces** (and add the same variable in Vercel Environment Variables if hosting on Vercel). To change the display label or email address, edit `src/lib/site.ts`.

## Customising content

All site copy, services, projects and FAQs live in **`src/lib/site.ts`** — no need to touch component files. The quote-based site intentionally displays no price packages; animations are defined in `src/app/globals.css` and respect `prefers-reduced-motion`.

- **Portfolio:** `The Professionals' School & Academy` (`https://www.theprofessionalschool.online/`) links directly to its live site. The other two showcase cards open an in-page preview. When you have real live URLs, add a `liveUrl` field to those entries in `projects` and they will link out automatically. Replace the CSS mockups in `src/components/ProjectMockup.tsx` with real screenshots via `next/image` when available.
- **Social links:** Update `site.socials` in `src/lib/site.ts` if any `@tolvexdigital` profile URL differs.
- **SEO:** Default title, description, Open Graph and Twitter metadata are in `src/app/layout.tsx`; `robots.ts`, `sitemap.ts` and `icon.svg` are included. Update `site.url` if the domain changes.
- **Legal pages:** `/privacy-policy` and `/terms-of-service` are included as UK-oriented starting templates. Have them reviewed by a qualified professional before launch, especially if you enable analytics or third-party form processing.

## Project structure

```text
src/
  app/
    layout.tsx            # Fonts, metadata, JSON-LD, navbar & footer
    page.tsx              # Single-page smooth-scroll composition
    globals.css           # Tailwind theme, design tokens, reveal styles
    icon.svg              # Favicon
    robots.ts             # robots.txt
    sitemap.ts            # sitemap.xml
    privacy-policy/       # UK GDPR privacy policy
    terms-of-service/     # UK terms of service
  components/             # Modular section components, icons, mockups
  lib/
    site.ts               # Centralised content & configuration
    ui.ts                 # Shared button styles
```
