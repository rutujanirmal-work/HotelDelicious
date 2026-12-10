// V1 section 3: the house special thalis, one veg and one non-veg (they never
// mix), with what is served on each.
// DEMO: item names are placeholders for the pitch.

const FILES = import.meta.glob('../../../assets/landing-v1/menu/*.webp', { eager: true, import: 'default' })
const thali = (id) => {
  const url = (w) => FILES[`../../../assets/landing-v1/menu/${id}-thali-${w}.webp`]
  return { src: url(900), srcSet: `${url(640)} 640w, ${url(900)} 900w, ${url(1200)} 1200w` }
}

export const MENU_INTRO = {
  eyebrow: 'House Special',
  title: 'The Delicious',
  cta: 'Order the thali',
  more: 'Full menu',
  moreMessage: 'Hi Hotel Delicious, please share your full menu.',
}

export const THALI_SIZES = '(min-width: 1024px) 560px, 88vw'

export const THALIS = {
  veg: {
    label: 'Veg',
    name: 'Veg Thali',
    line: 'Our kitchen’s proudest vegetarian dishes on one brass thali, cooked fresh for every order.',
    message: "Hi Hotel Delicious, I'd like to order the Special Veg Thali.",
    alt: 'The Hotel Delicious special veg thali with paneer butter masala, dal makhani, chole, malai kofta, veg biryani, jeera rice, breads, paneer tikka and gulab jamun',
    ...thali('veg'),
    items: [
      'Paneer Butter Masala',
      'Dal Makhani',
      'Amritsari Chole',
      'Malai Kofta',
      'Veg Dum Biryani',
      'Jeera Rice',
      'Paneer Tikka',
      'Naan & Lachha Paratha',
      'Boondi Raita',
      'Kesar Rasmalai',
      'Gulab Jamun',
      'Salad, Papad & Chutney',
    ],
  },
  nonveg: {
    label: 'Non-Veg',
    name: 'Non-Veg Thali',
    line: 'Butter chicken, mutton and dum biryani together on one brass thali, cooked fresh for every order.',
    message: "Hi Hotel Delicious, I'd like to order the Special Non-Veg Thali.",
    alt: 'The Hotel Delicious special non-veg thali with butter chicken, dal makhani, mutton rogan josh, fish curry, chicken biryani, jeera rice, breads, kebabs and gulab jamun',
    ...thali('nonveg'),
    items: [
      'Delhi Butter Chicken',
      'Mutton Rogan Josh',
      'Goan Fish Curry',
      'Dal Makhani',
      'Chicken Dum Biryani',
      'Jeera Rice',
      'Chicken Tikka & Seekh',
      'Naan & Lachha Paratha',
      'Boondi Raita',
      'Kesar Rasmalai',
      'Gulab Jamun',
      'Salad, Papad & Chutney',
    ],
  },
}
