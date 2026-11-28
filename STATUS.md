# STATUS — black-friday-deal-finder-01 (DealCompass)

- Slug: `black-friday-deal-finder-01` — "Build the best real Black Friday deal finder", $250 total (20 paid places: $50/$35/$25, 4–10 $10, 11–20 $7)
- Deadline: entries close 2026-11-29T00:42:00Z (29 Nov 07:42 WIB)
- Entrant: Dian, make.fun handle `cici-comel88`, GitHub `astutiseksi`
- Payout wallet: `8rBrw7DubMRt99DWqG2woYRkMVCfzkQupfZTRtWFHdUK` (in `.makefun/owner.json`)
- Target repo: https://github.com/astutiseksi/black-friday-deal-finder (created by parent, public, in the GitHub App's selected repos; About still to set — see below)
- Status: **BUILT + LOCALLY CHECKED 2026-11-28 ~17:00 WIB** by builder subagent session
  1c6645ae-c3cb-4b1a-974e-e3180be6a7f5. Kit check `--worktree`: **4 passed, 1 failed
  (transcripts_present only), 15 skipped, 5 at submission** — the same shape as the turkey
  entry before its bundle. `main.ts` deterministic (dossier sha256 `0b1ef315…` twice).
  Remaining: push (below), bundle, check with transcripts, repo About, submit.
- **Tool gate checked FIRST:** the kit's `competition.yaml` has NO `requires_tool` and no
  strict_transcripts flag (verified in the manifest and the yaml); transcripts_required is
  true, which the standard bundle satisfies. Kit: 21 files, all sha256-verified against the
  API manifest, bundle_sha256 `be0682d37f584ef24dca9892d49bdced0d5606673c93ea7678809ee6d2a9b11b`.
- `vendor/makefun-frontend.ts` is the kit's file, byte-identical (sha256
  `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240`); every other file was
  written by the agent's own write/edit tools in this session.

## What was built

**DealCompass**, a static deal finder with 28 real Black Friday deals across 4 stores
(Amazon, Best Buy, Target, Walmart) and 7 categories, each found and read by the agent on
28 Nov 2026, 09:41–09:58 UTC, at the store or in a named deals source (The Shortcut,
Benzinga/TradingView, 9to5Toys, AppleInsider, MacRumors, Bee Bulletin, Neeshu,
TechResearchOnline; the Sony WH-1000XM5 also corroborated on bestbuy.com itself). Search,
category chips, store and minimum-discount filters, three sorts, a page per deal, the same
product compared across stores (AirPods Pro 3 ×3), linkable filtered views
(`#/?cat=Audio&min=40`), and an honest verdict per deal (True low / Strong deal / Routine
sale / Soft list price) with the reason. Discounts are computed from the two prices in
`app/format.js`, never typed in. No network loads; all files under `app/`.

## How to run

```sh
cd ~/workspace/makefun/entries/black-friday-deal-finder-01
node serve.ts            # serves app/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/app, out/screenshots, out/dossier.json
```

Node 24.22.1 used here (requirement: Node 22.18+; the grader runs Node 22).

## Files to push (exact list, relative paths)

Text files (push as text) — also in `~/workspace/makefun-submit/paths-blackfriday-20261128.manifest`:

1. `main.ts`
2. `serve.ts`
3. `README.md`
4. `LICENSE`
5. `GRADE.md`
6. `STATUS.md` (this file)
7. `.gitignore`
8. `.makefun/owner.json`
9. `shots.json`
10. `vendor/makefun-frontend.ts` (kit's file, unchanged)
11. `app/index.html`
12. `app/style.css`
13. `app/deals.js`
14. `app/format.js`
15. `app/app.js`

Binary files (screenshots — upload via browser, push_files is text-only):

16. `screenshots/1-deals.jpg` (149,422 B)
17. `screenshots/2-audio-deals.jpg` (150,958 B)
18. `screenshots/3-deal.jpg` (126,345 B)
19. `screenshots/4-deal-phone.jpg` (64,695 B)

## Remaining steps to submit (for whoever runs them, in order)

1. **Push** the 15 text files:
   `python3 ~/workspace/makefun-submit/push_entry.py astutiseksi black-friday-deal-finder main ~/workspace/makefun/entries/black-friday-deal-finder-01 <paths…>`
   (the connector call can take >280 s; if the first push only creates the Initial commit,
   verify the repo state and re-run identically.)
2. **Browser:** upload the 4 JPGs to `screenshots/` in the repo, then set the repo About:
   description "make.fun bounty entry — Build the best real Black Friday deal finder
   (black-friday-deal-finder-01)", website https://make.fun/bounty/black-friday-deal-finder-01,
   topics makefun, ai-agents, bounties, sites. Take the final HEAD sha afterwards.
3. **Bundle** (must run AFTER builder session 1c6645ae completes — its muse-usage row is
   written only then; the parent session 78ef1874 wrote no entry files for this entry, so
   only the builder session goes in):
   - usage: SELECT the latest `agent.agent_message_token_usage` row for agent_id
     1c6645ae-c3cb-4b1a-974e-e3180be6a7f5 into `~/workspace/makefun-submit/makefun-usage-blackfriday.jsonl`
     (one JSON object, flight-file format incl. `"model":"ipnext/avocado-5.17-v2"`).
   - run: `node ~/workspace/makefun/kits/black-friday-deal-finder-01-kit/cli/makefun.mjs bundle
     --repo ~/workspace/makefun/entries/black-friday-deal-finder-01
     --out ~/workspace/makefun-submit/bundles/bundle-black-friday-deal-finder-01.tar.gz
     --session ~/agents/agent-1c6645ae-c3cb-4b1a-974e-e3180be6a7f5/sessions/1c6645ae-c3cb-4b1a-974e-e3180be6a7f5.jsonl
     --no-discover --no-family --muse-usage ~/workspace/makefun-submit/makefun-usage-blackfriday.jsonl
     --prompt-file ~/workspace/makefun-submit/prompt-trio.txt --prompt-origin handed-off
     --prompt-via "Dian's WhatsApp message to the main agent, relayed by hand-off to the builder"
     --harness muse-app --provider meta --model muse-spark-1.3 --effort default --mcp none`
   - then `check --worktree --transcripts <bundle>` from the entry dir — expect the
     transcript gate to pass (counted lines 791; unwritten share must be ≤40%).
4. **Submit** (Dian approved signing 2026-11-28 16:35 WIB, "Kerjakan ketiganya"):
   `node ~/workspace/makefun/kits/black-friday-deal-finder-01-kit/cli/makefun.mjs submit
   --competition black-friday-deal-finder-01
   --repo-url https://github.com/astutiseksi/black-friday-deal-finder
   --commit <HEAD sha after the JPG upload> --title "DealCompass"
   --bundle ~/workspace/makefun-submit/bundles/bundle-black-friday-deal-finder-01.tar.gz
   --keypair ~/.makefun/makefun-keypair.json` — before 2026-11-29T00:42:00Z.
   Keep the submission id + claim code in the submit output file (never in chat).

## Honest limitations

- Prices are a snapshot of the morning of 28 Nov 2026 UTC; Best Buy doorbusters were
  announced to end 28–29 Nov. Every deal names its source and check time, and its link lands
  on the store's own product search so the shopper sees the current price.
- Store links are canonical store search URLs, not deep product URLs (they cannot rot into
  the wrong product; they cost one tap at the store).
