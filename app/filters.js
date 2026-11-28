// filters.js — pure deal maths and list logic: discounts, verdict order,
// search, filtering and sorting. No DOM in here, so the same functions drive
// the grid, the counts and the detail page's "also at" comparisons.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savings(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function formatPrice(value) {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  return (
    '$' +
    value.toLocaleString('en-US', {
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: 2,
    })
  );
}

// Verdicts from most to least convincing, so "Best deals first" can rank by
// verdict before it ranks by raw percentage.
export const VERDICT_ORDER = { scorching: 0, strong: 1, fair: 2, thin: 3 };

export const VERDICT_LABEL = {
  scorching: 'Scorching — real low',
  strong: 'Strong deal',
  fair: 'Fair price',
  thin: 'Thin discount',
};

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

function matchesSearch(deal, query) {
  if (!query) return true;
  const haystack = `${deal.product} ${deal.store} ${deal.category}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

// state: { query, category, store, minDiscount, sort }
export function applyFilters(deals, state) {
  const filtered = deals.filter(
    (deal) =>
      matchesSearch(deal, state.query) &&
      (state.category === 'All' || deal.category === state.category) &&
      (state.store === 'All' || deal.store === state.store) &&
      discountPct(deal) >= state.minDiscount,
  );
  return sortDeals(filtered, state.sort);
}

export function sortDeals(deals, sort) {
  const by = {
    best: (a, b) =>
      VERDICT_ORDER[a.verdict] - VERDICT_ORDER[b.verdict] ||
      discountPct(b) - discountPct(a) ||
      savings(b) - savings(a),
    discount: (a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a),
    savings: (a, b) => savings(b) - savings(a),
    'price-low': (a, b) => a.price - b.price,
    'price-high': (a, b) => b.price - a.price,
  };
  return [...deals].sort(by[sort] ?? by.best);
}

// Other listings of the same product (same `group`) at other stores.
export function alsoAt(deals, deal) {
  if (!deal.group) return [];
  return deals.filter((other) => other.group === deal.group && other.id !== deal.id);
}

export function statsFor(deals) {
  const best = deals.reduce((top, d) => (discountPct(d) > discountPct(top) ? d : top), deals[0]);
  return {
    count: deals.length,
    stores: storesOf(deals).length,
    categories: categoriesOf(deals).length,
    bestPct: deals.length ? discountPct(best) : 0,
    totalSavings: deals.reduce((sum, d) => sum + savings(d), 0),
  };
}
