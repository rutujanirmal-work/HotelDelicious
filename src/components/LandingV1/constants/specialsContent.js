// V1 section 4, "The Signature Menu": five courses, five chef's signature
// dishes each, on a printed menu card. The chosen dish fills the right side
// of the section like a magazine spread (photos prepared by
// scripts/optimize-specials-v1.py), ready to order.
// DEMO: dish names, notes and prices are placeholders for the pitch.

const FILES = import.meta.glob('../../../assets/landing-v1/specials/*.webp', { eager: true, import: 'default' })
const photo = (id) => {
  const url = (w) => FILES[`../../../assets/landing-v1/specials/${id}-${w}.webp`]
  return { src: url(1100), srcSet: `${url(640)} 640w, ${url(1100)} 1100w` }
}

export const SPECIALS_INTRO = {
  eyebrow: 'Chef’s Signatures',
  title: 'The Signature',
  highlight: 'Menu',
  cta: 'Add to order',
  more: 'Full menu',
  moreMessage: 'Hi Hotel Delicious, please share your full menu.',
}

export const DISH_SIZES = '(min-width: 1024px) 60vw, 100vw'

// diet: 'veg' | 'nonveg'
const dish = (id, name, note, price, diet) => ({ id, name, note, price, diet, ...photo(id) })

export const COURSES = [
  {
    id: 'starters',
    name: 'Starters',
    dishes: [
      dish('paneer-tikka', 'Paneer Tikka Angara', 'Saffron marinade, charred in the tandoor', 349, 'veg'),
      dish('hara-bhara-kebab', 'Hara Bhara Kebab', 'Spinach, green peas and fresh herbs', 299, 'veg'),
      dish('malai-tikka', 'Murgh Malai Tikka', 'Cream, cheese and cardamom, softly charred', 429, 'nonveg'),
      dish('galouti-kebab', 'Mutton Galouti Kebab', 'Melt-in-the-mouth, Lucknowi style', 549, 'nonveg'),
      dish('tandoori-prawns', 'Tandoori Prawns', 'Jumbo prawns, ajwain and lemon', 699, 'nonveg'),
    ],
  },
  {
    id: 'veg',
    name: 'Veg',
    dishes: [
      dish('paneer-lababdar', 'Paneer Lababdar', 'Tomato, butter and fresh cream', 379, 'veg'),
      dish('dal-makhani', 'Dal Makhani', 'Black lentils, simmered overnight', 329, 'veg'),
      dish('malai-kofta', 'Malai Kofta', 'Paneer dumplings in cashew gravy', 359, 'veg'),
      dish('veg-biryani', 'Subz Dum Biryani', 'Sealed copper handi, saffron rice', 349, 'veg'),
      dish('kaju-curry', 'Kaju Curry', 'Whole cashews, rich Shahi gravy', 369, 'veg'),
    ],
  },
  {
    id: 'nonveg',
    name: 'Non-Veg',
    dishes: [
      dish('butter-chicken', 'Delhi Butter Chicken', 'Charred tikka in velvet makhani', 449, 'nonveg'),
      dish('rogan-josh', 'Mutton Rogan Josh', 'Kashmiri chilli, slow-cooked', 549, 'nonveg'),
      dish('chicken-biryani', 'Hyderabadi Dum Biryani', 'Chicken, saffron, birista, on dum', 429, 'nonveg'),
      dish('kolhapuri-chicken', 'Kolhapuri Chicken', 'Fiery, with Kolhapuri masala', 419, 'nonveg'),
      dish('surmai-fry', 'Malvani Surmai Fry', 'Rava-crusted kingfish, coastal spice', 599, 'nonveg'),
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    dishes: [
      dish('gulab-jamun', 'Gulab Jamun & Rabri', 'Warm jamun in saffron rabri', 179, 'veg'),
      dish('rasmalai', 'Kesar Rasmalai', 'Soft chhena in chilled saffron milk', 199, 'veg'),
      dish('shahi-tukda', 'Shahi Tukda', 'Ghee-fried bread, rabri, pistachio', 219, 'veg'),
      dish('moong-dal-halwa', 'Moong Dal Halwa', 'Slow-roasted in pure ghee', 199, 'veg'),
      dish('kulfi-falooda', 'Kulfi Falooda', 'Malai kulfi, rose, sabja, vermicelli', 229, 'veg'),
    ],
  },
  {
    id: 'drinks',
    name: 'Drinks',
    dishes: [
      dish('mango-lassi', 'Mango Lassi', 'Alphonso mango, thick curd', 149, 'veg'),
      dish('masala-chaas', 'Masala Chaas', 'Spiced buttermilk, roasted jeera', 89, 'veg'),
      dish('thandai', 'Kesar Thandai', 'Saffron, almonds, rose petals', 169, 'veg'),
      dish('kokum-sharbat', 'Kokum Sharbat', 'Konkan kokum, mint, ice-cold', 109, 'veg'),
      dish('masala-chai', 'Masala Chai', 'Kulhad chai with ginger and elaichi', 69, 'veg'),
    ],
  },
]
