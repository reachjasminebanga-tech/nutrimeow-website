/* NutriMeow catalogue.
   Prices, MRPs, stock, ratings and images were taken from
   headsupfortails.com/collections/nutrimeow on 16 Dec 2026.
   Ingredients, nutrition and feeding figures come from the packs. */

const VIT = 'essential vitamins (A, B-complex, C, E, K3, folic acid), potassium iodide, minerals';
const GUMS = 'natural thickeners (carrageenan, guar gum, locust bean gum, cassia gum, xanthan gum)';

const NUTRITION = {
  wet: [['Moisture (max)', '82%'], ['Crude protein (min)', '7%'], ['Crude fat (min)', '1.8%'], ['Crude fibre (max)', '0.5%'], ['Ash (max)', '2.5%'], ['Metabolisable energy', '61.5 kcal']],
  dryAdult: [['Crude protein (min)', '30%'], ['Crude fat (min)', '12%'], ['Crude fibre (max)', '5%'], ['Moisture (max)', '10%'], ['Crude ash (max)', '8%'], ['Metabolisable energy', '362 kcal']],
  dryKitten: [['Crude protein (min)', '30%'], ['Crude fat (min)', '14%'], ['Crude fibre (max)', '4%'], ['Moisture (max)', '10%'], ['Crude ash (max)', '8%'], ['Metabolisable energy', '375 kcal']],
};

const FEEDING = {
  wetAdult: { head: ['Cat’s weight', 'Pouches a day'], rows: [['1–3 kg', '1.5–3'], ['3–5 kg', '3–4'], ['5–7 kg', '4–5']] },
  wetKitten: { head: ['Kitten’s age', 'Pouches a day'], rows: [['Up to 4 months', '1.5'], ['4–9 months', '2'], ['9–12 months', '2.5']] },
  dryAdult: { head: ['Cat’s weight', 'Food a day'], rows: [['2–3 kg', '40–52 g'], ['3–4 kg', '52–63 g'], ['4–5 kg', '63–73 g'], ['5–6 kg', '73–83 g'], ['6–7 kg', '83–92 g'], ['7–8 kg', '92–100 g']] },
  dryKitten: { head: ['Weight', '1–4 mo', '4–5 mo', '6–8 mo', '9–12 mo'], rows: [['0.5–1 kg', '42–68', '34–53', '29–47', '25–40'], ['1–1.5 kg', '73–88', '59–70', '52–61', '40–53'], ['1.5–2 kg', '96–106', '77–85', '67–74', '53–64'], ['2–3 kg', '116–139', '93–111', '82–97', '64–84'], ['3–4 kg', '153–169', '122–135', '107–118', '84–101'], ['4–5 kg', '185–196', '148–157', '130–137', '101–118']] },
};

const WHY = {
  chicken: ['Chicken', 'Animal protein that supports strong muscles.'],
  tuna: ['Tuna', 'Protein and good fatty acids in every bite.'],
  salmon: ['Salmon', 'Rich in omegas for vision, skin and coat.'],
  taurine: ['Added taurine', 'For heart and eye health. Cats can’t make enough of it themselves.'],
  sunflower: ['Sunflower seed oil', 'A source of good fatty acids.'],
  cranberry: ['Cranberry extract', 'Supports urinary health.'],
  psyllium: ['Psyllium husk', 'Helps prevent hairballs and diarrhoea.'],
  egg: ['Whole egg powder', 'More protein, with essential amino acids.'],
  omegaTuna: ['Tuna oil', 'Omega 3 and 6 for skin and coat.'],
  fishOil: ['Fish oil', 'Omega 3 and 6 for skin, coat and brain development.'],
  dha: ['DHA powder', 'Supports brain development while they grow.'],
  cellulose: ['Cellulose', 'Helps prevent hairballs and diarrhoea.'],
};

const RECIPES = {
  'chicken-adult': {
    name: 'Chicken in Gravy', flavour: 'Chicken', life: 'Adult', kind: 'wet', pre: 'ca',
    claim: 'High in animal protein. Light on the tummy.',
    intro: 'Real chicken in a smooth gravy, with the vitamins, minerals and amino acids an adult cat needs every day.',
    benefits: ['Supports muscle strength', 'Improves skin and coat health', 'Light, hydrating and easy to digest', 'Gravy texture even fussy eaters go for'],
    key: ['chicken', 'tuna', 'salmon', 'taurine', 'sunflower'],
    ingredients: `Water, chicken, refined wheat flour, glycine, tuna, salmon, chicken soluble, chicken liver hydrolysate, sunflower seed oil, taurine, calcium carbonate, potassium chloride, zinc sulfate, ${VIT}.`,
  },
  'chicken-kitten': {
    name: 'Chicken in Gravy', flavour: 'Chicken', life: 'Kitten', kind: 'wet', pre: 'ck',
    claim: 'Big protein for small paws.',
    intro: 'Real chicken in gravy, made to support growth and development in kittens up to 12 months.',
    benefits: ['Supports overall growth and development', 'Builds strong muscles', 'Light, hydrating and easy to digest', 'Gravy texture even fussy kittens go for'],
    key: ['chicken', 'tuna', 'salmon', 'taurine', 'sunflower'],
    ingredients: `Water, chicken, refined wheat flour, glycine, tuna, salmon, chicken soluble, chicken liver hydrolysate, sunflower seed oil, salmon oil, taurine, calcium carbonate, potassium chloride, zinc sulfate, ${VIT}.`,
  },
  'tuna-adult': {
    name: 'Tuna in Jelly', flavour: 'Tuna', life: 'Adult', kind: 'wet', pre: 'ta',
    claim: 'Real tuna, good for the heart.',
    intro: 'Real tuna in a tempting jelly. A rich source of protein and good fatty acids for adult cats.',
    benefits: ['Supports heart health', 'Improves skin and coat health', 'Light and easy to digest', 'Jelly texture, ideal for picky eaters'],
    key: ['tuna', 'chicken', 'salmon', 'taurine', 'sunflower'],
    ingredients: `Water, chicken, tuna, refined wheat flour, salmon, glycine, chicken liver hydrolysate, sunflower seed oil, taurine, calcium carbonate, potassium chloride, ${GUMS}, zinc sulfate, ${VIT}.`,
  },
  'tuna-kitten': {
    name: 'Tuna in Jelly', flavour: 'Tuna', life: 'Kitten', kind: 'wet', pre: 'tk',
    claim: 'First meals worth finishing.',
    intro: 'Real tuna in a soft, tempting jelly. Light enough for small tummies, complete enough for every day.',
    benefits: ['Boosts immunity', 'Improves skin and coat health', 'Light and easy to digest', 'Jelly texture, ideal for picky eaters'],
    key: ['tuna', 'chicken', 'salmon', 'taurine', 'sunflower'],
    ingredients: `Water, chicken, tuna, refined wheat flour, salmon, glycine, chicken liver hydrolysate, sunflower seed oil, salmon oil, taurine, calcium carbonate, potassium chloride, ${GUMS}, zinc sulfate, ${VIT}.`,
  },
  'salmon-adult': {
    name: 'Salmon in Gravy', flavour: 'Salmon', life: 'Adult', kind: 'wet', pre: 'sa',
    claim: 'Omega-rich, and easy on older joints.',
    intro: 'Real salmon in gravy, rich in omega fatty acids. A good everyday choice for adults, and for seniors especially.',
    benefits: ['Helps reduce joint pain and inflammation', 'Improves vision, skin and coat health', 'Light, hydrating and easy to digest', 'A great choice for senior cats'],
    key: ['salmon', 'chicken', 'tuna', 'taurine', 'sunflower'],
    ingredients: `Water, chicken, salmon, refined wheat flour (binder), tuna, glycine, chicken liver hydrolysate, sunflower seed oil, salmon oil, taurine, calcium carbonate, potassium chloride, zinc sulfate, ${VIT}.`,
  },
  'ocean-adult': {
    name: 'Ocean Fish in Gravy', flavour: 'Ocean fish', life: 'Adult', kind: 'wet', pre: 'of',
    claim: 'Two kinds of fish in one pouch.',
    intro: 'Tuna and salmon together in gravy, full of omega fatty acids, protein, vitamins and minerals.',
    benefits: ['Boosts immunity', 'Supports vision and brain development', 'Light, hydrating and easy to digest', 'Gravy texture even fussy eaters go for'],
    key: ['tuna', 'salmon', 'chicken', 'taurine', 'sunflower'],
    ingredients: `Water, surimi, chicken, refined wheat flour, glycine, tuna, salmon, fish extract, chicken liver hydrolysate, sunflower seed oil, taurine, calcium carbonate, potassium chloride, zinc sulfate, ${VIT}.`,
  },
  'dry-adult': {
    name: 'Chicken & Tuna Dry Food', flavour: 'Chicken & tuna', life: 'Adult', kind: 'dry', pre: 'da',
    claim: '30% protein. No corn, no soy.',
    intro: 'A high-protein kibble made with chicken and tuna, plus cranberry extract for urinary health and psyllium husk for hairballs.',
    benefits: ['Supports urinary health', 'Helps prevent hairballs and diarrhoea', 'Maintains skin and coat health', 'Boosts immunity and energy'],
    key: ['chicken', 'tuna', 'omegaTuna', 'cranberry', 'psyllium', 'egg', 'taurine'],
    ingredients: 'Chicken meal, tuna meal, rice, cassava, chicken meat, chicken protein hydrolysate, chicken oil, tuna oil, whole egg powder, essential vitamins and minerals, potassium chloride, yeast cell wall, taurine, psyllium husk, rosemary extract, cranberry extract, turmeric extract, ginger powder, alfalfa powder, marigold extract, yucca schidigera extract.',
  },
  'dry-kitten': {
    name: 'Fish & Chicken Dry Food', flavour: 'Fish & chicken', life: 'Kitten', kind: 'dry', pre: 'dk',
    claim: 'Fuel for zooming, climbing and growing.',
    intro: 'A high-protein kibble made with chicken, fish and fish oil, for kittens aged 1 to 12 months.',
    benefits: ['Supports energy and muscle growth', 'Boosts immunity and brain development', 'Helps prevent hairballs and diarrhoea', 'Builds healthy skin and coat'],
    key: ['chicken', 'fishOil', 'dha', 'cellulose', 'egg', 'taurine'],
    ingredients: 'Fish meal, chicken meal, rice, barley, cassava, chicken protein hydrolysate, chicken oil, tuna oil, whole egg powder, salmon oil, potassium chloride, salt, essential vitamins and minerals, yeast cell wall, taurine, apple powder, DHA powder, cellulose, inulin, fructooligosaccharides, yucca schidigera extract.',
  },
};
/* units: pouches for wet, grams for dry. sticker: size shown on the product photo. cut: photo override. */
const pouches = (pre, soldOut = []) => [
  [1, 62, 65], [6, 359, 390], [12, 686, 780], [24, 1326, 1560], [48, 2590, 3120], [96, 4992, 6240],
].map(([n, price, mrp]) => ({ label: n === 1 ? '1 pouch' : `${n} pouches`, price, mrp, stock: !soldOut.includes(n), sticker: n > 1 ? `Pack of ${n}` : '', units: n }));
const one = (label, price, mrp, stock, units) => [{ label, price, mrp, stock, units }];
const wetShots = (p, skip = []) => [2, 3, 4, 5, 6, 7, 8].filter(n => !skip.includes(n)).map(n => p + n);

const PRODUCTS = [
  { id: 'chicken-in-gravy-adult', recipe: 'chicken-adult', format: 'Single', cut: 'ca', variants: pouches('ca'), shots: wetShots('ca', [5]), rating: 4.94, reviews: 18, badge: 'Bestseller' },
  { id: 'tuna-in-jelly-kitten', recipe: 'tuna-kitten', format: 'Single', cut: 'tk', variants: [...pouches('tk'), { label: '12 pouches + 2 kg dry', price: 1558, mrp: 1770, stock: true, cut: 'tk-combo' }], shots: wetShots('tk'), rating: 4.71, reviews: 14, badge: 'Bestseller' },
  { id: 'chicken-tuna-dry-adult', recipe: 'dry-adult', format: 'Single', cut: 'da', variants: [
    { label: '400 g', price: 180, mrp: 190, stock: true, cut: 'da400', sticker: '400 g', units: 400 },
    { label: '1 kg', price: 432, mrp: 480, stock: true, sticker: '1 kg', units: 1000 },
    { label: '3 kg', price: 1156, mrp: 1360, stock: true, sticker: '3 kg', units: 3000 },
    { label: '6 kg', price: 1944, mrp: 2430, stock: true, sticker: '6 kg', units: 6000, note: 'Best value' },
    { label: '1 kg + 12 pouches', price: 1134, mrp: 1260, stock: true, cut: 'da-combo' }], shots: ['da2', 'da3', 'da4', 'da5', 'da6'], rating: 4.62, reviews: 13 },
  { id: 'salmon-in-gravy-adult', recipe: 'salmon-adult', format: 'Single', cut: 'sa', variants: pouches('sa'), shots: wetShots('sa'), rating: 4.93, reviews: 14 },
  { id: 'ocean-fish-in-gravy-adult', recipe: 'ocean-adult', format: 'Single', cut: 'of', variants: pouches('of'), shots: [...wetShots('of', [5]), 'of9'], rating: 4.88, reviews: 8 },
  { id: 'fish-chicken-dry-kitten', recipe: 'dry-kitten', format: 'Single', cut: 'dk', variants: [
    { label: '400 g', price: 189, mrp: 199, stock: true, cut: 'dk400', sticker: '400 g', units: 400 },
    { label: '1 kg', price: 446, mrp: 495, stock: true, sticker: '1 kg', units: 1000 },
    { label: '3 kg', price: 1199, mrp: 1410, stock: true, sticker: '3 kg', units: 3000 },
    { label: '2 × 3 kg', price: 2256, mrp: 2820, stock: true, sticker: '2 × 3 kg', units: 6000 },
    { label: '6 kg', price: 1980, mrp: 2475, stock: false, sticker: '6 kg', units: 6000, note: 'Best value' },
    { label: '1 kg + 12 pouches', price: 1148, mrp: 1275, stock: true, cut: 'dk-combo' }], shots: ['dk2', 'dk3', 'dk4', 'dk5', 'dk6'], rating: 4.75, reviews: 4 },
  { id: 'chicken-in-gravy-kitten', recipe: 'chicken-kitten', format: 'Single', cut: 'ck', variants: pouches('ck'), shots: wetShots('ck'), rating: 4.57, reviews: 7 },
  { id: 'tuna-in-jelly-adult', recipe: 'tuna-adult', format: 'Single', cut: 'ta', variants: [...pouches('ta', [6, 12, 24, 48, 96]), { label: '12 pouches + 2 kg dry', price: 1531, mrp: 1740, stock: false, cut: 'ta-combo' }], shots: [...wetShots('ta'), 'ta9'], rating: 4.67, reviews: 9, badge: 'Bestseller' },

  { id: 'kitten-trial-pack-4', name: 'Kitten Trial Pack of 4', includes: ['chicken-kitten', 'tuna-kitten'], format: 'Trial pack', cut: 'kt2', claim: 'Two flavours. Four pouches. One happy kitten.', intro: 'Two pouches of Chicken in Gravy and two of Tuna in Jelly, so you can find the favourite before you stock up.', variants: one('4 × 80 g', 199, 260, true, 4), shots: ['tk2', 'tk4', 'tk5', 'tk7', 'tk8'], rating: 5, reviews: 6, badge: 'Trial pack' },
  { id: 'kitten-trial-pack-2', name: 'Kitten Trial Pack of 2', includes: ['chicken-kitten', 'tuna-kitten'], format: 'Trial pack', cut: 'kt2', claim: 'Gravy or jelly? Let them pick.', intro: 'One pouch of Chicken in Gravy and one of Tuna in Jelly. The simplest way to find out what your kitten likes.', variants: one('2 × 80 g', 109, 130, true, 2), shots: ['tk2', 'tk4', 'tk5', 'tk7', 'tk8'], rating: 5, reviews: 2, badge: 'Trial pack' },
  { id: 'dry-wet-trial-adult', name: 'Dry + Wet Trial Combo', includes: ['dry-adult', 'chicken-adult'], format: 'Combo', cut: 'cb1', claim: 'Crunch now, gravy later.', intro: 'A 400 g pack of Chicken & Tuna Dry Food with one pouch of Chicken in Gravy.', variants: one('400 g + 1 pouch', 199, 255, true), shots: ['da4', 'ca3', 'da2', 'ca4'], badge: 'Trial pack' },
  { id: 'everyday-wellness-combo', name: 'Everyday Wellness Combo', includes: ['dry-adult', 'chicken-adult'], format: 'Combo', cut: 'cb14', claim: 'Wet and dry, better together.', intro: 'A 400 g pack of Chicken & Tuna Dry Food with 14 pouches of Chicken in Gravy. Moisture from one, convenience from the other.', variants: one('400 g + 14 pouches', 949, 1100, true), shots: ['da4', 'ca3', 'da3', 'ca2'] },
  { id: 'adult-trial-pack-4', name: 'Adult Trial Pack of 4', includes: ['chicken-adult', 'tuna-adult', 'salmon-adult', 'ocean-adult'], format: 'Trial pack', cut: 'at4', claim: 'All four flavours, one of each.', intro: 'One pouch each of Chicken, Salmon and Ocean Fish in Gravy, plus Tuna in Jelly.', variants: one('4 × 80 g', 199, 260, false, 4), shots: ['of2', 'ta4', 'sa7', 'of8'], rating: 4.89, reviews: 9, badge: 'Trial pack' },
  { id: 'adult-trial-pack-2', name: 'Adult Trial Pack of 2', includes: ['chicken-adult', 'tuna-adult'], format: 'Trial pack', cut: 'at2', claim: 'Gravy or jelly? Let them pick.', intro: 'One pouch of Chicken in Gravy and one of Tuna in Jelly.', variants: one('2 × 80 g', 109, 130, false, 2), shots: ['ca2', 'ta4', 'ca7', 'ca8'], rating: 5, reviews: 1, badge: 'Trial pack' },

  ...[['chicken-adult', 'ca', [5], true, 5, 2, 'Bestseller'], ['tuna-kitten', 'tk', [], true, 5, 2, 'Bestseller'], ['salmon-adult', 'sa', [], true, 5, 1], ['ocean-adult', 'of', [5], true], ['chicken-kitten', 'ck', [], true, 5, 2], ['tuna-adult', 'ta', [], false, 0, 0, 'Bestseller']]
    .map(([recipe, p, skip, stock, rating, reviews, badge]) => ({ id: `${recipe}-box-of-12`, recipe, format: 'Box of 12', cut: `${p}-box`, variants: one('12 × 80 g', 686, 780, stock, 12), shots: wetShots(p, skip), rating, reviews, badge })),
];

PRODUCTS.forEach(p => {
  const r = RECIPES[p.recipe || p.includes[0]];
  p.name ??= p.format === 'Box of 12' ? `${r.name}, Box of 12` : r.name;
  p.life = r.life;
  p.kind = p.format === 'Combo' ? 'combo' : r.kind;
  p.flavours = (p.includes || [p.recipe]).map(k => RECIPES[k].flavour);
  p.claim ??= r.claim;
  p.intro ??= r.intro;
  p.benefits = p.includes ? [...new Set(p.includes.flatMap(k => RECIPES[k].benefits.slice(0, 2)))].slice(0, 4) : r.benefits;
  p.sub = `${{ wet: 'Wet food', dry: 'Dry food', combo: 'Wet + dry food' }[p.kind]} for ${p.life === 'Kitten' ? 'kittens' : 'adult cats'}`;
  p.inStock = p.variants.some(v => v.stock);
  p.from = Math.min(...p.variants.map(v => v.price));
});

/* Reviews published on headsupfortails.com */
const REVIEWS = [
  { name: 'Esther Vidhya Solomon', place: 'Mumbai', text: 'Wonderful. My kitten a maine coon mix loved it!' },
  { name: 'Varun Sahni', place: 'India', text: 'Wow great product, very nice great food for my cats they all loved it. 4 cats and all are eating it happily.' },
  { name: 'Umair Khan', place: 'Delhi', text: 'Regarding kitten wet food. Brilliant product.' },
  { name: 'Papori', place: 'Noida', text: 'Dinner without nutrimeow is an absolutely NO for them!', on: 'dry-kitten' },
  { name: 'Misbah Shaikh', place: 'Mumbai', text: 'My kittens loveddd it.' },
  { name: 'K. Shivanand Rao', place: 'Kurnool', text: 'My cat is a picky eater, he finished pack in 10 days.', on: 'dry-adult' },
  { name: 'Anubhav Sinha', place: 'Bengaluru', text: 'My cats really like NutriMeow.', on: 'tuna-kitten' },
  { name: 'Udayan Sabnis', place: 'Bengaluru', text: 'Well the ingredients were well made & certainly the cat enjoyed it the most.', on: 'chicken-adult' },
];
