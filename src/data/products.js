// ONE FLAVOUR = ONE UNIQUE IMAGE. Every `image` path below is different (enforced by scripts/check-images.mjs).
// Sizes are only shown where the catalogue prints them; `size: null` means "not confirmed in catalogue".
const A = '/assets/products/'

export const products = [
  // ───────────── FASST ─────────────
  { id: 'fasst-bottle', brand: 'fasst', flavour: 'Stimulant Drink — Bottle', group: 'Bottle', size: '300ml', image: A + 'fasst-bottle-300ml.webp', tone: 'dark', stage: ['#050507', '#3a0509'], glow: '#ff2d2d',
    points: ['Instant energy', 'Enhances stamina', 'Improves focus', '100% natural · no added preservatives'], note: 'Shilajit and Injeer extracts' },
  { id: 'fasst-can', brand: 'fasst', flavour: 'Stimulant Drink — Can', group: 'Can', size: null, image: A + 'fasst-can.webp', tone: 'dark', stage: ['#0b0a05', '#4a3305'], glow: '#ffbf1f',
    points: ['Instant energy', 'Enhanced focus', 'Boosts stamina', 'Stronger · Focused · Ready'], note: 'Shilajit and Injeer extracts' },

  // ───────────── CHUNKI ─────────────
  { id: 'chunki-pomegranate', brand: 'chunki', flavour: 'Pomegranate', group: '1000ml', size: '1000ml', image: A + 'chunki-pomegranate.webp', tone: 'light', stage: ['#f5d9d6', '#b8324a'], glow: '#b8324a', points: ['Made with real fruit', 'No artificial colours', 'Best served chilled'] },
  { id: 'chunki-orange', brand: 'chunki', flavour: 'Orange', group: '1000ml', size: '1000ml', image: A + 'chunki-orange.webp', tone: 'light', stage: ['#fff0c4', '#f39a1e'], glow: '#f39a1e', points: ['Made with real fruit', 'Refreshing & delicious', 'Best served chilled'] },
  { id: 'chunki-mango', brand: 'chunki', flavour: 'Mango', group: '1000ml', size: '1000ml', image: A + 'chunki-mango.webp', tone: 'light', stage: ['#fff3b0', '#f2b81a'], glow: '#f2b81a', points: ['Made with real fruit', 'No artificial colours', 'Best served chilled'] },
  { id: 'chunki-apple', brand: 'chunki', flavour: 'Apple', group: '400ml', size: '400ml', image: A + 'chunki-apple.webp', tone: 'light', stage: ['#e6f4c4', '#74b82d'], glow: '#74b82d', points: ['Made with real fruit', 'Refreshing & delicious', 'Best served chilled'] },
  { id: 'chunki-guava', brand: 'chunki', flavour: 'Guava', group: '400ml', size: '400ml', image: A + 'chunki-guava.webp', tone: 'light', stage: ['#ffe3dc', '#e98a86'], glow: '#e98a86', points: ['Made with real fruit', 'No artificial colours', 'Best served chilled'] },
  { id: 'chunki-litchi', brand: 'chunki', flavour: 'Litchi', group: '400ml', size: '400ml', image: A + 'chunki-litchi.webp', tone: 'light', stage: ['#ffe9ea', '#d84a5c'], glow: '#d84a5c', points: ['Made with real fruit', 'Refreshing & delicious', 'Best served chilled'] },

  // ───────────── LOADED 1000ml ─────────────
  { id: 'loaded1l-cocktail', brand: 'loaded', flavour: 'Cocktail', group: '1000ml', size: '1000ml', image: A + 'loaded1l-cocktail.webp', tone: 'dark', stage: ['#1a0b22', '#6a1f55'], glow: '#d6409f', points: ['Real fruit', 'No artificial colours', 'Natural ingredients'] },
  { id: 'loaded1l-mango', brand: 'loaded', flavour: 'Mango', group: '1000ml', size: '1000ml', image: A + 'loaded1l-mango.webp', tone: 'dark', stage: ['#241505', '#a8620a'], glow: '#ffa51f', points: ['Real fruit', 'No artificial colours', 'Refreshing taste'] },
  { id: 'loaded1l-pomegranate', brand: 'loaded', flavour: 'Pomegranate', group: '1000ml', size: '1000ml', image: A + 'loaded1l-pomegranate.webp', tone: 'dark', stage: ['#1f0709', '#8a1220'], glow: '#ff3b4a', points: ['Real fruit', 'Natural ingredients', 'Refreshing taste'] },
  { id: 'loaded1l-blackcurrant', brand: 'loaded', flavour: 'Blackcurrant', group: '1000ml', size: '1000ml', image: A + 'loaded1l-blackcurrant.webp', tone: 'dark', stage: ['#12071f', '#4b1d86'], glow: '#9a55ff', points: ['Real fruit', 'No artificial colours', 'Natural ingredients'] },
  { id: 'loaded1l-apple', brand: 'loaded', flavour: 'Apple', group: '1000ml', size: '1000ml', image: A + 'loaded1l-apple.webp', tone: 'dark', stage: ['#071a0b', '#2f7d2a'], glow: '#7bd13a', points: ['Real fruit', 'Natural ingredients', 'Refreshing taste'] },
  // LOADED 200ml
  { id: 'loaded200-peach', brand: 'loaded', flavour: 'Peach', group: '200ml', size: '200ml', image: A + 'loaded200-peach.webp', tone: 'dark', stage: ['#1f1006', '#c4561a'], glow: '#ff8a3d', points: ['Real fruit goodness', 'No artificial colours', 'Refreshing & delicious'] },
  { id: 'loaded200-mango', brand: 'loaded', flavour: 'Mango', group: '200ml', size: '200ml', image: A + 'loaded200-mango.webp', tone: 'dark', stage: ['#241505', '#c98a0a'], glow: '#ffc21f', points: ['Real fruit goodness', 'Natural ingredients', 'Refreshing & delicious'] },
  { id: 'loaded200-guava', brand: 'loaded', flavour: 'Guava', group: '200ml', size: '200ml', image: A + 'loaded200-guava.webp', tone: 'dark', stage: ['#240a1c', '#b8277e'], glow: '#ff4fae', points: ['Real fruit goodness', 'No artificial colours', 'Refreshing & delicious'] },
  { id: 'loaded200-apple', brand: 'loaded', flavour: 'Apple', group: '200ml', size: '200ml', image: A + 'loaded200-apple.webp', tone: 'dark', stage: ['#071a0b', '#3b8f2a'], glow: '#7bd13a', points: ['Real fruit goodness', 'Natural ingredients', 'Refreshing & delicious'] },

  // ───────────── FRESH (330ml) ─────────────
  { id: 'fresh-pomegranate', brand: 'fresh', flavour: 'Pomegranate Juice', group: '330ml', size: '330ml', image: A + 'fresh-pomegranate.webp', tone: 'light', stage: ['#fbeee6', '#e8b9b5'], glow: '#9d1a30', note: 'Rich & Bold', points: ['100% squeezed locally', 'Natural antioxidants', 'Perfect balance of sweet & tart'] },
  { id: 'fresh-orange', brand: 'fresh', flavour: 'Orange Juice', group: '330ml', size: '330ml', image: A + 'fresh-orange.webp', tone: 'light', stage: ['#fff4dc', '#fbd08a'], glow: '#f08a1c', note: 'Bright & Zesty', points: ['Squeezed from the finest oranges', 'Vitamin C packed', 'Classic sunshine flavour'] },
  { id: 'fresh-mango', brand: 'fresh', flavour: 'Mango Juice', group: '330ml', size: '330ml', image: A + 'fresh-mango.webp', tone: 'light', stage: ['#fff6d6', '#f6cf62'], glow: '#f2b01a', note: 'Smooth & Sweet', points: ['Sun-ripened mango goodness', 'Indulgent tropical escape', 'Naturally sweet'] },
  { id: 'fresh-apple', brand: 'fresh', flavour: 'Apple Juice', group: '330ml', size: '330ml', image: A + 'fresh-apple.webp', tone: 'light', stage: ['#f1f6dc', '#c3dd8d'], glow: '#6aa526', note: 'Crisp & Refreshing', points: ['Blend of premium red & green apples', 'Pure apple essence', 'All-natural refreshment'] },

  // ───────────── t2 — flavour names are NOT stated in the catalogue; bottles are identified by liquid colour only ─────────────
  { id: 't2-red', brand: 't2', flavour: 'Red Bottle', group: 'Glass bottles', size: null, image: A + 't2-red.webp', tone: 'light', stage: ['#f9dfe4', '#c0264a'], glow: '#c0264a', unconfirmed: true, points: ['Natural ingredients', 'No artificial colours', 'Refreshing goodness'] },
  { id: 't2-orange', brand: 't2', flavour: 'Orange Bottle', group: 'Glass bottles', size: null, image: A + 't2-orange.webp', tone: 'light', stage: ['#fff0d2', '#f39a1e'], glow: '#f39a1e', unconfirmed: true, points: ['Natural ingredients', 'No artificial colours', 'Refreshing goodness'] },
  { id: 't2-yellow', brand: 't2', flavour: 'Golden Bottle', group: 'Glass bottles', size: null, image: A + 't2-yellow.webp', tone: 'light', stage: ['#fff8cf', '#f5c52b'], glow: '#f5c52b', unconfirmed: true, points: ['Natural ingredients', 'No artificial colours', 'Refreshing goodness'] },

  // ───────────── CREAMIA — 200ml cartons ─────────────
  { id: 'creamia-khajoor', brand: 'creamia', flavour: 'Khajoor', group: '200ml', size: '200ml', image: A + 'creamia-khajoor.webp', tone: 'light', stage: ['#f6e4d2', '#b5651f'], glow: '#b5651f', note: 'Dates — rich in energy & fibre', points: ['Big chunky fruit bits', 'Pakistan Standards certified', 'Store in a cool, dry place'] },
  { id: 'creamia-strawberry', brand: 'creamia', flavour: 'Strawberry', group: '200ml', size: '200ml', image: A + 'creamia-strawberry.webp', tone: 'light', stage: ['#ffe6ea', '#ee8fa0'], glow: '#e0263a', note: 'Packed with antioxidants', points: ['Big chunky fruit bits', 'Pakistan Standards certified', 'Store in a cool, dry place'] },
  { id: 'creamia-pista-zaffran', brand: 'creamia', flavour: 'Pista Zaffran', group: '200ml', size: '200ml', image: A + 'creamia-pista-zafran.webp', tone: 'light', stage: ['#f0f7d8', '#b9d96a'], glow: '#8cbf2a', note: 'Pistachio & saffron — a blend of luxury & taste', points: ['Big chunky nut bits', 'Pakistan Standards certified', 'Store in a cool, dry place'] },
  { id: 'creamia-banana', brand: 'creamia', flavour: 'Banana', group: '200ml', size: '200ml', image: A + 'creamia-banana.webp', tone: 'light', stage: ['#fff8d0', '#f7dc4a'], glow: '#f2c200', note: 'Essential potassium & vitamins', points: ['Big chunky fruit bits', 'Pakistan Standards certified', 'Store in a cool, dry place'] },
  // CREAMIA — flavoured milk bottles (company photography; pack size not stated)
  { id: 'creamia-bottle-banana', brand: 'creamia', flavour: 'Banana Flavoured Milk', group: 'Milk bottles', size: null, image: A + 'creamia-bottle-banana.webp', tone: 'light', stage: ['#fff8d0', '#f7dc4a'], glow: '#f2c200', note: 'Yellow-capped bottle', points: ['Flavoured milk', 'Banana flavour', 'Wahat Al Dhaid bottle pack'] },
  { id: 'creamia-bottle-strawberry', brand: 'creamia', flavour: 'Strawberry Flavoured Milk', group: 'Milk bottles', size: null, image: A + 'creamia-bottle-strawberry.webp', tone: 'light', stage: ['#ffe6ea', '#ee8fa0'], glow: '#e0263a', note: 'Red-capped bottle', points: ['Flavoured milk', 'Strawberry flavour', 'Wahat Al Dhaid bottle pack'] },
  { id: 'creamia-bottle-pista-zafran', brand: 'creamia', flavour: 'Pista Zafran Flavoured Milk', group: 'Milk bottles', size: null, image: A + 'creamia-bottle-pista-zafran.webp', tone: 'light', stage: ['#f0f7d8', '#b9d96a'], glow: '#8cbf2a', note: 'Olive-green-capped bottle', points: ['Flavoured milk', 'Pistachio & saffron flavour', 'Wahat Al Dhaid bottle pack'] },
  { id: 'creamia-bottle-dates-khajoor', brand: 'creamia', flavour: 'Dates Khajoor Flavoured Milk', group: 'Milk bottles', size: null, image: A + 'creamia-bottle-dates-khajoor.webp', tone: 'light', stage: ['#f6e4d2', '#b5651f'], glow: '#b5651f', note: 'Brown-capped bottle', points: ['Flavoured milk', 'Dates flavour', 'Wahat Al Dhaid bottle pack'] },
  // CREAMIA — additional range shown on catalogue page 3 (pack size not stated)
  { id: 'creamia-family-strawberry', brand: 'creamia', flavour: 'Strawberry Flavour Milk', group: 'Family range', size: null, image: A + 'creamia-family-strawberry.webp', tone: 'light', stage: ['#ffe9ec', '#f4a3b0'], glow: '#e0263a', points: ['Additional Creamia range', 'With big pulp'] },
  { id: 'creamia-family-chocolate', brand: 'creamia', flavour: 'Chocolate Flavour Milk', group: 'Family range', size: null, image: A + 'creamia-family-chocolate.webp', tone: 'light', stage: ['#f1e3d6', '#a4734d'], glow: '#6b3d1f', points: ['Additional Creamia range', 'With big chocolate pulp'] },
  { id: 'creamia-family-guava-banana', brand: 'creamia', flavour: 'Guava Banana Flavour Milk', group: 'Family range', size: null, image: A + 'creamia-family-guava-banana.webp', tone: 'light', stage: ['#eef8d6', '#a8d46a'], glow: '#7bc02a', points: ['Additional Creamia range', 'With big guava pulp'] },
  { id: 'creamia-family-mango-banana', brand: 'creamia', flavour: 'Mango Banana Flavour Milk', group: 'Family range', size: null, image: A + 'creamia-family-mango-banana.webp', tone: 'light', stage: ['#fff4cf', '#f6c750'], glow: '#f2a900', points: ['Additional Creamia range', 'With big mango pulp'] },

  // ───────────── TEA FRESH ─────────────
  { id: 'teafresh-fullfat', brand: 'teafresh', flavour: 'Full Fat', group: 'Milk tea', size: null, image: A + 'teafresh-fullfat.webp', tone: 'dark', stage: ['#2a0e0b', '#a2261c'], glow: '#ff4a38', points: ['Source of vitamin A, contains vitamin D', 'Full fat goodness', 'Made with quality ingredients'] },
  { id: 'teafresh-cardamom', brand: 'teafresh', flavour: 'Cardamom', group: 'Milk tea', size: null, image: A + 'teafresh-cardamom.webp', tone: 'dark', stage: ['#0a1030', '#1d3fb8'], glow: '#4d79ff', points: ['Source of vitamin A, contains vitamin D', 'Full fat goodness', 'Cardamom flavour'] },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))
export const productsByBrand = (brandId) => products.filter((p) => p.brand === brandId)
