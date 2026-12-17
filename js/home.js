/* Hero slides */
const slides = $('#slides'), hero = $('.hero'), nav = $('#hero-nav');
nav.innerHTML = [...slides.children].map((s, i) => `<button aria-label="Slide ${i + 1}: ${$('h1,h2', s).textContent}"><i></i></button>`).join('');
$$('button', nav).forEach((b, i) => b.onclick = () => slides.scrollTo({ left: i * slides.clientWidth }));
slides.style.scrollBehavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const mark = () => {
  const n = Math.round(slides.scrollLeft / slides.clientWidth);
  $$('button', nav).forEach((b, i) => b.setAttribute('aria-current', i === n));
  hero.classList.toggle('on-yellow', slides.children[n]?.dataset.tone === 'yellow');
};
slides.addEventListener('scroll', mark, { passive: true }); mark();

/* Coupon carousel */
const cTrack = $('#coupon-track'), cNav = $('#coupon-nav');
if (cTrack && cNav) {
  const cCount = cTrack.children.length;
  cNav.innerHTML = Array.from({length: cCount}, (_, i) => `<button aria-label="Offer ${i + 1}"><i></i></button>`).join('');
  const cDots = $$('button', cNav);
  const cGo = i => cTrack.scrollTo({ left: i * cTrack.clientWidth });
  cDots.forEach((b, i) => b.onclick = () => { cGo(i); clearInterval(cTimer); });
  const markC = () => {
    const n = Math.round(cTrack.scrollLeft / cTrack.clientWidth);
    cDots.forEach((b, i) => b.setAttribute('aria-current', i === n));
  };
  cTrack.addEventListener('scroll', markC, { passive: true }); markC();
  let cCur = 0;
  const cTimer = setInterval(() => { cCur = (cCur + 1) % cCount; cGo(cCur); }, 4000);
  cTrack.addEventListener('pointerdown', () => clearInterval(cTimer), { once: true });
}

/* Ingredient comparison */
$('#bowl-range').addEventListener('input', e => $('#bowl').style.setProperty('--x', e.target.value + '%'));

/* Product range */
const TABS = {
  'All recipes': p => p.format === 'Single',
  'Wet food': p => p.kind === 'wet' && p.format === 'Single',
  'Dry food': p => p.kind === 'dry',
  Kittens: p => p.life === 'Kitten',
  'Trial packs': p => p.badge === 'Trial pack',
  'Boxes of 12': p => p.format === 'Box of 12',
};
const tabs = $('#tabs'), range = $('#range');
const show = t => {
  range.innerHTML = PRODUCTS.filter(TABS[t]).sort((a, b) => b.inStock - a.inStock).map(card).join('');
  range.scrollLeft = 0; range.upd();
  $$('button', tabs).forEach(b => b.setAttribute('aria-pressed', b.textContent === t));
};
tabs.innerHTML = Object.keys(TABS).map(t => `<button class="chip">${t}</button>`).join('');
tabs.onclick = e => e.target.matches('button') && show(e.target.textContent);
show('All recipes');

/* Reviews */
$('#quotes').innerHTML = REVIEWS.map(quote).join(''); $('#quotes').upd();
