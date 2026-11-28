// DealCompass — the deal finder's behaviour: a searchable, filterable grid of the deals in
// deals.js, and a page of its own for each deal. Hash routes only (#/ and #/deal/<id>), so the
// whole site runs from static files with no server and no network request, on a desktop and
// on a phone alike. State lives in the controls and the hash, never in storage.

import { DEALS, CHECKED_ON } from './deals.js';
import { money, discountPct, saving, verdictOf, categoryMark } from './format.js';

const app = document.getElementById('app');
document.getElementById('checked-on').textContent = CHECKED_ON;

// The filter state, read from the controls each time the list renders.
const state = { q: '', category: 'All', store: 'All', minPct: 0, sort: 'pct' };

const categories = ['All', ...new Set(DEALS.map((d) => d.category))];
const stores = ['All', ...new Set(DEALS.map((d) => d.store))];

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function heroStats() {
  const best = Math.max(...DEALS.map(discountPct));
  const trueLows = DEALS.filter((d) => d.verdict === 'true-low').length;
  const el = document.getElementById('hero-stats');
  el.innerHTML = [
    `<span class="stat"><strong>${DEALS.length}</strong> deals checked</span>`,
    `<span class="stat"><strong>${stores.length - 1}</strong> stores</span>`,
    `<span class="stat">up to <strong>${best}% off</strong></span>`,
    `<span class="stat"><strong>${trueLows}</strong> true lows</span>`,
  ].join('');
}

function visibleDeals() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountPct(d) < state.minPct) return false;
    if (q && !(`${d.product} ${d.store} ${d.category}`.toLowerCase().includes(q))) return false;
    return true;
  });
  const by = {
    pct: (a, b) => discountPct(b) - discountPct(a) || a.price - b.price,
    saving: (a, b) => saving(b) - saving(a),
    price: (a, b) => a.price - b.price,
  }[state.sort];
  return list.sort(by);
}

function cardHtml(d) {
  const v = verdictOf(d);
  return `
  <a class="card" href="#/deal/${d.id}">
    <span class="card-top">
      <span class="cat-mark" aria-hidden="true">${esc(categoryMark(d.category))}</span>
      <span class="pct">−${discountPct(d)}%</span>
    </span>
    <h3>${esc(d.product)}</h3>
    <p class="store-line">at <strong>${esc(d.store)}</strong> · ${esc(d.category)}</p>
    <span class="price-row">
      <span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
    </span>
    <span class="save">You save ${money(saving(d))}</span>
    <span class="pill pill-${d.verdict}">${esc(v.label)}</span>
    <p class="checked">Checked ${esc(d.checked)}</p>
    <span class="go">See the deal →</span>
  </a>`;
}

function listView() {
  const list = visibleDeals();
  app.innerHTML = `
  <section class="controls" aria-label="Find a deal">
    <div class="search-row">
      <input type="search" id="q" placeholder="Search deals — try “AirPods”, “OLED”, “SSD”…" value="${esc(state.q)}" aria-label="Search deals">
      <select id="sort" aria-label="Sort deals">
        <option value="pct" ${state.sort === 'pct' ? 'selected' : ''}>Biggest discount %</option>
        <option value="saving" ${state.sort === 'saving' ? 'selected' : ''}>Biggest saving $</option>
        <option value="price" ${state.sort === 'price' ? 'selected' : ''}>Lowest price</option>
      </select>
    </div>
    <div class="chips" role="group" aria-label="Filter by category">
      ${categories.map((c) => `<button class="chip" data-cat="${esc(c)}" aria-pressed="${state.category === c}">${esc(c)}</button>`).join('')}
    </div>
    <div class="filter-row">
      <label>Store
        <select id="store">
          ${stores.map((s) => `<option ${state.store === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
        </select>
      </label>
      <label>Discount at least
        <select id="minpct">
          ${[0, 25, 40, 50].map((n) => `<option value="${n}" ${state.minPct === n ? 'selected' : ''}>${n === 0 ? 'Any' : n + '% off'}</option>`).join('')}
        </select>
      </label>
    </div>
  </section>
  <p class="result-count"><strong>${list.length}</strong> of ${DEALS.length} deals shown</p>
  ${list.length
    ? `<section class="grid">${list.map(cardHtml).join('')}</section>`
    : `<div class="empty"><p>No deal matches that combination. Loosen a filter — the deals are real, so the list never pads itself out.</p></div>`}`;

  document.getElementById('q').addEventListener('input', (e) => { state.q = e.target.value; refreshGrid(); });
  document.getElementById('sort').addEventListener('change', (e) => { state.sort = e.target.value; refreshGrid(); });
  document.getElementById('store').addEventListener('change', (e) => { state.store = e.target.value; refreshGrid(); });
  document.getElementById('minpct').addEventListener('change', (e) => { state.minPct = Number(e.target.value); refreshGrid(); });
  app.querySelectorAll('[data-cat]').forEach((btn) => btn.addEventListener('click', () => {
    state.category = btn.dataset.cat;
    app.querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    refreshGrid();
  }));
}

// Re-render only the results under the controls, so typing in the search box never loses focus.
function refreshGrid() {
  const list = visibleDeals();
  const count = app.querySelector('.result-count');
  if (count) count.innerHTML = `<strong>${list.length}</strong> of ${DEALS.length} deals shown`;
  const old = app.querySelector('.grid, .empty');
  const tmp = document.createElement('div');
  tmp.innerHTML = list.length
    ? `<section class="grid">${list.map(cardHtml).join('')}</section>`
    : `<div class="empty"><p>No deal matches that combination. Loosen a filter — the deals are real, so the list never pads itself out.</p></div>`;
  if (old) old.replaceWith(tmp.firstElementChild);
}

function detailView(deal) {
  const v = verdictOf(deal);
  const others = DEALS.filter((d) => d.product === deal.product && d.id !== deal.id);
  app.innerHTML = `
  <a class="back" href="#/">← All deals</a>
  <article class="detail">
    <span class="pill pill-${deal.verdict}">${esc(v.label)}</span>
    <h2>${esc(deal.product)}</h2>
    <p class="store-line">at <strong>${esc(deal.store)}</strong> · ${esc(deal.category)}</p>
    <span class="price-row">
      <span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="pct">−${discountPct(deal)}%</span>
    </span>
    <dl class="detail-grid">
      <div><dt>You save</dt><dd>${money(saving(deal))} (${discountPct(deal)}% off)</dd></div>
      <div><dt>Verdict</dt><dd>${esc(v.label)}</dd></div>
      <div><dt>Price checked</dt><dd>${esc(deal.checked)}</dd></div>
      <div><dt>Read at</dt><dd>${esc(deal.source)}</dd></div>
    </dl>
    <p class="note"><strong>Why this verdict:</strong> ${esc(v.blurb)}</p>
    <p class="note">${esc(deal.note)}</p>
    <a class="store-button" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a>
    <p class="checked">The link opens this product's search at the store, so you land on its current price even if the deal page has moved.</p>
  </article>
  ${others.length ? `
  <section class="others">
    <h3>The same product at other stores</h3>
    <section class="grid">${others.map(cardHtml).join('')}</section>
  </section>` : ''}`;
}

// A filtered list can be linked, too: #/?cat=Audio&min=40&q=oled presets the controls.
// Unknown values are ignored, so a hand-typed link can never break the page.
function applyHashParams(hash) {
  const at = hash.indexOf('?');
  if (at === -1) return;
  const params = new URLSearchParams(hash.slice(at + 1));
  if (categories.includes(params.get('cat'))) state.category = params.get('cat');
  if (stores.includes(params.get('store'))) state.store = params.get('store');
  const min = Number(params.get('min'));
  if ([0, 25, 40, 50].includes(min)) state.minPct = min;
  if (params.get('q')) state.q = params.get('q');
  if (['pct', 'saving', 'price'].includes(params.get('sort'))) state.sort = params.get('sort');
}

function route() {
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  const deal = m && DEALS.find((d) => d.id === m[1]);
  if (deal) detailView(deal);
  else { applyHashParams(hash); listView(); }
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

heroStats();
window.addEventListener('hashchange', route);
route();
