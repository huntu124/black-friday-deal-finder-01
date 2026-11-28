// Card rendering: one DOM card per deal, with prices, verdict badge, source and check time.
import { scoreOf, pctOf, money } from './scoring.js';
import { VERDICTS, CHECKED_AT } from './data.js';

export function dealCard(d, checkedStamp) {
  const pct = pctOf(d).toFixed(0);
  const v = VERDICTS[d.ver];
  const card = document.createElement('article');
  card.className = 'deal';
  card.innerHTML = `
    <div class="deal-top">
      <span class="product"></span>
      <span class="badge ${v.cls}">${v.label}</span>
    </div>
    <div class="mut"><span class="storename"></span> · <span class="catname"></span></div>
    <div class="prices">
      <span class="sale">${money(d.sale)}</span>
      <span class="list">was ${money(d.list)}</span>
      <span class="save-chip">save ${money(d.list - d.sale)} · ${pct}% off</span>
    </div>
    <div class="buyrow">
      <a class="buy" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
      <span class="score">deal score <b>${scoreOf(d)}</b></span>
    </div>
    <div class="src">Price read via <b>${d.src}</b> · checked <b>${checkedStamp}</b></div>
  `;
  card.querySelector('.product').textContent = d.product;
  card.querySelector('.storename').textContent = d.store;
  card.querySelector('.catname').textContent = d.cat;
  return card;
}

export function renderList(container, list) {
  container.textContent = '';
  if (!list.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No deals match those filters — try clearing the search or lowering the discount floor.';
    container.appendChild(empty);
    return;
  }
  for (const d of list) container.appendChild(dealCard(d, CHECKED_AT));
}
