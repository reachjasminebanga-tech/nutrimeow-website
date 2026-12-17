/* Shared: header, menu, cart drawer, footer, product card */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rs = n => '₹' + n.toLocaleString('en-IN');
const off = v => Math.round((1 - v.price / v.mrp) * 100);
const pic = n => `assets/products/${n}.webp`;
const cut = n => `assets/cut/${n}.webp`;
const url = (p, v) => `product.html?p=${p.id}${v ? `&v=${v}` : ''}`;
const unitPrice = (p, v) => !v.units ? '' : p.kind === 'wet' ? (v.units > 1 ? `₹${(v.price / v.units).toFixed(0)} a pouch` : '80 g') : `₹${(v.price / v.units * 100).toFixed(0)} per 100 g`;
const FREE_SHIP = 999;

const I = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 5 5"/>',
  bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h12"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  left: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  check: '<path d="m4 12.5 5.5 5.5L20 7"/>',
};
const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const star = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.1 6.4 7 1-5 4.9 1.2 7-6.3-3.4-6.3 3.4 1.2-7-5-4.9 7-1z"/></svg>';

/* ---------- Header + menu ---------- */
const MENU = [
  { label: 'Adult cats', href: 'shop.html?life=Adult', life: 'Adult', cut: 'cat-face', alt: 'Grey and white adult cat' },
  { label: 'Kittens', href: 'shop.html?life=Kitten', life: 'Kitten', cut: 'kitten', alt: 'Fluffy grey tabby kitten' },
];
const LINKS = [['Trial packs', 'shop.html?format=Trial+pack'], ['Shop all', 'shop.html'], ['What’s inside', 'index.html#inside'], ['About', 'index.html#about']];

const panel = m => {
  const items = PRODUCTS.filter(p => p.life === m.life && p.format === 'Single');
  const links = t => items.filter(p => p.kind === t).map(p => `<li><a href="${url(p)}">${p.name}</a></li>`).join('');
  return `
    <div><h3>Wet food</h3><ul>${links('wet')}<li><a class="more" href="shop.html?life=${m.life}&kind=wet">All wet food</a></li></ul></div>
    <div><h3>Dry food</h3><ul>${links('dry')}<li><a class="more" href="shop.html?life=${m.life}&kind=dry">All dry food</a></li></ul></div>
    <div><h3>Stock up or try</h3><ul>
      <li><a href="shop.html?life=${m.life}&format=Trial+pack">Trial packs</a></li>
      <li><a href="shop.html?life=${m.life}&format=Box+of+12">Boxes of 12</a></li>
      ${m.life === 'Adult' ? '<li><a href="shop.html?life=Adult&format=Combo">Wet + dry combos</a></li>' : ''}</ul></div>
    <a class="mega-pic" href="${m.href}"><img src="${cut(m.cut)}" alt="${m.alt}"><span class="label">Shop all ${m.label.toLowerCase()}</span></a>`;
};

$('#header').innerHTML = `
  <p class="announce">Free shipping above ${rs(FREE_SHIP)}</p>
  <div class="bar">
    <button class="icon-btn burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}</button>
    <a class="logo" href="index.html"><img src="assets/brand/logo-red.svg" alt="NutriMeow home" width="122" height="50"></a>
    <nav aria-label="Main"><ul class="nav">
      ${MENU.map((m, i) => `<li class="has-mega"><button aria-expanded="false" aria-controls="mega-${i}">${m.label}${icon('down')}</button><div class="mega" id="mega-${i}"><div class="mega-in">${panel(m)}</div></div></li>`).join('')}
      ${LINKS.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}
    </ul></nav>
    <div class="tools">
      <a class="icon-btn" href="shop.html#search" aria-label="Search products">${icon('search')}</a>
      <button class="icon-btn cart-btn" aria-label="Open cart">${icon('bag')}<span class="count" hidden></span></button>
    </div>
  </div>`;

document.body.insertAdjacentHTML('beforeend', `
  <dialog class="drawer left" id="mobile-menu" aria-label="Menu">
    <div class="drawer-head"><img src="assets/brand/logo-white.svg" alt="NutriMeow" width="112"><button class="icon-btn" data-close aria-label="Close menu">${icon('close')}</button></div>
    <div class="drawer-body">
      ${MENU.map(m => `<details name="m"><summary>${m.label}${icon('down')}</summary><div class="m-panel">${panel(m)}</div></details>`).join('')}
      ${LINKS.map(([l, h]) => `<a class="m-link" href="${h}">${l}</a>`).join('')}
    </div>
  </dialog>
  <dialog class="drawer" id="cart" aria-label="Your cart"></dialog>
  <div class="sr" role="status" id="live"></div>`);

$('#footer').innerHTML = `
  <div class="wrap foot">
    <div><h3>Shop</h3><a href="shop.html?kind=wet">Wet food</a><a href="shop.html?kind=dry">Dry food</a><a href="shop.html?format=Trial+pack">Trial packs</a><a href="shop.html?format=Box+of+12">Boxes of 12</a></div>
    <div><h3>NutriMeow</h3><a href="index.html#about">About us</a><a href="index.html#inside">What’s inside</a><a href="index.html#taurine">Why taurine</a><a href="index.html#reviews">Reviews</a></div>
    <div><h3>Help</h3><a href="https://headsupfortails.com/pages/faqs">FAQs and exchanges</a><a href="https://headsupfortails.com/pages/contact-us">Contact us</a><a href="https://headsupfortails.com">Heads Up For Tails</a></div>
    <p class="legal">Imported and marketed by Barkyard Private Limited, DSISC Shed No-21, Road 20 to 25, Okhla Industrial Area, Phase-2, New Delhi 110020. Made in Thailand.</p>
  </div>
  <img class="foot-logo" src="assets/brand/logo-white.svg" alt="">`;

/* Desktop menu: hover on mouse, click and keyboard everywhere */
const megas = $$('.has-mega');
const openMega = li => megas.forEach(x => { const on = x === li; x.classList.toggle('open', on); $('button', x).setAttribute('aria-expanded', on); });
megas.forEach(li => {
  let t, hovered = 0;
  li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(t); hovered = Date.now(); openMega(li); } });
  li.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') t = setTimeout(() => li.classList.contains('open') && openMega(null), 160); });
  $('button', li).addEventListener('click', () => { if (Date.now() - hovered > 400) openMega(li.classList.contains('open') ? null : li); });
  li.addEventListener('focusout', e => { if (e.relatedTarget && !li.contains(e.relatedTarget)) openMega(null); });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const o = $('.has-mega.open'); openMega(null); o && $('button', o).focus(); } });
document.addEventListener('click', e => { if (!e.target.closest('.has-mega')) openMega(null); });

const menu = $('#mobile-menu'), burger = $('.burger');
burger.onclick = () => { menu.showModal(); burger.setAttribute('aria-expanded', true); };
menu.addEventListener('close', () => burger.setAttribute('aria-expanded', false));
$$('dialog.drawer').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]') || e.target.closest('a')) d.close(); }));

/* ---------- Cart ---------- */
const Cart = {
  key: 'nutrimeow-cart',
  read() {
    let a; try { a = JSON.parse(localStorage.getItem(this.key)); } catch {}
    return (Array.isArray(a) ? a : []).filter(l => PRODUCTS.find(p => p.id === l.id)?.variants[l.v]?.stock && l.q > 0);
  },
  write(a) { try { localStorage.setItem(this.key, JSON.stringify(a)); } catch {} this.lines = a; this.draw(); },
  add(id, v, q = 1) {
    const a = this.lines, l = a.find(x => x.id === id && x.v === v);
    l ? l.q = Math.min(20, l.q + q) : a.push({ id, v, q });
    this.write(a);
    $('#live').textContent = 'Added to cart';
    if (!cartEl.open) cartEl.showModal();
  },
  set(i, q) { const a = this.lines; q < 1 ? a.splice(i, 1) : a[i].q = Math.min(20, q); this.write(a); },
  draw() {
    const L = this.lines.map(l => { const p = PRODUCTS.find(x => x.id === l.id); return { ...l, p, vr: p.variants[l.v] }; });
    const n = L.reduce((s, l) => s + l.q, 0), sub = L.reduce((s, l) => s + l.q * l.vr.price, 0), mrp = L.reduce((s, l) => s + l.q * l.vr.mrp, 0);
    const c = $('.count'); c.hidden = !n; c.textContent = n;
    $('.cart-btn').setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
    const left = FREE_SHIP - sub;
    cartEl.innerHTML = `
      <div class="drawer-head"><h2>Your cart</h2><button class="icon-btn" data-close aria-label="Close cart">${icon('close')}</button></div>
      ${L.length ? `
      <div class="ship"><p>${left > 0 ? `${rs(left)} more for free shipping` : 'Free shipping unlocked'}</p><div class="meter"><i style="width:${Math.min(100, sub / FREE_SHIP * 100)}%"></i></div></div>
      <ul class="drawer-body lines">${L.map((l, i) => `
        <li><a class="thumb" href="${url(l.p, l.v)}"><img src="${cut(l.p.cut)}" alt=""></a>
          <div><a class="line-name" href="${url(l.p, l.v)}">${l.p.name}</a><p>${l.p.recipe ? `${l.p.life}, ` : ''}${l.vr.label}</p>
            <div class="line-foot"><div class="qty"><button data-q="${i},${l.q - 1}" aria-label="${l.q === 1 ? 'Remove' : 'One less'} ${l.p.name}">−</button><span>${l.q}</span><button data-q="${i},${l.q + 1}" aria-label="One more ${l.p.name}">+</button></div><b>${rs(l.q * l.vr.price)}</b></div></div></li>`).join('')}</ul>
      <div class="drawer-foot"><p class="total"><span>Subtotal</span><b>${rs(sub)}</b></p><p class="save">You save ${rs(mrp - sub)} on MRP. Taxes included.</p>
        <button class="btn red wide" id="checkout">Checkout</button><p class="note" id="checkout-note" role="status"></p></div>`
      : `<div class="empty"><img src="${cut('cat-lick')}" alt="Ginger cat licking its lips"><h3>Nothing in the bowl yet</h3><a class="btn red" href="shop.html">Shop all food</a></div>`}`;
  },
};
const cartEl = $('#cart');
Cart.lines = Cart.read(); Cart.draw();
$('.cart-btn').onclick = () => cartEl.showModal();
cartEl.addEventListener('click', e => {
  const b = e.target.closest('[data-q]');
  if (b) { const q = b.dataset.q; const [i, n] = q.split(',').map(Number); Cart.set(i, n); ($(`[data-q^="${i},"]`, cartEl) || $('[data-close]', cartEl)).focus(); }
  if (e.target.id === 'checkout') $('#checkout-note').textContent = 'Checkout isn’t connected yet. Link your payment provider here.';
});
addEventListener('storage', e => { if (e.key === Cart.key) { Cart.lines = Cart.read(); Cart.draw(); } });

/* ---------- Product card ---------- */
const firstIn = p => Math.max(0, p.variants.findIndex(v => v.stock));
const rating = p => p.reviews ? `<span class="rate" aria-label="Rated ${p.rating} out of 5 from ${p.reviews} reviews">${star}${p.rating}<small>(${p.reviews})</small></span>` : '';
function card(p) {
  const i = firstIn(p), v = p.variants[i];
  return `<li class="card ${p.life.toLowerCase()} ${p.inStock ? '' : 'sold'}" data-id="${p.id}">
    <a class="card-pic" href="${url(p)}" tabindex="-1" aria-hidden="true"><img src="${cut(p.cut)}" alt="" loading="lazy">${!p.inStock ? '<span class="tag">Sold out</span>' : p.badge ? `<span class="tag">${p.badge}</span>` : ''}</a>
    <div class="card-info"><h3><a href="${url(p)}">${p.name}</a></h3><p class="sub"><span>${p.sub}</span>${rating(p)}</p></div>
    <div class="card-buy">
      ${p.variants.length > 1 ? `<label class="sr" for="s-${p.id}">Pack size for ${p.name}</label><select id="s-${p.id}">${p.variants.map((x, n) => `<option value="${n}" ${n === i ? 'selected' : ''} ${x.stock ? '' : 'disabled'}>${x.label}${x.stock ? '' : ' (sold out)'}</option>`).join('')}</select>` : `<p class="size">${v.label}</p>`}
      <p class="price" data-price>${priceHTML(v)}</p>
      <button class="btn add" ${p.inStock ? '' : 'disabled'} aria-label="${p.inStock ? 'Add' : 'Sold out:'} ${p.name}${p.inStock ? ' to cart' : ''}">${p.inStock ? 'Add to cart' : 'Sold out'}</button>
    </div></li>`;
}
const priceHTML = v => `<b>${rs(v.price)}</b> <s><span class="sr">MRP </span>${rs(v.mrp)}</s> <em>${off(v)}% off</em>`;
document.addEventListener('change', e => {
  const c = e.target.closest('.card'); if (!c || e.target.tagName !== 'SELECT') return;
  $('[data-price]', c).innerHTML = priceHTML(PRODUCTS.find(p => p.id === c.dataset.id).variants[e.target.value]);
});
document.addEventListener('click', e => {
  const b = e.target.closest('.card .add'); if (!b) return;
  const c = b.closest('.card'), p = PRODUCTS.find(x => x.id === c.dataset.id), s = $('select', c);
  Cart.add(p.id, s ? +s.value : firstIn(p));
});

/* Horizontal rails with arrow buttons: <div data-rail="id"> */
function rail(w, r) {
  w.innerHTML = `<button class="arrow" aria-label="Previous">${icon('left')}</button><button class="arrow" aria-label="Next">${icon('right')}</button>`;
  const [a, b] = $$('button', w), go = d => r.scrollBy({ left: d * r.clientWidth * .8, behavior: 'smooth' });
  a.onclick = () => go(-1); b.onclick = () => go(1);
  r.upd = () => { a.disabled = r.scrollLeft < 4; b.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 4; w.hidden = r.scrollWidth <= r.clientWidth + 4; };
  r.addEventListener('scroll', r.upd, { passive: true }); new ResizeObserver(r.upd).observe(r); r.upd();
}
$$('[data-rail]').forEach(w => rail(w, document.getElementById(w.dataset.rail)));

const quote = r => `<blockquote class="quote"><div><div class="stars" role="img" aria-label="5 stars">${star.repeat(5)}</div><p>${r.text}</p></div><footer><b>${r.name}</b>${r.place}</footer></blockquote>`;
