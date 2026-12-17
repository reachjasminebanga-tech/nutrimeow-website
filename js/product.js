const qs = new URLSearchParams(location.search);
const P = PRODUCTS.find(p => p.id === qs.get('p')) || PRODUCTS[0];
const parts = (P.includes || [P.recipe]).map(k => RECIPES[k]);
const R = parts[0];
let vi = P.variants[+qs.get('v')]?.stock ? +qs.get('v') : firstIn(P), qty = 1;
const wet = parts.some(r => r.kind === 'wet'), dry = parts.some(r => r.kind === 'dry'), kitten = P.life === 'Kitten', pet = kitten ? 'kitten' : 'cat';
document.title = `${P.name} for ${kitten ? 'kittens' : 'adult cats'} | NutriMeow`;
$('meta[name=description]').content = P.intro;

/* Switchers: same pack type, other flavours / other age */
const peers = P.recipe ? PRODUCTS.filter(p => p.recipe && p.format === P.format && p.kind === P.kind) : PRODUCTS.filter(p => p.format === P.format && p.variants[0].label === P.variants[0].label);
const ageTo = life => peers.find(p => p.life === life && (p.name === P.name || P.kind === 'dry' || !P.recipe));
const ages = ['Adult', 'Kitten'].map(l => [l, l === P.life ? P : ageTo(l)]).filter(x => x[1]);
const flavours = P.recipe ? peers.filter(p => p.life === P.life) : [];
const chip = (p, label) => `<a class="chip" href="${url(p)}" ${p === P ? 'aria-current="true"' : ''}>${label}</a>`;

const uniq = a => [...new Set(a)];
const keys = uniq(parts.flatMap(r => r.key)).sort((a, b) => (a === 'taurine') - (b === 'taurine'));
const table = (cap, head, rows) => `<div class="tbl"><table><caption>${cap}</caption>${head ? `<thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const both = wet && dry;
const feed = [wet && ['wet' + P.life, 'Wet food'], dry && ['dry' + P.life, 'Dry food']].filter(Boolean);

const FAQ = [
  [`What makes NutriMeow a healthy choice for my ${pet}?`, wet ? `Every recipe is a complete, balanced meal${dry ? '' : ' and AAFCO-compliant'}. Expect real chicken and fish, essential vitamins and minerals, and added taurine.` : 'It’s a complete, balanced meal with quality protein from chicken and fish, essential vitamins and minerals, and added taurine. There’s no corn, soy or artificial preservatives.'],
  ['How should I store it?', [wet && 'Wet food: keep pouches in a cool, dry place. Once opened, move the food to an airtight container, refrigerate, and use within 24 hours.', dry && 'Dry food: keep it in a cool, dry place away from direct sunlight, re-sealed in its original pack.'].filter(Boolean).join(' ')],
  wet && ['What textures are there?', 'Gravy and jelly. Both are hydrating and made with picky eaters in mind.'],
  dry && (kitten ? ['Is it suitable for kittens of all breeds?', 'Yes. The recipe is made to be gentle on digestion, including for breeds with sensitive tummies. Check with your vet before starting a new food.'] : ['Can I give this to my kitten?', 'Kittens need different nutrition, so there’s a separate recipe for them: Fish & Chicken Dry Food.']),
  ['Can I return it?', 'Food can’t be returned or exchanged.'],
].filter(Boolean);

const mine = REVIEWS.filter(r => r.on && (P.includes || [P.recipe]).includes(r.on));
const said = [...mine, ...REVIEWS.filter(r => !r.on)].slice(0, 2);
const more = [...PRODUCTS.filter(p => p !== P && p.life === P.life && p.inStock && p.format !== P.format), ...PRODUCTS.filter(p => p !== P && p.life === P.life && p.inStock && p.format === P.format)].slice(0, 8);

$('#pdp').innerHTML = `
<section class="claim red-bg"><div class="wrap"><p class="show">${P.claim}</p><p>${P.intro}</p></div></section>
<div class="pdp">
  <div class="left">
    <section class="stage" aria-label="Product photos">
      <div class="shots" id="shots" tabindex="0"><div class="shot main"><img id="main-img" src="" alt=""><span class="sticker" id="sticker"></span></div>${P.shots.map((s, i) => `<div class="shot photo"><img src="${pic(s)}" alt="${P.name}, photo ${i + 2}" loading="lazy"></div>`).join('')}</div>
      <div class="thumbs" id="thumbs"><button aria-label="Photo 1"><img src="${cut(P.cut)}" alt=""></button>${P.shots.map((s, i) => `<button aria-label="Photo ${i + 2}"><img src="${pic(s)}" alt="" loading="lazy"></button>`).join('')}</div>
    </section>

    <section class="block red-bg" id="ingredients"><h2>What’s in it, and why</h2>
      <ul class="keys">${keys.map(k => `<li><b>${WHY[k][0]}</b>${WHY[k][1]}</li>`).join('')}</ul>
      <details class="full"><summary>Read the full ingredients list${icon('down')}</summary>${parts.map(r => `<p>${parts.length > 1 ? `<b>${r.name}:</b> ` : ''}${r.ingredients}</p>`).join('')}</details>
    </section>

    <section class="block cream-bg" id="feeding"><h2>How much to feed</h2>
      <div class="two ${kitten && dry ? 'stacked' : ''}"><div>${feed.map(([k, l]) => table(both ? l : (kitten ? 'By age' + (dry ? ' and weight, grams a day' : '') : 'By weight'), FEEDING[k].head, FEEDING[k].rows)).join('<br>')}${both ? '<p class="hint">These are amounts for feeding wet or dry on its own. Serve less of each when you combine them.</p>' : `<p class="hint">Adjust for your ${pet}’s activity level, and keep fresh water out.</p>`}</div>
      <div>${[wet && 'wet', dry && 'dry' + P.life].filter(Boolean).map(k => table(`Nutrition per 100 g${both ? (k === 'wet' ? ', wet' : ', dry') : ''}`, null, NUTRITION[k])).join('<br>')}</div></div>
    </section>

    <section class="block yellow-bg"><h2>Switch over seven days</h2>
      <ol class="week" style="list-style:none;margin:0;padding:0">${[['Days 1–2', 25], ['Days 3–4', 50], ['Days 5–6', 75], ['Day 7', 100]].map(([d, n]) => `<li>${d}<div class="mix">${n < 100 ? `<span class="old" style="width:${100 - n}%">${100 - n}%${n < 75 ? ' old food' : ''}</span>` : ''}<span class="new" style="width:${n}%">${n}%${n > 25 ? ' NutriMeow' : ''}</span></div></li>`).join('')}</ol>
      <p class="hint">A slow change is easier on the tummy.</p>
    </section>

    <section class="block cream-bg faq" id="faq"><h2>Questions, answered</h2>${FAQ.map(([a, b]) => `<details><summary>${a}${icon('down')}</summary><p>${b}</p></details>`).join('')}
      <p class="meta">Made in Thailand. Imported and marketed by Barkyard Private Limited, New Delhi. Check the pack for batch details, manufacturing date and expiry.</p></section>

    <section class="block black-bg"><h2>What cat parents say</h2><div class="said" style="color:#000">${said.map(quote).join('')}</div></section>
  </div>

  <aside class="buy"><div class="buy-in">
    <p class="crumb"><a href="index.html">Home</a> / <a href="shop.html?life=${P.life}">${kitten ? 'Kittens' : 'Adult cats'}</a></p>
    <h1>${P.name}</h1>
    <p class="sub">${P.sub}${rating(P)}</p>
    <ul class="ticks">${P.benefits.map(b => `<li>${icon('check')}${b}</li>`).join('')}</ul>
    ${ages.length > 1 ? `<div class="field"><p>Made for</p><div class="chips">${ages.map(([l, p]) => chip(p, l === 'Adult' ? 'Adult cats' : 'Kittens')).join('')}</div></div>` : ''}
    ${flavours.length > 1 ? `<div class="field"><p>Flavour</p><div class="chips">${flavours.map(p => chip(p, RECIPES[p.recipe].name)).join('')}</div></div>` : ''}
    <div class="field"><p id="pl">Pack size</p><div class="packs" role="group" aria-labelledby="pl">${P.variants.map((v, i) => `<button class="pack" data-v="${i}" ${v.stock ? '' : 'disabled'}><b>${v.label}</b>${v.stock ? `${unitPrice(P, v) || rs(v.price)}<br><em>${v.note || off(v) + '% off'}</em>` : 'Sold out'}</button>`).join('')}</div></div>
    <div class="total-row"><p class="price" id="price"></p><div class="qty"><button id="less" aria-label="One less">−</button><span id="qty" aria-live="polite">1</span><button id="plus" aria-label="One more">+</button></div></div>
    <div class="cta"><button class="btn red wide" id="atc" ${P.inStock ? '' : 'disabled'}>${P.inStock ? 'Add to cart' : 'Sold out'}</button>${P.inStock ? '' : `<a class="btn wide" href="shop.html?life=${P.life}&stock=in">See what’s in stock</a>`}</div>
    <div class="promise"><p>Free shipping above ${rs(FREE_SHIP)}</p><p>No artificial preservatives, colours or flavours</p></div>
  </div></aside>
</div>
<section class="also band"><div class="wrap"><div class="sec-head"><h2>More for your ${pet}</h2><div class="arrows" id="more-nav"></div></div><ul class="rail" id="more">${more.map(card).join('')}</ul></div></section>
<div class="stick" id="stick"><p><b id="s-price"></b><span id="s-label"></span></p><button class="btn red" id="s-atc" ${P.inStock ? '' : 'disabled'}>${P.inStock ? 'Add to cart' : 'Sold out'}</button></div>`;

const shots = $('#shots'), thumbs = $$('#thumbs button');
function draw() {
  const v = P.variants[vi], alt = `${P.name}, ${v.label}`;
  $('#main-img').src = cut(v.cut || P.cut); $('#main-img').alt = alt;
  $('#sticker').textContent = v.sticker || ''; $('#sticker').hidden = !v.sticker;
  $('#price').innerHTML = `${priceHTML({ price: v.price * qty, mrp: v.mrp * qty })}<small>Inclusive of all taxes</small>`;
  $('#qty').textContent = qty; $('#less').disabled = qty < 2;
  $('#s-price').textContent = rs(v.price * qty); $('#s-label').textContent = v.label;
  $$('.pack').forEach((b, i) => b.setAttribute('aria-pressed', i === vi));
}
draw();
$('.packs').onclick = e => { const b = e.target.closest('.pack'); if (!b) return; vi = +b.dataset.v; draw(); shots.scrollTo({ left: 0 }); try { history.replaceState(null, '', url(P, vi)); } catch {} };
$('#less').onclick = () => { qty = Math.max(1, qty - 1); draw(); }; $('#plus').onclick = () => { qty = Math.min(20, qty + 1); draw(); };
$('#atc').onclick = $('#s-atc').onclick = () => Cart.add(P.id, vi, qty);
thumbs.forEach((b, i) => b.onclick = () => shots.scrollTo({ left: i * shots.clientWidth, behavior: 'smooth' }));
const spot = () => { const n = Math.round(shots.scrollLeft / shots.clientWidth); thumbs.forEach((b, i) => b.setAttribute('aria-current', i === n)); };
shots.addEventListener('scroll', spot, { passive: true }); spot();
const stick = () => $('#stick').classList.toggle('on', $('#atc').getBoundingClientRect().bottom < 60);
addEventListener('scroll', stick, { passive: true }); stick();
rail($('#more-nav'), $('#more'));

/* Keep "Add to cart" on screen when the buy box is taller than the window */
const buy = $('.buy'), fit = () => buy.style.setProperty('--top', Math.min(72, innerHeight - 20 - ($('#atc').getBoundingClientRect().bottom - buy.getBoundingClientRect().top)) + 'px');
new ResizeObserver(fit).observe($('.buy-in')); addEventListener('resize', fit);
