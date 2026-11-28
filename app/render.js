// render.js — turns deal records into the HTML the page shows: grid cards and
// the detail view. Everything is built from the local data in deals.js; the
// only outbound links are the "see it" links to the source that listed the
// deal at its store.

import { CHECKED_ON, SOURCES } from './deals.js';
import { VERDICT_LABEL, discountPct, formatPrice, savings } from './filters.js';

export function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// A simple price-tag mark drawn in inline SVG, tinted per category.
const TAG_HUES = {
  TVs: '#4cc2ff',
  Audio: '#c792ff',
  Computing: '#7ee2a8',
  Gaming: '#ffb35c',
  'Smart Home': '#6fe3d4',
  Kitchen: '#ff8fa3',
  Home: '#ffd35c',
  Wearables: '#8fb8ff',
  Phones: '#a8e063',
};

export function tagMark(deal, size) {
  const hue = TAG_HUES[deal.category] ?? '#ffb35c';
  return `<svg class="tag-mark" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 3h8.6L21 12.4a2.3 2.3 0 0 1 0 3.2l-5.4 5.4a2.3 2.3 0 0 1-3.2 0L3 11.6Z" fill="${hue}"/>
    <circle cx="8" cy="8" r="2.1" fill="#14100c"/>
  </svg>`;
}

export function verdictBadge(deal) {
  return `<span class="verdict verdict-${deal.verdict}">${VERDICT_LABEL[deal.verdict]}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const source = SOURCES[deal.source];
  return `<article class="card">
    <a class="card-main" href="#/deal/${deal.id}">
      <div class="card-top">
        ${tagMark(deal, 26)}
        <span class="pct">-${pct}%</span>
      </div>
      <h3>${escapeHtml(deal.product)}</h3>
      <p class="store-line"><span class="store">${escapeHtml(deal.store)}</span> · ${escapeHtml(deal.category)}</p>
      <p class="price-line">
        <span class="price">${formatPrice(deal.price)}</span>
        <span class="was">${formatPrice(deal.was)}</span>
        <span class="save">Save ${formatPrice(savings(deal))}</span>
      </p>
      ${verdictBadge(deal)}
    </a>
    <p class="checked">Checked ${CHECKED_ON} · ${escapeHtml(source.name)}</p>
    <a class="see-it" href="${source.url}" target="_blank" rel="noopener">See it at ${escapeHtml(deal.store)} →</a>
  </article>`;
}

export function emptyState() {
  return `<div class="empty">
    <p class="empty-big">No deals match that.</p>
    <p>Try a shorter search, or clear a filter — every deal here was checked today, so the list itself is never empty.</p>
  </div>`;
}

export function dealDetail(deal, others) {
  const pct = discountPct(deal);
  const source = SOURCES[deal.source];
  const alsoHtml = others.length
    ? `<section class="also">
        <h2>Same product, other stores</h2>
        ${others
          .map(
            (other) => `<a class="also-row" href="#/deal/${other.id}">
              <span>${escapeHtml(other.store)}</span>
              <span class="also-price">${formatPrice(other.price)} <s>${formatPrice(other.was)}</s> (-${discountPct(other)}%)</span>
            </a>`,
          )
          .join('')}
      </section>`
    : '';
  return `<article class="detail">
    <a class="back" href="#/">← All deals</a>
    <div class="detail-head">
      ${tagMark(deal, 44)}
      <div>
        <h1>${escapeHtml(deal.product)}</h1>
        <p class="store-line"><span class="store">${escapeHtml(deal.store)}</span> · ${escapeHtml(deal.category)}</p>
      </div>
      <span class="pct pct-big">-${pct}%</span>
    </div>
    <p class="price-line price-big">
      <span class="price">${formatPrice(deal.price)}</span>
      <span class="was">${formatPrice(deal.was)}</span>
      <span class="save">You save ${formatPrice(savings(deal))}</span>
    </p>
    <div class="verdict-box verdict-border-${deal.verdict}">
      ${verdictBadge(deal)}
      <p>${escapeHtml(deal.verdictWhy)}</p>
    </div>
    <p class="note">${escapeHtml(deal.note)}</p>
    <p class="checked">Price checked ${CHECKED_ON}, read at: ${escapeHtml(source.name)}. Prices move fast on Black Friday weekend — confirm at the store before you buy.</p>
    <a class="see-it see-it-big" href="${source.url}" target="_blank" rel="noopener">See it at ${escapeHtml(deal.store)} →</a>
    ${alsoHtml}
  </article>`;
}
