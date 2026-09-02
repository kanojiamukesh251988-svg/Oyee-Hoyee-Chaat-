# Oyee Hoyee Chaat — Website

A production-ready, mobile-first website for **Oyee Hoyee Chaat**, a street food stall at Nangal Raya Shopping Complex. Built with plain HTML, CSS and JavaScript — no build step required.

## Tagline
**Fresh • Hygienic • Delicious**

## Folder structure

```
.
├── index.html        Main page (SEO meta, Open Graph, Twitter cards, schema.org)
├── styles.css         Red-black-gold theme, mobile-first responsive styling
├── script.js           Nav toggle, menu tabs, scroll reveal animations
├── robots.txt          Search engine crawl rules
├── sitemap.xml          Sitemap for search engines
├── README.md            This file
└── images/
    ├── logo.png              Circular brand logo
    ├── favicon.png           Browser tab icon
    ├── hero-bg.jpg           Hero banner background
    ├── og-image.jpg          Social sharing preview image
    ├── golgappe.jpg
    ├── suji-golgappe.jpg
    ├── dahi-bhalla.jpg
    ├── papdi-chaat.jpg
    ├── aloo-chaat.jpg
    ├── aloo-tikki.jpg
    ├── veg-mayo-burger.jpg
    ├── desi-burger.jpg
    ├── tandoori-burger.jpg
    ├── cheese-slice-burger.jpg
    ├── vada-pav.jpg
    ├── dabeli.jpg
    ├── chowmein.jpg
    ├── bread-pakora.jpg
    ├── pav-bhaji.jpg
    ├── stall-front.jpg
    ├── gallery-1.jpg
    └── gallery-2.jpg
```

**Real photos are now in place** for: `golgappe.jpg`, `suji-golgappe.jpg`, `dahi-bhalla.jpg`, `papdi-chaat.jpg`, `veg-mayo-burger.jpg`, `cheese-slice-burger.jpg`, `vada-pav.jpg`, `dabeli.jpg`, `chowmein.jpg`, `bread-pakora.jpg`, `pav-bhaji.jpg`, plus two bonus shots in `gallery-1.jpg` and `gallery-2.jpg`.

Still using **generated placeholders** (swap these before launch, same filenames): `aloo-chaat.jpg`, `aloo-tikki.jpg`, `desi-burger.jpg`, `tandoori-burger.jpg`, `hero-bg.jpg`, `og-image.jpg`, `logo.png`, `favicon.png`, `stall-front.jpg`.

## Before you launch — replace these placeholders

1. **Images** — swap every file in `images/` for real photos, same filenames and roughly the same aspect ratio (menu photos are 4:3).
2. **Domain** — the canonical URL, Open Graph URL, Twitter card image URL, and sitemap URLs all use `https://oyeehoyeechaat.pages.dev/`. Once you have a custom domain, find-and-replace this across `index.html`, `robots.txt`, and `sitemap.xml`.
3. **Google Map** — the embedded map uses a text search for "Nangal Raya Shopping Complex, New Delhi." For a precise pin, get an embed link from Google Maps (Share → Embed a map) for the exact stall location and swap the `iframe` `src` in the Contact section.
4. **Instagram handle** — the Instagram button currently links to `instagram.com/oyeehoyeechaat`. Update to the real handle in `index.html`.
5. **Phone number** — WhatsApp and Call links use `+91 98992 42643`. Update in `index.html` if this changes (search for `919899242643`).

## Deploy on Cloudflare Pages

1. Push this folder to a GitHub repository (see below).
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select your repository.
4. Build settings: **Framework preset: None**, **Build command: (leave empty)**, **Build output directory: /** (root).
5. Click **Save and Deploy**. Cloudflare will give you a `*.pages.dev` URL immediately.
6. (Optional) Add a custom domain under **Custom domains** in your Pages project settings.

## Deploy on GitHub Pages (alternative)

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, choose the branch (e.g. `main`) and root folder `/`.
4. Save — your site will be live at `https://<username>.github.io/<repo>/`.

## Push to GitHub from scratch

```bash
cd oyee-hoyee-chaat
git init
git add .
git commit -m "Initial site: Oyee Hoyee Chaat"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Features included

- Mobile-first responsive layout, sticky navbar with hamburger menu on small screens
- Hero banner with tagline "Fresh • Hygienic • Delicious"
- Full menu with tabbed categories (Golgappe, Chaat, Burgers, Fast Food) and exact pricing
- Why Choose Us, Customer Reviews, FAQ (with schema markup), and Contact sections
- WhatsApp, Call, and Instagram buttons, plus a floating WhatsApp button
- Embedded Google Map
- SEO meta tags, Open Graph, Twitter Card, and Restaurant + FAQ schema.org JSON-LD
- Lazy-loaded images, smooth scroll, and scroll-reveal animations
- No build tools, frameworks, or dependencies — deploys as-is

## Local preview

Just open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
