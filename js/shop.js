const FILTERS = [
  ['life', 'Cat', { Adult: 'Adult', Kitten: 'Kitten' }, p => [p.life]],
  ['kind', 'Food', { wet: 'Wet food', dry: 'Dry food', combo: 'Wet + dry combo' }, p => [p.kind]],
  ['flavour', 'Flavour', { Chicken: 'Chicken', Tuna: 'Tuna', Salmon: 'Salmon', 'Ocean fish': 'Ocean fish' }, p => p.flavours.flatMap(f => f === 'Chicken & tuna' ? ['Chicken', 'Tuna'] : f === 'Fish & chicken' ? ['Chicken'] : [f])],
  ['format', 'Pack', { Single: 'Single recipe', 'Box of 12': 'Box of 12', 'Trial pack': 'Trial pack', Combo: 'Combo' }, p => [p.format]],
  ['stock', 'Availability', { in: 'In stock' }, p => p.inStock ? ['in'] : []],
];
const params = new URLSearchParams(location.search);
const state = Object.fromEntries(FILTERS.map(([k, , o]) => [k, params.getAll(k).filter(v => v in o)]));
const q = $('#q'), sort = $('#sort'), form = $('#filters');
q.value = params.get('q') || ''; sort.value = params.get('sort') || ''; if (sort.selectedIndex < 0) sort.value = '';

const text = p => `${p.name} ${p.sub} ${p.format} ${p.flavours.join(' ')}`.toLowerCase();
const passes = (p, skip) => FILTERS.every(([k, , , get]) => k === skip || !state[k].length || get(p).some(v => state[k].includes(v)))
  && q.value.toLowerCase().trim().split(/\s+/).every(w => text(p).includes(w.replace(/s$/, '')));
const best = p => Math.max(...p.variants.filter(v => v.stock || !p.inStock).map(off));
const SORT = { low: (a, b) => a.from - b.from, high: (a, b) => b.from - a.from, rated: (a, b) => (b.rating || 0) - (a.rating || 0) || (b.reviews || 0) - (a.reviews || 0), off: (a, b) => best(b) - best(a) };

form.innerHTML = FILTERS.map(([k, title, o]) => `<fieldset><legend>${title}</legend>${Object.entries(o).map(([v, l]) => `<label class="opt"><input type="checkbox" name="${k}" value="${v}" ${state[k].includes(v) ? 'checked' : ''}>${l}<small data-n="${k}|${v}"></small></label>`).join('')}</fieldset>`).join('') + '<button type="button" class="btn f-done">Show products</button>';

const HEADS = { wet: ['Wet food', 'Gravy and jelly meals with added taurine. From ₹62 a pouch.'], dry: ['Dry food', '30% protein kibble with no corn and no soy. From ₹180.'], combo: ['Wet + dry combos', 'A bit of both in one order.'],
  'Trial pack': ['Trial packs', 'Small packs for finding out what your cat likes.'], 'Box of 12': ['Boxes of 12', 'Twelve pouches of one flavour for ₹686. That’s ₹57 a pouch.'], Combo: ['Wet + dry combos', 'A bit of both in one order.'] };

function draw() {
  const list = PRODUCTS.filter(p => passes(p));
  if (sort.value) list.sort(SORT[sort.value]);
  list.sort((a, b) => b.inStock - a.inStock);
  $('#grid').innerHTML = list.map(card).join('');
  $('#tally').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
  $('.f-done').textContent = `Show ${list.length} product${list.length === 1 ? '' : 's'}`;
  $$('[data-n]').forEach(s => { const [k, v] = s.dataset.n.split('|'), get = FILTERS.find(f => f[0] === k)[3]; s.textContent = PRODUCTS.filter(p => passes(p, k) && get(p).includes(v)).length; });

  const on = FILTERS.flatMap(([k, , o]) => state[k].map(v => [k, v, o[v]]));
  $('#active').innerHTML = on.map(([k, v, l]) => `<button class="chip" data-k="${k}" data-v="${v}" aria-label="Remove filter ${l}">${l}${icon('close')}</button>`).join('') + (on.length > 1 ? '<button class="chip" data-clear style="background:#fff">Clear all</button>' : '');
  $('#f-toggle').textContent = on.length ? `Filters (${on.length})` : 'Filters';

  const life = state.life.length === 1 && state.life[0], f = state.format.length === 1 && HEADS[state.format[0]], k = state.kind.length === 1 && HEADS[state.kind[0]], h = f || k;
  const who = life === 'Kitten' ? 'kittens' : life === 'Adult' ? 'adult cats' : '';
  const title = h ? h[0] + (who ? ` for ${who}` : '') : who ? `Food for ${who}` : 'All cat food';
  $('#title').textContent = $('#crumb').textContent = title; document.title = `${title} | NutriMeow`;
  $('#blurb').textContent = h ? h[1] : life === 'Kitten' ? 'Complete meals for growing kittens, up to 12 months.' : life === 'Adult' ? 'Complete, balanced meals for cats over a year old.' : 'Wet, dry, or a bit of both. Complete nutrition from ₹62.';
  $('#plp-head').className = 'plp-head ' + (life === 'Kitten' ? 'red-bg' : 'yellow-bg');
  $('#head-cat').src = cut(life === 'Kitten' ? 'kitten' : 'cat-sit');

  if (!list.length) $('#grid').innerHTML = `<li class="none" style="grid-column:1/-1"><img src="${cut('cat-face')}" alt=""><h2 style="font-size:34px">No food matches that</h2><button class="btn red" data-clear>Clear filters</button></li>`;
  const u = new URLSearchParams(); FILTERS.forEach(([k]) => state[k].forEach(v => u.append(k, v))); if (q.value) u.set('q', q.value); if (sort.value) u.set('sort', sort.value);
  try { history.replaceState(null, '', location.pathname + (u.size || String(u) ? '?' + u : '') + location.hash); } catch {}
}
const sync = () => { FILTERS.forEach(([k]) => state[k] = $$(`[name=${k}]:checked`, form).map(i => i.value)); draw(); };
form.addEventListener('change', sync); form.addEventListener('submit', e => e.preventDefault());
q.addEventListener('input', draw); sort.addEventListener('change', draw);
document.addEventListener('click', e => {
  const c = e.target.closest('[data-k]');
  if (c) { $(`[name=${c.dataset.k}][value="${c.dataset.v}"]`, form).checked = false; sync(); }
  if (e.target.closest('[data-clear]')) { form.reset(); $$('input', form).forEach(i => i.checked = false); q.value = ''; sync(); }
});
const toggle = v => { form.classList.toggle('show', v); $('#f-toggle').setAttribute('aria-expanded', form.classList.contains('show')); };
$('#f-toggle').onclick = () => toggle(); $('.f-done').onclick = () => { toggle(false); scrollTo({ top: $('.tools-row').offsetTop - 80 }); };
const hash = () => location.hash === '#search' && q.focus(); addEventListener('hashchange', hash);
draw(); hash();
document.addEventListener('click', e => { if (e.target.closest('a[href="shop.html#search"]')) { e.preventDefault(); q.focus(); } });
