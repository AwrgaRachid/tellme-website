# TELLME website

Premium contemporary Moroccan streetwear — moroccotellme.com. Built with Astro, hosted on Cloudflare Workers (static assets), auto-deployed from GitHub.

## Where things live
- `src/data/catalog.js` — products, colours, sizes, **selling price tiers**, shipping fees.
- `src/data/ui.js` — all interface text in French, Arabic and English.
- `src/components/` — Header, Footer, Bag (WhatsApp cart), Home, ProductPage, InfoPage.
- `src/pages/` — routes: `/`, `/ar/`, `/en/`, `/p/<id>/`, `/info/`, `/products.json`.
- `public/img/` — product photos (WebP) and logo files.

## Change a price
Edit `TIERS` in `src/data/catalog.js` (`[minimum quantity, price per piece]`), commit and push. Cloudflare rebuilds in about a minute.
Production costs must never be added to this repository: keep them in a private sheet.

## Add a product
Add photos to `public/img/` (WebP), then one entry to `PRODUCTS` in `catalog.js`. Its page is created automatically in all three languages.

## Run locally
```
npm install
npm run dev
```
