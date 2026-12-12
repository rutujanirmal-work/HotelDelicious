// V3 section 2, the menu: two narrow film strips of plates roll past each
// other in the middle (one up, one down). The plate in the middle of each
// strip spins out to its side, grows, and shows its details with a quantity
// picker and a WhatsApp order button.
//
// Plates: the round plate photos made for Version 2's menu
// (src/assets/landing-v2/menu/<id>-<width>.webp, from scripts/optimize-menu-v2.py).
// DEMO: prices are placeholders for the pitch.
import { DISH_TYPES } from './heroContent'

const FILES = import.meta.glob('../../../assets/landing-v2/menu/*.webp', { eager: true, import: 'default' })
const url = (id, w) => FILES[`../../../assets/landing-v2/menu/${id}-${w}.webp`]
const photo = (id) => ({ src: url(id, 480), small: url(id, 240), srcSet: `${url(id, 240)} 240w, ${url(id, 480)} 480w` })

export const STRIP_SIZES = '100px'
export const FEATURE_SIZES = '(min-width: 1024px) 290px, 200px'
export const MENU_STEP_MS = 2800 // the sides take turns: left, right, left...

export const MENU_INTRO = {
  eyebrow: 'The menu',
  title: 'Something for',
  highlight: 'every plate.',
  line: 'Watch the plates roll by, or tap any one. Pick how many and order it straight on WhatsApp.',
  order: 'Order',
  call: 'Or call',
  qty: 'Quantity',
  message: (qty, name) => `Hi Hotel Delicious, I'd like to order ${qty} × ${name}.`,
}

const dish = (type, id, name, price, line) => ({ type, id, name, price, line, photo: photo(id) })

// Always veg → non-veg → seafood → dessert.
const VEG = [
  dish('veg', 'hara-bhara-kabab', 'Hara Bhara Kabab', 240, 'Spinach and green pea patties with mint chutney'),
  dish('veg', 'dahi-kabab', 'Dahi Kabab', 260, 'Crisp outside, creamy hung-curd inside'),
  dish('veg', 'palak-paneer', 'Palak Paneer', 280, 'Soft paneer in a silky spinach gravy with a swirl of cream'),
  dish('veg', 'kadai-paneer', 'Kadai Paneer', 290, 'Paneer, peppers and onions in a bold kadai masala'),
  dish('veg', 'baingan-bharta', 'Baingan Bharta', 250, 'Fire-roasted aubergine, smoky and mashed with spices'),
  dish('veg', 'veg-kolhapuri', 'Veg Kolhapuri', 260, 'Garden vegetables in a fiery Kolhapuri red gravy'),
]
const NON_VEG = [
  dish('nonveg', 'chicken-65', 'Chicken 65', 320, 'Crunchy, fiery and tossed with curry leaves'),
  dish('nonveg', 'chicken-lollipop', 'Chicken Lollipop', 340, 'Frenched wings in a glossy schezwan glaze'),
  dish('nonveg', 'chicken-kolhapuri', 'Chicken Kolhapuri', 360, 'Fiery Kolhapur-style chicken with whole spices'),
  dish('nonveg', 'chicken-chettinad', 'Chicken Chettinad', 370, 'Roasted coconut, pepper and curry leaves'),
  dish('nonveg', 'mutton-kheema', 'Mutton Kheema', 420, 'Spiced minced mutton with green peas'),
  dish('nonveg', 'nalli-nihari', 'Nalli Nihari', 480, 'Mutton shank slow-cooked overnight'),
]
const SEAFOOD = [
  dish('seafood', 'surmai-fry', 'Surmai Fry', 450, 'Rava-crusted kingfish, Konkan style'),
  dish('seafood', 'bombil-fry', 'Bombil Fry', 320, 'Crisp Bombay duck, a Mumbai favourite'),
  dish('seafood', 'prawns-koliwada', 'Prawns Koliwada', 420, 'Batter-fried prawns from the Koli fishing village'),
  dish('seafood', 'crab-masala', 'Crab Masala', 520, 'Whole crab in a thick coastal masala'),
]
const DESSERT = [
  dish('dessert', 'jalebi-rabdi', 'Jalebi Rabdi', 160, 'Hot crisp jalebis with thick chilled rabdi'),
  dish('dessert', 'kulfi-falooda', 'Kulfi Falooda', 180, 'Malai kulfi on rose falooda and sabja seeds'),
  dish('dessert', 'shahi-tukda', 'Shahi Tukda', 170, 'Fried bread soaked in saffron rabdi'),
  dish('dessert', 'gajar-halwa', 'Gajar Halwa', 150, 'Slow-cooked carrots, ghee and dry fruits'),
]

const DRINKS = [
  dish('drinks', 'mango-lassi', 'Mango Lassi', 140, 'Thick Alphonso mango and yoghurt'),
  dish('drinks', 'masala-chaas', 'Masala Chaas', 80, 'Cool spiced buttermilk with mint'),
  dish('drinks', 'kokum-sharbat', 'Kokum Sharbat', 90, 'The tangy Konkan summer cooler'),
  dish('drinks', 'masala-chai', 'Masala Chai', 60, 'Kulhad chai with ginger and cardamom'),
]

// The category tabs, in menu order (dessert always last).
export const MENU_TABS = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: DISH_TYPES.veg.label, dishes: VEG },
  { id: 'nonveg', label: DISH_TYPES.nonveg.label, dishes: NON_VEG },
  { id: 'seafood', label: DISH_TYPES.seafood.label, dishes: SEAFOOD },
  { id: 'drinks', label: DISH_TYPES.drinks.label, dishes: DRINKS },
  { id: 'dessert', label: DISH_TYPES.dessert.label, dishes: DESSERT },
]

// The two strips for a tab. All: veg and non-veg on the left; seafood,
// drinks and dessert on the right. One category: both strips carry it, the
// right one starting halfway along, so the two sides show different dishes.
export function stripsFor(tabId) {
  if (tabId === 'all') {
    return [
      { id: 'left', label: 'Veg and non-veg', dishes: [...VEG, ...NON_VEG] },
      { id: 'right', label: 'Seafood, drinks and dessert', dishes: [...SEAFOOD, ...DRINKS, ...DESSERT] },
    ]
  }
  const { label, dishes } = MENU_TABS.find((tab) => tab.id === tabId)
  const half = Math.ceil(dishes.length / 2)
  return [
    { id: 'left', label, dishes },
    { id: 'right', label, dishes: [...dishes.slice(half), ...dishes.slice(0, half)] },
  ]
}

export { DISH_TYPES }
