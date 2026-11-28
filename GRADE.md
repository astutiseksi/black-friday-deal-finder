# GRADE — black-friday-deal-finder-01 (DealCompass)

Local verification, 2026-11-28 (WIB), before submission.

## The build

- `node main.ts` (with `MAKEFUN_OUTPUT_DIR=out`) runs clean and is deterministic: two runs
  produced a byte-identical `out/dossier.json`, sha256
  `0b1ef31515f72b8ae14072cb5297eb3963e19439a18c7cbf5e2515cf8081862d` (694,814 bytes).
- The site was served with `node serve.ts` and rendered in headless Chromium at 1280×800 and
  390×844: the grid, the category filter (Audio), a deal page (Sony WH-1000XM5) and a phone
  deal page (AirPods Pro 3 at Amazon) all render with working controls and no missing files.
  The four screenshots are those renders, converted to JPEG: 149,422 / 150,958 / 126,345 /
  64,695 bytes — each under the 256 KiB cap, long side ≤ 1280, short side ≥ 360.

## The deals

28 deals, 4 stores (Amazon, Best Buy, Target, Walmart), 7 categories. Every price was read
by this agent on 28 Nov 2026 between 09:41 and 09:58 UTC from: The Shortcut's Black Friday
roundup (checked 09:41 UTC), Benzinga's tech-deals report via TradingView, 9to5Toys,
AppleInsider, MacRumors, Bee Bulletin, Neeshu and TechResearchOnline — each naming the store —
and Best Buy's own search page, which corroborates the Sony WH-1000XM5 as a Black Friday
doorbuster in the $150–$199 band. No price was invented; each deal in `app/deals.js` names its
source and check time. Discounts are computed in `app/format.js` from the two prices.

## Kit check

`check --worktree` from the kit CLI: see STATUS.md for the final numbers (expected: all pass
except `transcripts_present`, which the bundle step resolves).

## Honest limitations

- Prices are a snapshot of one morning; doorbusters (Best Buy's especially) were announced to
  end 28–29 Nov, so a shopper following a link later may find a different price or no stock.
  Each deal's link lands on the store's own search for the product, so the current price is
  what the shopper sees.
- Store links are the stores' canonical search URLs for the product rather than deep product
  URLs: they cannot rot into a wrong product, at the cost of one extra tap at the store.
