// Central, configurable site information.
// Contact values below are copied verbatim from the supplied company catalogue (page 1 / page 2).
// Replace or clear any value here and every section updates automatically.
export const site = {
  name: 'THE WAHAT AL DHAID',
  arabic: 'واحة الذيد',
  group: 'International Group of Companies',
  tagline: 'Excellence. Integrity. Global Vision.',
  established: 2009,
  yearsExperience: '16+',
  contact: {
    // Leave a value as '' to hide it from the site.
    email: 'info@wahataldhaid.com',
    website: 'www.wahataldhaid.com',
    phone: '',
    social: [], // e.g. [{ label: 'Instagram', href: 'https://…' }] — intentionally empty (none supplied)
    offices: [
      {
        label: 'Head Office',
        name: 'Wahat Al Dhaid',
        lines: ['International Group of Company', 'Al Dhaid Road, Hay Jabalomar', 'Dhaid, Sharjah, UAE'],
      },
      {
        label: 'Pakistan Office',
        name: 'Wahat Al Dhaid',
        lines: ['Building # 188/1/RH, Nawab Town', 'D-Block, Lahore, Pakistan'],
      },
    ],
  },
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'brands', label: 'Our Brands' },
  { id: 'divisions', label: 'Business Divisions' },
  { id: 'contact', label: 'Contact' },
]

// Food & beverage activities only. Every entry is backed by the company's own brands / catalogue copy
// (no manufacturing, processing or distribution capability is claimed beyond what the site already states).
export const divisions = [
  { id: 'food', title: 'Food & Beverage Production', note: 'Premium fruit ingredient solutions and beverages, built on food safety and quality.', hue: '#087B42', icon: 'Apple', image: '/assets/divisions/products.webp' },
  { id: 'fruit', title: 'Fruit Ingredient Solutions', note: 'Premium fruit ingredient solutions that reflect our passion and customer-oriented approach.', hue: '#0C6B4A', icon: 'Citrus', image: '/assets/divisions/fruit.webp' },
  { id: 'juice', title: 'Juices & Fruit Drinks', note: 'FRESH, CHUNKI, LOADED and t2 — juices, fruit drinks and bottled fruit beverages.', hue: '#C9822B', icon: 'GlassWater', image: '/assets/lifestyle/t2-range.webp' },
  { id: 'milk', title: 'Flavoured Milk & Milk Tea', note: 'CREAMIA flavoured milk and TEA FRESH milk tea, made with quality ingredients.', hue: '#B04A5A', icon: 'Milk', image: '/assets/lifestyle/creamia-range.webp' },
  { id: 'energy', title: 'Stimulant Drinks', note: 'FASST — a stimulant drink with Shilajit and Injeer extracts.', hue: '#7A1F1F', icon: 'Zap', image: '/assets/lifestyle/fasst-campaign.webp' },
]

export const values = [
  { title: 'Excellence', text: 'A standard we hold ourselves to in every product we make and every partnership we keep.' },
  { title: 'Integrity', text: 'A long-established reputation for reliability — earned over more than sixteen years.' },
  { title: 'Global Vision', text: 'An international group with offices in Sharjah, UAE and Lahore, Pakistan.' },
  { title: 'Purity & Quality', text: 'Premium fruit ingredients and high product-quality standards, from source to shelf.' },
  { title: 'Food Safety', text: 'The focus our group has carried since the company was founded in 2009.' },
  { title: 'Customer Trust', text: 'A solution-oriented supply partner that aims to meet or exceed expectations.' },
]
