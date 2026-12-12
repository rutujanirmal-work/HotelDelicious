// Version 3 hero: "Big Food Close-up". A full-screen, very close shot of one
// dish (sauce, char, steam) slowly pushing in; every few seconds the next
// dish fades and zooms in. A white strip below names the dish and holds the
// booking buttons.

// Photos made by scripts/optimize-hero-v3.py, in public/ so index.html can
// preload the first one. Phones get a 3:4 slice around the dish (TALL), wider
// screens the whole photo. Keep these in step with scripts/prerender.mjs.
export const PHONE_MEDIA = '(max-width: 767px)'
const WIDE = [828, 1280, 1672]
const TALL = [480, 720]
export const shotSrc = (id) => `/hero-v3/${id}-1280.webp`
export const shotSrcSet = (id) => WIDE.map((w) => `/hero-v3/${id}-${w}.webp ${w}w`).join(', ')
export const tallSrcSet = (id) => TALL.map((w) => `/hero-v3/${id}-tall-${w}.webp ${w}w`).join(', ')

export const SHOT_STEP_MS = 5000

export const HERO = {
  eyebrow: 'Hotel Delicious · Pune',
  title: 'Food you can',
  highlight: 'almost smell.',
  reserve: 'Reserve on WhatsApp',
  call: 'Call us',
  message: "Hi Hotel Delicious, I'd like to reserve a table.",
  nowServing: 'Now serving',
}

// One dish from every kind of eater, so everyone sees something for them.
// Always in this order: veg, non-veg, seafood, drinks, dessert last.
// focus: where the photo is anchored when the frame crops it (object-position).
export const DISH_TYPES = {
  veg: { label: 'Veg', color: '#3fae5a' },
  nonveg: { label: 'Non-veg', color: '#e2412b' },
  seafood: { label: 'Seafood', color: '#3b9ad9' },
  drinks: { label: 'Drinks', color: '#9b6bd6' },
  dessert: { label: 'Dessert', color: '#f0a43a' },
}

export const SHOTS = [
  {
    id: 'paneer-tikka',
    type: 'veg',
    name: 'Tandoori Paneer Tikka',
    line: 'Soft paneer, charred in the clay oven, brushed with butter.',
    focus: '50% 50%',
  },
  {
    id: 'dal-tadka',
    type: 'veg',
    name: 'Dal Tadka',
    line: 'Tempered with ghee, garlic and red chilli the moment you order.',
    focus: '50% 50%',
  },
  {
    id: 'biryani',
    type: 'nonveg',
    name: 'Hyderabadi Dum Biryani',
    line: 'Sealed with dough and slow-cooked on dum for 90 minutes.',
    focus: '50% 50%',
  },
  {
    id: 'butter-chicken',
    type: 'nonveg',
    name: 'Old Delhi Butter Chicken',
    line: 'Charcoal tikka in a velvet makhani, finished with fresh cream.',
    focus: '50% 50%',
  },
  {
    id: 'surmai-fry',
    type: 'seafood',
    name: 'Malvani Surmai Fry',
    line: 'Kingfish in red masala and a crisp rava crust, Konkan style.',
    focus: '50% 50%',
  },
  {
    id: 'kesar-jamun',
    type: 'dessert',
    name: 'Kesar Gulab Jamun',
    line: 'Warm, soft and soaked in saffron syrup. Save room for it.',
    focus: '50% 50%',
  },
]
