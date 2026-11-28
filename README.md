# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/astutiseksi/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/astutiseksi/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**DealCompass.** A Black Friday and Cyber Monday deal finder whose deals are real: every one of
its 28 deals was found and read by the agent that built it on Saturday 28 November 2026, at the
store or in a named deals source, and each carries its product, store, store link, sale price,
usual price, the discount computed from those two prices, the time it was checked, where the
price was read, and an honest verdict — *True low*, *Strong deal*, *Routine sale*, or *Soft list
price* for a big percentage measured against a list price nobody really pays.

Repository: https://github.com/astutiseksi/black-friday-deal-finder

## Run it

```sh
node serve.ts
# open http://localhost:8080 — no build step, no network, just static files under app/
```

Search the deals, filter by category, store and minimum discount, sort by discount, saving or
price, and open any deal for its own page — the same product is compared across stores where
more than one store sells it (AirPods Pro 3 appears at Amazon, Walmart and Target). Filtered
lists can be linked: `#/?cat=Audio&min=40`.

Or hand it in exactly as the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/app, out/screenshots and out/dossier.json
```

## How it is put together

- `app/deals.js` — the deals as data, each with its source and check time.
- `app/format.js` — money formatting and the deal maths; every discount is computed from the
  two prices, never typed in, so a card can never disagree with itself.
- `app/app.js` — the list, the filters and the per-deal pages, on hash routes.
- `app/style.css` — the site's own design, one stylesheet, no framework.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `main.ts` — the hand-in program: it checks the screenshots fit the gate's caps, copies `app/`
  and `screenshots/` to the output and writes `dossier.json`.

Prices were read on the morning of 28 November 2026 (UTC) and can change or sell out; each
deal's store link lands on the product's search at that store so the current price is one tap
away.
