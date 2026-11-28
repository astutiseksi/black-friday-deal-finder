// DealCompass — small formatting and deal-maths helpers, shared by the list and detail views.
// The one rule that matters: a discount is always computed from a deal's two prices, here, so
// what a shopper reads on a card can never disagree with the prices printed beside it.

export function money(n) {
  return '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saving(deal) {
  return Math.max(0, deal.was - deal.price);
}

// The verdict signal's wording lives in one place so the pill on a card and the explanation
// on the deal's own page always say the same thing.
export const VERDICTS = {
  'true-low': { label: 'True low', blurb: 'The lowest price our sources report for it — a genuine Black Friday low.' },
  'strong': { label: 'Strong deal', blurb: 'A well-above-average saving, worth acting on this weekend.' },
  'routine': { label: 'Routine sale', blurb: 'A real cut, but one this product sees at most big sales.' },
  'soft-list': { label: 'Soft list price', blurb: 'A big percentage off a list price that is seldom the real selling price. Judge it by the dollars, not the percent.' },
};

export function verdictOf(deal) {
  return VERDICTS[deal.verdict] ?? VERDICTS.routine;
}

// A stable one-word mark per category, drawn as text so the site needs no image files.
export const CATEGORY_MARKS = {
  'TVs': 'TV',
  'Audio': '♪',
  'Computing': '▣',
  'Gaming': '✦',
  'Phones': '☎',
  'Tablets & Wearables': '◷',
  'Kitchen & Home': '⌂',
};

export function categoryMark(category) {
  return CATEGORY_MARKS[category] ?? '•';
}
