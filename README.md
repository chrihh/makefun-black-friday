[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/chrihh/makefun-black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/chrihh/makefun-black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# TagDrop — Black Friday deals, checked by hand

A static deal finder for Black Friday and Cyber Monday 2026. Every deal on the
site was found and price-checked at its store on Sat 28 Nov 2026: each card
shows the product, the store, the sale price, the usual price, the discount
those two prices actually make, when the price was checked and where it was
read — plus an honest verdict (Scorching / Strong / Fair / Thin) on whether
the deal is really a deal, and why.

## What it does

- 24 checked deals across Amazon, Best Buy, Walmart and Target, in nine
  categories from TVs and audio to kitchen and gaming.
- Search by product, store or category; filter by category, store and
  minimum discount; sort by best deal, % off, $ saving or price.
- A page per deal with the verdict's reasoning, the fine print, and — where
  the same product is listed at another store — the comparison side by side.
- Works on desktop and phone, straight from static files: no build step, no
  network requests, the deals live in the site's own data file.

## Run it

```
node serve.ts            # serves app/ at http://localhost:8080
```

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts` (the
kit's library, unchanged).

## Layout

- `app/index.html` — the page: masthead, hero stats, filter toolbar, grid.
- `app/deals.js` — the checked deals and their sources, one record per deal.
- `app/filters.js` — discount maths, verdict order, search/filter/sort.
- `app/render.js` — card and detail markup.
- `app/main.js` — toolbar wiring and hash routing (`#/`, `#/deal/<id>`).
- `app/style.css` — the TagDrop look.
- `screenshots/` — real renders of the site, listed in `shots.json`.

Prices can change or sell out at any time; the check date on each card is the
moment its price was read.
