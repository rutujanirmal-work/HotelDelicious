// Version 1 hero: "The Turning Table". Six signature dishes sit on a round
// table in the bottom-right; scrolling turns the table and brings each dish
// into the warm spotlight with its name and price pinned beside it.

// Dish images made by scripts/optimize-hero-v1.mjs, in three widths each.
const FILES = import.meta.glob('../../../assets/landing-v1/hero/*.webp', { eager: true, import: 'default' })
const WIDTHS = [480, 720, 1000, 1200]
const fromAssets = (name) => (w) => FILES[`../../../assets/landing-v1/hero/${name}-${w}.webp`]
const fromPublic = (name) => (w) => `/hero/${name}-${w}.webp`
const img = (url) => ({ src: url(720), srcSet: WIDTHS.map((w) => `${url(w)} ${w}w`).join(', ') })

export const HERO = {
  eyebrow: 'Fine Indian Dining & Banquets',
  tagline: 'Where every meal becomes an occasion.',
  scrollHint: 'Scroll to turn the table',
  intro: 'North Indian, Mughlai and tandoor classics, cooked slow and served warm, with banquet halls for the days you want to remember.',
  // The facts beside the title (DEMO, kept in step with the rest of the site)
  facts: [
    { value: 'Since 1998', label: 'Serving Pune' },
    { value: '400 guests', label: 'Banquet halls' },
    { value: 'Open daily', label: 'Lunch & dinner' },
  ],
}

// The table and the first dish come from public/hero/ and are preloaded in
// index.html with these exact srcset/sizes values: keep the two in step.
export const TABLE_IMAGE = {
  src: '/hero/table-1200.webp',
  srcSet: '/hero/table-640.webp 640w, /hero/table-800.webp 800w, /hero/table-1200.webp 1200w, /hero/table-1800.webp 1800w',
  sizes: '(max-width: 767px) 360px, 100vw',
}

export const DISH_SIZES = '(max-width: 767px) 66vw, 36vw'

// Prices are DEMO values for the pitch.
export const DISHES = [
  {
    id: 'biryani',
    tag: 'House Favourite',
    name: 'Hyderabadi',
    highlight: 'Dum Biryani',
    line: 'Saffron basmati layered with tender chicken, slow-cooked on dum for four hours, finished with birista, mint and cashews.',
    facts: ['Non-veg', 'Medium spice', 'Serves 2'],
    price: '₹549',
    alt: 'Hyderabadi chicken dum biryani on a black plate with fried onions, cashews, egg and a bowl of raita',
    ...img(fromPublic('biryani')),
  },
  {
    id: 'butter-chicken',
    tag: 'The Legend',
    name: 'Delhi',
    highlight: 'Butter Chicken',
    line: 'Charred tikka simmered in a velvet tomato-butter gravy, finished with fresh cream and kasuri methi.',
    facts: ['Non-veg', 'Mild', 'Serves 2'],
    price: '₹449',
    alt: 'Butter chicken with a cream swirl and a melting cube of butter, with garlic naan on a black plate',
    ...img(fromAssets('butter-chicken')),
  },
  {
    id: 'tandoori',
    tag: 'From the Tandoor',
    name: 'Royal',
    highlight: 'Tandoori Platter',
    line: 'Chicken tikka, seekh kebab, tandoori prawns and leg, smoky from the clay oven and still sizzling.',
    facts: ['Non-veg', 'Medium spice', 'Serves 3–4'],
    price: '₹849',
    alt: 'Tandoori mixed grill on a sizzler with prawns, seekh kebabs, chicken tikka, lemon and mint chutney',
    ...img(fromAssets('tandoori-platter')),
  },
  {
    id: 'paneer',
    tag: "Chef's Signature",
    name: 'Saffron',
    highlight: 'Paneer Tikka',
    line: 'Soft paneer in saffron tandoori masala, kissed by the flame and served with mint chutney.',
    facts: ['Veg', 'Medium spice', 'Serves 2'],
    price: '₹399',
    alt: 'Paneer tikka skewers with peppers and onion on a black plate with mint chutney',
    ...img(fromAssets('paneer-tikka')),
  },
  {
    id: 'dal',
    tag: 'Slow-cooked',
    name: 'Dal Makhani',
    highlight: '& Butter Naan',
    line: 'Black lentils simmered overnight with butter and cream, with blistered garlic naan from the tandoor.',
    facts: ['Veg', 'Mild', 'Serves 2'],
    price: '₹379',
    alt: 'Dal makhani with a cream swirl and butter, with garlic naan on a black plate',
    ...img(fromAssets('dal-makhani')),
  },
  {
    id: 'jamun',
    tag: 'The Sweet Ending',
    name: 'Gulab Jamun',
    highlight: 'with Rabri',
    line: 'Warm syrup-soaked jamuns in saffron rabri, finished with silver vark, pistachio and rose.',
    facts: ['Veg', 'Sweet', 'Serves 2'],
    price: '₹249',
    alt: 'Three gulab jamuns in saffron rabri with silver leaf, pistachio and rose petals',
    ...img(fromAssets('gulab-jamun')),
  },
]
