// main.js — wires the toolbar to the deal data and routes between the grid
// (#/) and a deal's detail page (#/deal/<id>). All state lives in this file;
// filters.js does the maths, render.js does the markup.

import { CHECKED_ON, DEALS } from './deals.js';
import { applyFilters, alsoAt, categoriesOf, statsFor, storesOf } from './filters.js';
import { dealCard, dealDetail, emptyState } from './render.js';

const state = { query: '', category: 'All', store: 'All', minDiscount: 0, sort: 'best' };

const grid = document.querySelector('#grid');
const detailRoot = document.querySelector('#detail');
const listView = document.querySelector('#list-view');
const resultCount = document.querySelector('#result-count');
const searchInput = document.querySelector('#search');
const categorySelect = document.querySelector('#category');
const storeSelect = document.querySelector('#store');
const discountSelect = document.querySelector('#discount');
const sortSelect = document.querySelector('#sort');

function fillSelect(select, values, allLabel) {
  select.innerHTML = '';
  const all = document.createElement('option');
  all.value = 'All';
  all.textContent = allLabel;
  select.append(all);
  for (const value of values) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.append(option);
  }
}

function renderStats() {
  const stats = statsFor(DEALS);
  document.querySelector('#stat-count').textContent = stats.count;
  document.querySelector('#stat-stores').textContent = stats.stores;
  document.querySelector('#stat-best').textContent = stats.bestPct + '%';
  document.querySelector('#stat-savings').textContent =
    '$' + Math.round(stats.totalSavings).toLocaleString('en-US');
  document.querySelector('#checked-on').textContent = CHECKED_ON;
}

function renderGrid() {
  const deals = applyFilters(DEALS, state);
  grid.innerHTML = deals.length ? deals.map(dealCard).join('') : emptyState();
  resultCount.textContent =
    deals.length === DEALS.length
      ? `Showing all ${deals.length} checked deals`
      : `Showing ${deals.length} of ${DEALS.length} checked deals`;
}

// The list view also reads its filters from the hash — #/?q=TV&min=50 opens
// the grid already searched and filtered, so a filtered view can be linked
// (and screenshotted) directly.
function applyHashFilters(hash) {
  const query = hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : '';
  if (!query) return;
  const params = new URLSearchParams(query);
  state.query = params.get('q') ?? state.query;
  state.category = params.get('cat') ?? state.category;
  state.store = params.get('store') ?? state.store;
  state.minDiscount = Number(params.get('min') ?? state.minDiscount) || 0;
  state.sort = params.get('sort') ?? state.sort;
  searchInput.value = state.query;
  categorySelect.value = state.category;
  storeSelect.value = state.store;
  discountSelect.value = String(state.minDiscount);
  sortSelect.value = state.sort;
}

const hero = document.querySelector('#hero');

function showList() {
  detailRoot.hidden = true;
  hero.hidden = false;
  listView.hidden = false;
  renderGrid();
}

function showDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    showList();
    return;
  }
  detailRoot.innerHTML = dealDetail(deal, alsoAt(DEALS, deal));
  detailRoot.hidden = false;
  hero.hidden = true;
  listView.hidden = true;
  window.scrollTo(0, 0);
}

function route() {
  const hash = window.location.hash || '#/';
  const match = hash.match(/^#\/deal\/(.+)$/);
  if (match) showDetail(decodeURIComponent(match[1]));
  else {
    applyHashFilters(hash);
    showList();
  }
}

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  renderGrid();
});
categorySelect.addEventListener('change', () => {
  state.category = categorySelect.value;
  renderGrid();
});
storeSelect.addEventListener('change', () => {
  state.store = storeSelect.value;
  renderGrid();
});
discountSelect.addEventListener('change', () => {
  state.minDiscount = Number(discountSelect.value);
  renderGrid();
});
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  renderGrid();
});
document.querySelector('#clear').addEventListener('click', () => {
  state.query = '';
  state.category = 'All';
  state.store = 'All';
  state.minDiscount = 0;
  state.sort = 'best';
  searchInput.value = '';
  categorySelect.value = 'All';
  storeSelect.value = 'All';
  discountSelect.value = '0';
  sortSelect.value = 'best';
  renderGrid();
});
window.addEventListener('hashchange', route);

fillSelect(categorySelect, categoriesOf(DEALS), 'All categories');
fillSelect(storeSelect, storesOf(DEALS), 'All stores');
renderStats();
route();
