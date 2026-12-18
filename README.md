# TellMe website

Website for TellMe (ⵜⵍⵎⵉ), custom T-shirt, hoodie and tote bag printing in Hay Tafrat, Aourir, Agadir.
Built with [Astro](https://astro.build). Three languages: French (`/`), Arabic (`/ar/`), English (`/en/`).

## Edit content
- All text, products, colours and designs: `src/i18n.js`
- Product drawings (to be replaced by real photos): `src/shapes.js`
- Page sections and styles: `src/components/Home.astro`
- SEO, fonts and business info for Google: `src/layouts/Base.astro`
- WhatsApp number: `WA` in `src/i18n.js`

## Run locally
```
npm install
npm run dev
```

## Deploy
Import this repo in Vercel (framework: Astro). Every push to `main` redeploys.
When the domain is bought, set `site` in `astro.config.mjs` and the Sitemap line in `public/robots.txt`.
