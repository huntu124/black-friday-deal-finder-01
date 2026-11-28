// Scoring + filtering logic. Score mixes discount depth with the verdict signal:
// a new all-time low earns a bonus, a routine sale is capped below deep cuts.
import { deals, VERDICTS } from './data.js';

const BONUS = { 'new-low': 14, 'strong': 8, 'good': 0 };

export function scoreOf(d) {
  const pct = (1 - d.sale / d.list) * 100;
  return Math.round(Math.min(pct, 70) + (BONUS[d.ver] ?? 0) + Math.min(pct, 30));
}

export function pctOf(d) { return (1 - d.sale / d.list) * 100; }

export function money(v) {
  return '$' + (Number.isInteger(v) ? v.toString() : v.toFixed(2));
}

export function filterDeals({ q, cat, store, minPct, ver }, sortKey) {
  const needle = q.trim().toLowerCase();
  let list = deals.filter((d) => {
    if (needle && !(d.product.toLowerCase().includes(needle) || d.store.toLowerCase().includes(needle) || d.cat.toLowerCase().includes(needle))) return false;
    if (cat !== 'all' && d.cat !== cat) return false;
    if (store !== 'all' && d.store !== store) return false;
    if (pctOf(d) < minPct) return false;
    if (ver !== 'all' && d.ver !== ver) return false;
    return true;
  });
  const by = {
    score: (a, b) => scoreOf(b) - scoreOf(a),
    pct: (a, b) => pctOf(b) - pctOf(a),
    price: (a, b) => a.sale - b.sale,
    save: (a, b) => (b.list - b.sale) - (a.list - a.sale),
  };
  list = [...list].sort(by[sortKey] ?? by.score);
  return list;
}

export function verdictOf(d) { return VERDICTS[d.ver]; }
