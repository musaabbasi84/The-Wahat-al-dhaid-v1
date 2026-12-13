// Seven brands exactly as listed in the brief. All copy is drawn from the supplied catalogue.
// `display` is the name exactly as printed on the pack (the packs read "FASST").
export const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'energy', label: 'Stimulant Drink' },
  { id: 'fruit', label: 'Fruit Drinks' },
  { id: 'juice', label: 'Fresh Juice' },
  { id: 'bottled', label: 'Bottled Beverages' },
  { id: 'milk', label: 'Flavoured Milk' },
  { id: 'tea', label: 'Milk Tea' },
]

export const brands = [
  {
    id: 'fasst', name: 'FASTT', display: 'FASST', category: 'energy', categoryLabel: 'Stimulant Drink',
    tagline: 'Your Power. Your Rules.',
    description: 'Stimulant drink with Shilajit and Injeer extracts — instant energy, enhanced stamina and improved focus, powered by nature.',
    theme: { mode: 'dark', bg: '#0a0a0d', bg2: '#240608', accent: '#ff2d2d', accent2: '#2f7bff', ink: '#ffffff' },
    cover: '/assets/lifestyle/fasst-campaign.webp', hero: 'fasst-bottle-300ml', layout: 'poster',
  },
  {
    id: 'chunki', name: 'CHUNKI', display: 'CHUNKI', category: 'fruit', categoryLabel: 'Fruit Drink',
    tagline: 'Real Fruit. Real Refreshment.',
    description: 'A fruit drink made with real fruit and no artificial colours — six flavours in 1000ml and 400ml bottles, best served chilled.',
    theme: { mode: 'light', bg: '#eef4c6', bg2: '#fbd77a', accent: '#2c8a34', accent2: '#ef7d1a', ink: '#0d3b1f' },
    hero: 'chunki-mango', layout: 'split',
  },
  {
    id: 'loaded', name: 'LOADED', display: 'LOADED', category: 'fruit', categoryLabel: 'Fruit Drink',
    tagline: 'Real Fruit. Real Goodness. Every Sip!',
    description: 'Premium dark-green cartons in 1000ml and 200ml — real fruit goodness, natural ingredients and no artificial colours.',
    theme: { mode: 'dark', bg: '#0b2a19', bg2: '#1d5a31', accent: '#b8e04a', accent2: '#f5c52b', ink: '#ffffff' },
    hero: 'loaded1l-pomegranate', layout: 'trio',
  },
  {
    id: 'fresh', name: 'FRESH', display: 'FRESH', category: 'juice', categoryLabel: 'Fresh Squeezed Locally Juice',
    tagline: 'Discover the Pure, Authentic Taste of Wahat Al Dhaid.',
    description: 'The ‘Fresh Squeezed Locally’ juice line — four 330ml bottles of pomegranate, orange, mango and apple juice.',
    theme: { mode: 'light', bg: '#f6f0e1', bg2: '#fff9ec', accent: '#0f7a42', accent2: '#e0561c', ink: '#17301f' },
    hero: 'fresh-orange', layout: 'clean',
  },
  {
    id: 't2', name: 't2', display: 't2', category: 'bottled', categoryLabel: 'Bottled Fruit Beverages',
    tagline: 'Nature in a Bottle.',
    description: 'Real fruit, real refreshment — natural ingredients and no artificial colours, in classic glass bottles.',
    theme: { mode: 'light', bg: '#e6f3d6', bg2: '#ffffff', accent: '#1f7a3c', accent2: '#f08a1c', ink: '#0d3b1f' },
    cover: '/assets/lifestyle/t2-tropics.webp', hero: 't2-orange', layout: 'poster',
  },
  {
    id: 'creamia', name: 'CREAMIA', display: 'CREAMIA', category: 'milk', categoryLabel: 'Flavoured Milk',
    tagline: 'A Delightful Sip of Authentic Taste!',
    description: 'A flavoured milk range now with big chunky fruit & nut bits — 200ml cartons, a larger-format family range and flavoured milk bottles.',
    theme: { mode: 'light', bg: '#fbf6ea', bg2: '#f1e6d2', accent: '#1f3fa8', accent2: '#e0263a', ink: '#12236b' },
    cover: '/assets/lifestyle/creamia-range.webp', hero: 'creamia-strawberry', layout: 'milk',
  },
  {
    id: 'teafresh', name: 'TEA FRESH', display: 'TEA FRESH', category: 'tea', categoryLabel: 'Refreshing Milk Tea',
    tagline: 'Great Taste. Real Goodness. Everyday.',
    description: 'Refreshing milk tea you’ll love — a source of vitamin A that contains vitamin D, made with quality ingredients.',
    theme: { mode: 'dark', bg: '#2a160e', bg2: '#5a2c18', accent: '#e23b2e', accent2: '#2b56e0', ink: '#fff4e6' },
    cover: '/assets/lifestyle/teafresh-campaign.webp', hero: 'teafresh-fullfat', layout: 'tea',
  },
]

export const brandById = Object.fromEntries(brands.map((b) => [b.id, b]))
