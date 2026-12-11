// Version 2 hero: "Hawa me banti dish". Loose ingredients float on the white
// page; scrolling pulls them into the middle, where they become the plated
// dish. Then the plate lifts away and the next set of ingredients floats in.

// Images made by scripts/optimize-hero-v2.py. What shows before any scroll
// (the first dish and its ingredients) lives in public/hero-v2 so index.html
// can preload it; the rest is bundled from src/assets.
const FILES = import.meta.glob('../../../assets/landing-v2/hero/*.webp', { eager: true, import: 'default' })
const PUBLIC = new Set(['dish-butter-chicken', 'tomato', 'butter', 'cream', 'chicken-tikka', 'red-chillies'])
const url = (name, w) => (PUBLIC.has(name) ? `/hero-v2/${name}-${w}.webp` : FILES[`../../../assets/landing-v2/hero/${name}-${w}.webp`])
const image = (name, widths, base) => ({
  src: url(name, base),
  srcSet: widths.map((w) => `${url(name, w)} ${w}w`).join(', '),
})

export const PLATE_SIZES = '(max-width: 767px) 76vw, 42vw'
export const INGREDIENT_SIZES = '(max-width: 767px) 28vw, 15vw'
const plate = (name) => image(name, [480, 720, 1000], 720)
const ingredient = (name) => image(name, [240, 420], 420)

export const HERO = {
  eyebrow: 'Hotel Delicious · Pune',
  title: ['Fresh.', 'Slow-cooked.'], // each part stays on one line
  highlight: 'Delicious.',
  scrollHint: 'Scroll to cook',
  madeWith: 'Made with',
}

// Every ingredient, with the label shown in the "Made with" chips.
const INGREDIENTS = {
  tomato: 'Tomato',
  butter: 'Butter',
  cream: 'Fresh cream',
  'chicken-tikka': 'Chicken tikka',
  'red-chillies': 'Kashmiri chilli',
  rice: 'Basmati',
  'chicken-leg': 'Chicken',
  'fried-onions': 'Birista',
  spices: 'Whole spices',
  mint: 'Mint',
  paneer: 'Paneer',
  'bell-pepper': 'Peppers',
  lemon: 'Lemon',
  prawns: 'Jumbo prawns',
  garlic: 'Garlic',
}

// Each ingredient flies in from one edge of the screen (fromX / fromY, in
// half-screens from the centre, so beyond ±1 is off-screen), floats at its
// resting spot around the plate (x / y, in plate widths; the phone layout
// pulls them in with --spread), then falls into the plate. `size` scales it,
// `turn` is its resting tilt and `spin` how much it turns on the way in.
// Nothing rests straight above or below the plate: the title and the
// buttons live there.
const SLOTS = [
  { fromX: -1.4, fromY: -0.5, x: -0.98, y: -0.3, size: 1.05, turn: -14, spin: -120 }, // from the left
  { fromX: 0.45, fromY: -1.55, x: 0.66, y: -0.6, size: 0.92, turn: 10, spin: 140 }, // from the top
  { fromX: 1.45, fromY: 0.15, x: 1.02, y: 0.14, size: 1.1, turn: 16, spin: 110 }, // from the right
  { fromX: 0.55, fromY: 1.55, x: 0.9, y: 0.42, size: 0.95, turn: -10, spin: -150 }, // from the bottom
  { fromX: -0.85, fromY: 1.55, x: -0.92, y: 0.44, size: 1, turn: 8, spin: 130 }, // from the bottom-left
]

const build = (names) =>
  names.map((name, i) => ({
    id: name,
    label: INGREDIENTS[name],
    ...SLOTS[i % SLOTS.length],
    // Each one drifts at its own pace once the page is live.
    bob: 4.2 + ((i * 0.9) % 2.4),
    ...ingredient(name),
  }))

export const DISHES = [
  {
    id: 'butter-chicken',
    tag: 'The Legend',
    name: 'Delhi',
    highlight: 'Butter Chicken',
    line: 'Charred tikka simmered in a velvet tomato-butter gravy, finished with fresh cream and a melting knob of butter.',
    facts: ['Non-veg', 'Mild', 'Serves 2'],
    alt: 'Butter chicken with a swirl of cream and a cube of melting butter on a white plate with a gold rim',
    ingredients: build(['tomato', 'butter', 'chicken-tikka', 'cream', 'red-chillies']),
    ...plate('dish-butter-chicken'),
  },
  {
    id: 'biryani',
    tag: 'House Favourite',
    name: 'Hyderabadi',
    highlight: 'Dum Biryani',
    line: 'Long-grain basmati layered with masala chicken and saffron, sealed and slow-cooked on dum, finished with birista and mint.',
    facts: ['Non-veg', 'Medium spice', 'Serves 2'],
    alt: 'Hyderabadi chicken biryani with two chicken legs, fried onions, mint and a boiled egg on a white plate',
    ingredients: build(['rice', 'chicken-leg', 'spices', 'fried-onions', 'mint']),
    ...plate('dish-biryani'),
  },
  {
    id: 'paneer-tikka',
    tag: "Chef's Signature",
    name: 'Tandoori',
    highlight: 'Paneer Tikka',
    line: 'Soft paneer and crunchy peppers in a smoky red marinade, charred in the clay oven and finished with lemon.',
    facts: ['Veg', 'Medium spice', 'Serves 2'],
    alt: 'Charred paneer tikka with green, red and yellow peppers, onion and lemon on a white plate',
    ingredients: build(['paneer', 'bell-pepper', 'red-chillies', 'lemon', 'mint']),
    ...plate('dish-paneer-tikka'),
  },
  {
    id: 'prawns',
    tag: 'From the Coast',
    name: 'Tandoori',
    highlight: 'Jumbo Prawns',
    line: 'Fresh jumbo prawns in a garlic and Kashmiri chilli rub, flame-kissed and brushed with butter, with mint chutney.',
    facts: ['Seafood', 'Medium spice', 'Serves 2'],
    alt: 'Tandoori jumbo prawns with lemon, onion rings and green mint chutney on a white plate',
    ingredients: build(['prawns', 'garlic', 'red-chillies', 'lemon', 'butter']),
    ...plate('dish-prawns'),
  },
  {
    id: 'fish-curry',
    tag: 'Konkan Special',
    name: 'Malvani',
    highlight: 'Fish Curry',
    line: 'Thick surmai steaks in a tangy coconut and red chilli curry, the way the Konkan coast cooks it, with steamed rice.',
    facts: ['Seafood', 'Spicy', 'Serves 2'],
    alt: 'Malvani fish curry with two fish steaks in orange coconut gravy and steamed rice on a white plate',
    // TODO: add fish, coconut and curry leaves once those images are made.
    ingredients: build(['red-chillies', 'garlic', 'tomato', 'lemon']),
    ...plate('dish-fish-curry'),
  },
]
