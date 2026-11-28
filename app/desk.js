// The desk: search, filters, sort, and one card per product.
// Deals load from deals.js after the shell, so the first load stays the page,
// the stylesheet, and these two modules.

import { dollarsOff, money, percentOff, whenLabel } from "./format.js";
import { MARKS, agreement, compareLine, scoreOf, whyLine } from "./score.js";

const board = document.getElementById("board");
const status = document.getElementById("status");
const when = document.getElementById("when");
const source = document.getElementById("source");
const legend = document.getElementById("legend");
const fields = {
  q: document.getElementById("q"),
  cat: document.getElementById("cat"),
  store: document.getElementById("store"),
  off: document.getElementById("off"),
  sort: document.getElementById("sort"),
};

let catalog = [];
let byGroup = new Map();

function esc(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function readHash() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ""));
  return {
    q: params.get("q") ?? "",
    cat: params.get("cat") ?? "",
    store: params.get("store") ?? "",
    off: params.get("off") ?? "0",
    sort: params.get("sort") ?? "best",
  };
}

function writeHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat) params.set("cat", state.cat);
  if (state.store) params.set("store", state.store);
  if (state.off && state.off !== "0") params.set("off", state.off);
  if (state.sort && state.sort !== "best") params.set("sort", state.sort);
  const next = params.toString();
  const current = location.hash.replace(/^#/, "");
  if (next !== current) {
    history.replaceState(null, "", next ? `#${next}` : location.pathname + location.search);
  }
}

function formState() {
  return {
    q: fields.q.value.trim(),
    cat: fields.cat.value,
    store: fields.store.value,
    off: fields.off.value,
    sort: fields.sort.value,
  };
}

function applyState(state) {
  if (fields.q.value !== state.q) fields.q.value = state.q;
  if (fields.cat.value !== state.cat) fields.cat.value = state.cat;
  if (fields.store.value !== state.store) fields.store.value = state.store;
  if (fields.off.value !== state.off) fields.off.value = state.off;
  if (fields.sort.value !== state.sort) fields.sort.value = state.sort;
}

function fillChoices() {
  const categories = [...new Set(catalog.map((deal) => deal.category))].sort();
  const stores = [...new Set(catalog.map((deal) => deal.store))].sort();
  fields.cat.innerHTML = `<option value="">All categories</option>${categories
    .map((name) => `<option value="${esc(name)}">${esc(name)}</option>`)
    .join("")}`;
  fields.store.innerHTML = `<option value="">All stores</option>${stores
    .map((name) => `<option value="${esc(name)}">${esc(name)}</option>`)
    .join("")}`;
}

function matches(deal, state) {
  if (state.cat && deal.category !== state.cat) return false;
  if (state.store && deal.store !== state.store) return false;
  if (percentOff(deal.price, deal.was) < Number(state.off || 0)) return false;
  if (!state.q) return true;
  const hay = `${deal.title} ${deal.store} ${deal.category} ${deal.detail} ${MARKS[deal.mark]}`.toLowerCase();
  return hay.includes(state.q.toLowerCase());
}

function featured(offers) {
  return offers.slice().sort((a, b) => a.price - b.price || a.store.localeCompare(b.store))[0];
}

function ordered(state) {
  const groups = new Map();
  for (const deal of catalog) {
    if (!matches(deal, state)) continue;
    if (!groups.has(deal.group)) groups.set(deal.group, []);
    groups.get(deal.group).push(deal);
  }
  const rows = [...groups.values()].map((offers) => {
    const deal = featured(offers);
    const siblings = byGroup.get(deal.group);
    return { deal, siblings };
  });
  const cmp = {
    best: (a, b) => scoreOf(b.deal, b.siblings) - scoreOf(a.deal, a.siblings),
    pct: (a, b) => percentOff(b.deal.price, b.deal.was) - percentOff(a.deal.price, a.deal.was),
    save: (a, b) => dollarsOff(b.deal.price, b.deal.was) - dollarsOff(a.deal.price, a.deal.was),
    price: (a, b) => a.deal.price - b.deal.price,
    agree: (a, b) => agreement(b.deal, b.siblings) - agreement(a.deal, a.siblings),
  }[state.sort] ?? ((a, b) => scoreOf(b.deal, b.siblings) - scoreOf(a.deal, a.siblings));
  rows.sort((a, b) => cmp(a, b) || a.deal.title.localeCompare(b.deal.title) || a.deal.store.localeCompare(b.deal.store));
  return rows;
}

function cardHtml(deal, siblings) {
  const percent = percentOff(deal.price, deal.was);
  const saved = money(dollarsOff(deal.price, deal.was));
  const others = compareLine(deal, siblings);
  const note = deal.detail ? `<p class="note">${esc(deal.detail)}</p>` : "";
  const also = others ? `<p class="also">Also checked: ${esc(others)}</p>` : "";
  return `<article class="card ${esc(deal.mark)}">
    <div class="card-top"><p class="stamp">${esc(MARKS[deal.mark])}</p><p class="cat">${esc(deal.category)}</p></div>
    <h2>${esc(deal.title)}</h2>
    <div class="price-row"><p class="price">${money(deal.price)}</p><p class="off">${percent}% off</p></div>
    <div class="store-row"><a href="${esc(deal.url)}">At ${esc(deal.store)}</a><p class="was">was ${money(deal.was)}</p></div>
    <p class="save">Save ${saved}</p>
    ${note}
    <p class="why">${esc(whyLine(deal, siblings))}</p>
    ${also}
    <p class="checked">Checked ${esc(whenLabel(deal.checked))} · ${esc(deal.source)}</p>
  </article>`;
}

function render() {
  window.__shotReady = false;
  const state = formState();
  writeHash(state);
  const rows = ordered(state);
  const products = new Set(catalog.map((deal) => deal.group)).size;
  const sortName = {
    best: "best deal first",
    pct: "largest percent off first",
    save: "most dollars saved first",
    price: "lowest price first",
    agree: "most stores agreeing first",
  }[state.sort] ?? "best deal first";
  status.textContent = rows.length === products
    ? `${products} products · ${catalog.length} store prices · ${sortName}`
    : `Showing ${rows.length} of ${products} products · ${catalog.length} store prices · ${sortName}`;
  board.innerHTML = rows.length
    ? rows.map(({ deal, siblings }) => cardHtml(deal, siblings)).join("")
    : `<p class="empty">Nothing matches. Clear the search or pick a wider discount.</p>`;
  window.__shotReady = true;
}

function paintLegend() {
  legend.innerHTML = Object.entries(MARKS)
    .map(([key, label]) => `<li><span class="swatch ${key}"></span>${esc(label)}</li>`)
    .join("");
}

const { deals, CHECKED, SOURCE, SOURCE_URL } = await import("./deals.js");
catalog = deals;
byGroup = new Map();
for (const deal of catalog) {
  if (!byGroup.has(deal.group)) byGroup.set(deal.group, []);
  byGroup.get(deal.group).push(deal);
}
when.textContent = `Prices read ${whenLabel(CHECKED)}`;
source.innerHTML = `Usual prices and store links from <a href="${esc(SOURCE_URL)}">${esc(SOURCE)}</a>. The percent is computed from the two prices on the card.`;
fillChoices();
paintLegend();
applyState(readHash());
for (const field of Object.values(fields)) field.addEventListener("input", render);
window.addEventListener("hashchange", () => {
  applyState(readHash());
  render();
});
render();
