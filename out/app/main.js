// App bootstrap: wires the search box, filters and sort selector to the deal list,
// fills the stat bar and store/category dropdowns, marks the page ready for screenshots.
import { deals, CHECKED_AT, STORES, CATS, VERDICTS } from './data.js';
import { filterDeals, pctOf, money } from './scoring.js';
import { renderList } from './views.js';

const state = { q: '', cat: 'all', store: 'all', minPct: 0, ver: 'all', sort: 'score' };

function el(id) { return document.getElementById(id); }

function fillSelect(sel, values) {
  for (const v of values) {
    const o = document.createElement('option');
    o.value = v.value; o.textContent = v.label;
    sel.appendChild(o);
  }
}

function update() {
  const list = filterDeals(state, state.sort);
  renderList(el('grid'), list);
  const avg = list.length ? (list.reduce((s, d) => s + pctOf(d), 0) / list.length).toFixed(0) : 0;
  const best = list.reduce((s, d) => Math.max(s, d.list - d.sale), 0);
  el('count').textContent = `${list.length} of ${deals.length} deals shown`;
  el('stat-count').textContent = String(deals.length);
  el('stat-avg').textContent = avg + '%';
  el('stat-save').textContent = money(best);
  el('stat-low').textContent = String(deals.filter((d) => d.ver === 'new-low').length);
}

function init() {
  const params = new URLSearchParams(location.search);
  if (params.has('q')) el('q').value = state.q = params.get('q');
  for (const [k, id] of [['cat','cat'],['store','store'],['minpct','minpct'],['ver','ver'],['sort','sort']]) {
    if (params.has(k)) { el(id).value = state[k] = k === 'minpct' ? Number(params.get(k)) : params.get(k); }
  }
  el('stamp').textContent = `All ${deals.length} deals price-checked ${CHECKED_AT.replace('T', ' ').replace('Z', ' UTC')} — every price read from a retailer listing or a deal source that names the store and both prices.`;
  fillSelect(el('cat'), [{ value: 'all', label: 'All categories' }, ...CATS.map((c) => ({ value: c, label: c }))]);
  fillSelect(el('store'), [{ value: 'all', label: 'All stores' }, ...STORES.map((s) => ({ value: s, label: s }))]);
  el('q').addEventListener('input', (e) => { state.q = e.target.value; update(); });
  el('cat').addEventListener('change', (e) => { state.cat = e.target.value; update(); });
  el('store').addEventListener('change', (e) => { state.store = e.target.value; update(); });
  el('minpct').addEventListener('change', (e) => { state.minPct = Number(e.target.value); update(); });
  el('ver').addEventListener('change', (e) => { state.ver = e.target.value; update(); });
  el('sort').addEventListener('change', (e) => { state.sort = e.target.value; update(); });
  update();
  window.__shotReady = true;
}

init();
