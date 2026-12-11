// V2 section 3, the menu: category tabs over a grid of dish cards, each with
// Call and WhatsApp buttons. No prices.
// DEMO: dishes and descriptions are placeholders for the pitch. None repeats
// a Version 1 dish or a hero dish.
//
// Photos: ChatGPT 2x2 grids, cut into round plates by
// scripts/optimize-menu-v2.py (src/assets/landing-v2/menu/<id>-<width>.webp).

const FILES = import.meta.glob('../../../assets/landing-v2/menu/*.webp', { eager: true, import: 'default' })
const url = (id, w) => FILES[`../../../assets/landing-v2/menu/${id}-${w}.webp`]
const photo = (id) => (url(id, 480) ? { src: url(id, 480), srcSet: `${url(id, 240)} 240w, ${url(id, 480)} 480w` } : null)

export const PLATE_SIZES = '(min-width: 1024px) 190px, 36vw'

export const MENU_INTRO = {
  eyebrow: 'The menu',
  title: 'Made fresh,',
  highlight: 'served hot.',
  line: 'Our most-loved dishes, from the tandoor to the dessert counter. Call or WhatsApp us to order.',
  call: 'Call',
  whatsapp: 'WhatsApp',
  message: (name) => `Hi Hotel Delicious, I'd like to order ${name}.`,
}

// In the order people read a menu: starters first, drinks last.
// `nonVeg`: red mark · `line`: one short line about the dish
export const CATEGORIES = [
  {
    id: 'starters',
    label: 'Starters',
    dishes: [
      { id: 'hara-bhara-kabab', name: 'Hara Bhara Kabab', line: 'Spinach and green pea patties with mint chutney' },
      { id: 'dahi-kabab', name: 'Dahi Kabab', line: 'Crisp outside, creamy hung-curd inside' },
      { id: 'chicken-65', name: 'Chicken 65', nonVeg: true, line: 'Crunchy, fiery and tossed with curry leaves' },
      { id: 'chicken-lollipop', name: 'Chicken Lollipop', nonVeg: true, line: 'Frenched wings in a glossy schezwan glaze' },
    ],
  },
  {
    id: 'veg',
    label: 'Veg',
    dishes: [
      { id: 'palak-paneer', name: 'Palak Paneer', line: 'Soft paneer in a silky spinach gravy with a swirl of cream' },
      { id: 'kadai-paneer', name: 'Kadai Paneer', line: 'Paneer, peppers and onions tossed in a bold kadai masala' },
      { id: 'baingan-bharta', name: 'Baingan Bharta', line: 'Fire-roasted aubergine, smoky and mashed with spices' },
      { id: 'veg-kolhapuri', name: 'Veg Kolhapuri', line: 'Garden vegetables in a fiery Kolhapuri red gravy' },
    ],
  },
  {
    id: 'nonveg',
    label: 'Non-veg',
    dishes: [
      { id: 'chicken-kolhapuri', name: 'Chicken Kolhapuri', nonVeg: true, line: 'Fiery Kolhapur-style chicken with whole spices' },
      { id: 'chicken-chettinad', name: 'Chicken Chettinad', nonVeg: true, line: 'Roasted coconut, pepper and curry leaves' },
      { id: 'mutton-kheema', name: 'Mutton Kheema', nonVeg: true, line: 'Spiced minced mutton with green peas' },
      { id: 'nalli-nihari', name: 'Nalli Nihari', nonVeg: true, line: 'Mutton shank slow-cooked overnight' },
    ],
  },
  {
    id: 'seafood',
    label: 'Seafood',
    dishes: [
      { id: 'surmai-fry', name: 'Surmai Fry', nonVeg: true, line: 'Rava-crusted kingfish, Konkan style' },
      { id: 'bombil-fry', name: 'Bombil Fry', nonVeg: true, line: 'Crisp Bombay duck, a Mumbai favourite' },
      { id: 'prawns-koliwada', name: 'Prawns Koliwada', nonVeg: true, line: 'Batter-fried prawns from the Koli fishing village' },
      { id: 'crab-masala', name: 'Crab Masala', nonVeg: true, line: 'Whole crab in a thick coastal masala' },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    dishes: [
      { id: 'jalebi-rabdi', name: 'Jalebi Rabdi', line: 'Hot crisp jalebis with thick chilled rabdi' },
      { id: 'kulfi-falooda', name: 'Kulfi Falooda', line: 'Malai kulfi on rose falooda and sabja seeds' },
      { id: 'shahi-tukda', name: 'Shahi Tukda', line: 'Fried bread soaked in saffron rabdi' },
      { id: 'gajar-halwa', name: 'Gajar Halwa', line: 'Slow-cooked carrots, ghee and dry fruits' },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    dishes: [
      { id: 'mango-lassi', name: 'Mango Lassi', line: 'Thick Alphonso mango and yoghurt' },
      { id: 'masala-chaas', name: 'Masala Chaas', line: 'Cool spiced buttermilk with mint' },
      { id: 'kokum-sharbat', name: 'Kokum Sharbat', line: 'The tangy Konkan summer cooler' },
      { id: 'masala-chai', name: 'Masala Chai', line: 'Kulhad chai with ginger and cardamom' },
    ],
  },
].map((c) => ({ ...c, dishes: c.dishes.map((d) => ({ ...d, photo: photo(d.id) })) }))
