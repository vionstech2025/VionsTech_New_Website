# Vions Tech website (Next.js + Tailwind CSS)

The Vions Tech marketing site (home page + 5 product pages), converted from the
static HTML package `Vionstech_Website_SEO` to **Next.js 16 (App Router)** and
**Tailwind CSS 4**. Every page is prerendered as static HTML at build time.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static production export in out/
npm run lint
```

## Where things are

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Home page |
| `app/products/<slug>/page.tsx` | One file per product page |
| `app/layout.tsx` | Fonts (Sora, IBM Plex Sans via `next/font`), header, footer, site-wide metadata |
| `app/globals.css` | Colour tokens (light + dark), breakpoints, base styles |
| `app/sitemap.ts`, `app/robots.ts` | Generate `/sitemap.xml` and `/robots.txt` |
| `app/icon.png` | Favicon (Vions mark) |
| `components/ui.tsx` | Small building blocks: Section, Tag, Button, Card, Checks, Media, Gallery … |
| `components/sections.tsx` | Product hero, spec table, FAQ, applications grid, related products, contact band, JSON-LD |
| `components/site-header.tsx` | Sticky header, Smart water dropdown, mobile menu |
| `components/product-reel.tsx` | Home page reel with the five product tabs |
| `components/clip-gallery.tsx` | Video clips with a one-at-a-time Sound button (not used on any page now; was the home page "See it working" section) |
| `components/enquiry-form.tsx` | Enquiry form (posts to the contact API on vionstech.com, which emails the team) |
| `components/water-calculator.tsx` | Bottles-saved slider on the monitoring page |
| `lib/site.ts` | Company details, product names/links, form options |
| `lib/media.ts` | Every image and video the site uses |
| `lib/seo.ts` | Title, description, canonical, Open Graph and breadcrumb helpers |
| `public/images`, `public/video` | Media files |
| `public/og` | 1200×630 share images for each page |

Text lives directly in the page files, so small copy changes are a one-line edit.
To swap a picture, replace the file in `public/images` keeping its name, or
point the import in `lib/media.ts` at a new file.

## Design tokens

Colours from the original CSS are Tailwind colours, so they switch for dark mode
automatically: `paper`, `card`, `ink`, `ink-2`, `muted`, `line`, `brand`,
`brand-deep`, `brand-soft`, `leaf`, `leaf-soft`, `hot`, `hot-soft`, `grey-soft`,
`navy`. Breakpoints match the original site: `sm` = 601px, `md` = 961px,
`lg` = 1061px (desktop navigation).

## URLs and SEO

The pages now live at clean URLs without `.html`:

| Old URL | New URL |
| --- | --- |
| `/index.html` | `/` |
| `/products/smart-touch-water-dispensing-system.html` | `/products/smart-touch-water-dispensing-system` |
| `/products/smart-water-monitoring-display-system.html` | `/products/smart-water-monitoring-display-system` |
| `/products/contactless-water-dispensing.html` | `/products/contactless-water-dispensing` |
| `/products/smart-facility-monitoring.html` | `/products/smart-facility-monitoring` |
| `/products/pel-waste-reduction-equipment.html` | `/products/pel-waste-reduction-equipment` |

`public/.htaccess` permanently redirects every old URL to the new one on
Hostinger/Apache and maps clean product URLs to the exported `.html` files, so
links and search rankings carry over. Titles, descriptions, canonical links,
Open Graph / Twitter tags and JSON-LD (Organization on the home page,
breadcrumbs on product pages) are the same as the original, updated to the new
URLs.

After deploying: in Google Search Console, resubmit
`https://vionstech.com/sitemap.xml`. If the site is not at `https://vionstech.com`,
change `SITE.url` in `lib/site.ts`.

## Deploying

This project is configured for a static export. Run `npm run build`, then
upload the **contents** of `out/` directly into the domain's document root
(`public_html/` for the primary domain), not into an extra `static/` folder.
Keep the generated `.htaccess` file in that same root; it handles clean product
URLs, legacy `.html` redirects and the static 404 page. Merge the files without
removing the existing `/apis/` PHP backend. No Node.js server is needed on
Hostinger. The enquiry form still posts to the external PHP API at
`https://vionstech.com/apis/contact_form_submissions_api.php`.

## Media notes

The HTML package referenced an `images/` folder that was not included, so the
pictures were taken from the per-section folders in the package. The Vions logo
came from `vionstech-code-master/public/logo192.png`, trimmed to a transparent PNG.

Not in the package, so those spots were adjusted:

- **Smart Touch, "The screens your users see"**: the four screen captures
  (`st-screen-cold-run`, `st-screen-saved`, `st-screen-hot-unlocked`,
  `st-screen-caution`). The four steps show as numbered text cards for now.
- **Video posters** (`*-poster.jpg`): videos show their first frame instead.

The videos are the processed versions from the package's `video/` folder
(Vions logo applied), not the earlier raw files in the product folders.
