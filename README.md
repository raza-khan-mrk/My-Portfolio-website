# Raza Khan — Portfolio (multi-page)

Interactive-workspace portfolio for **Muhammad Raza Khan** — full-stack developer, photographer & videographer.

## Run it
Just open **index.html** in any browser (double-click). All pages, styles, scripts and
assets load via relative paths, so it works offline and on mobile.

## Deploy (free)
Upload the whole folder to **GitHub Pages**, **Netlify** or **Vercel**. `index.html` is the entry point — no build step.

## Structure
- `index.html` … `contact.html` — eight separate pages (Home, About, Work, Photo, Film, Experience, Certificates, Contact)
- `css/styles.css` — all styling
- `js/main.js` — shared behaviour (nav, loader, theme + BMW car, desk nav, galleries, page transitions, contact)
- `js/certificates.js` — certificate card-shuffle
- `assets/` — your photo, CV, 13 certificates, and a `photos/` folder to drop real shots

## Themes
Top-right toggle switches **Studio ⇄ BMW**. BMW mode repaints the accents with the M
tri-stripe and sends a car across the screen. Your choice is remembered between pages.

## Editing tips
- Photography: replace the placeholder `<svg>` in each `.film-frame` with `<img src="assets/photos/…">`.
- Videography: add a YouTube/Vimeo URL to a tile's `data-video` attribute and it plays in the lightbox.
