// "Signature" content: the four dishes Hotel Delicious is known for, one per
// category (veg → non-veg → seafood → dessert). Photos are 3:2 ChatGPT shots
// with the dish in the right third and clean marble on the left for the
// text (src/assets/landing-v3/signature/<id>-<w>.webp, from
// scripts/optimize-signature-v3.py). `steam` is where the steam rises from,
// as fractions of the photo (x from the left, y from the top); null for a
// dish served cold or warm, which shows no steam.
// DEMO: prices and notes are placeholders for the pitch.

const FILES = import.meta.glob('../../../assets/landing-v3/signature/*.webp', { eager: true, import: 'default' })
const url = (id, w) => FILES[`../../../assets/landing-v3/signature/${id}-${w}.webp`]
const photo = (id) => ({
  src: url(id, 1200),
  srcSet: `${url(id, 640)} 640w, ${url(id, 1200)} 1200w, ${url(id, 1600)} 1600w`,
})

export const SIGNATURE_SIZES = '(min-width: 1024px) 80vw, 100vw'
export const SIGNATURE_STEP_MS = 6000 // how long each dish stays on
export const PHOTO_RATIO = 1.5 // width / height of every photo

export const SIGNATURE_INTRO = {
  eyebrow: 'Signature dishes',
  title: 'The four dishes',
  highlight: 'we are known for.',
  call: 'Call us',
  order: (name) => `Order ${name}`,
  message: (name, price) => `Hi Hotel Delicious, I'd like to order ${name} (₹${price}). Could you confirm?`,
}

const dish = (id, type, name, price, story, notes, steam) => ({ id, type, name, price, story, notes, steam, photo: photo(id) })

export const SIGNATURES = [
  dish(
    'paneer-tikka',
    'veg',
    'Paneer Tikka',
    320,
    'Malai-soft paneer marinated overnight in hung curd and Kashmiri chilli, then charred in our clay tandoor.',
    ['Overnight marinade', 'Clay-oven charred', 'Fresh mint chutney'],
    { x: 0.7, y: 0.5 },
  ),
  dish(
    'nalli-nihari',
    'nonveg',
    'Nalli Nihari',
    480,
    'Mutton shanks simmered for eight hours in our own potli masala, finished with ghee and served with khamiri roti.',
    ['8 hours on slow fire', 'House potli masala', 'With khamiri roti'],
    { x: 0.64, y: 0.5 },
  ),
  dish(
    'surmai-fry',
    'seafood',
    'Surmai Fry',
    450,
    'Fresh kingfish rubbed with Konkan masala, coated in semolina and fried on the tawa till it crackles.',
    ['Fresh catch daily', 'Konkan masala', 'Crisp rava crust'],
    { x: 0.68, y: 0.55 },
  ),
  dish(
    'kesar-jamun',
    'dessert',
    'Kesar Jamun',
    160,
    'Jamuns fried slowly in pure ghee, then soaked for two hours in warm saffron syrup. Served warm.',
    ['Fried in pure ghee', 'Kashmiri kesar', 'Served warm'],
    null, // a dessert: no steam
  ),
]
