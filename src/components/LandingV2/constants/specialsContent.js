// V2 section 4, "Spotlight": the signature dishes on a dark stage. The
// names are listed large on one side; the chosen one lights up on the other,
// with its story and Call / WhatsApp buttons.
// DEMO: dishes and stories are placeholders for the pitch. None repeats a
// Version 1, hero or menu dish.
//
// Photos: ChatGPT, turned into WebP by scripts/optimize-specials-v2.py
// (src/assets/landing-v2/specials/<id>-<width>.webp, portrait 4:5).

const FILES = import.meta.glob('../../../assets/landing-v2/specials/*.webp', { eager: true, import: 'default' })
const url = (id, w) => FILES[`../../../assets/landing-v2/specials/${id}-${w}.webp`]
const photo = (id) =>
  url(id, 800) ? { src: url(id, 800), srcSet: `${url(id, 480)} 480w, ${url(id, 800)} 800w, ${url(id, 1024)} 1024w` } : null

export const SPOTLIGHT_SIZES = '380px'
export const SPOTLIGHT_STEP_MS = 2000

export const SPECIALS_INTRO = {
  eyebrow: 'Signature dishes',
  title: 'The dishes',
  highlight: 'we are known for.',
  line: 'Cooked the slow way, the way they have always been made.',
  call: 'Call to order',
  whatsapp: 'WhatsApp',
  message: (name) => `Hi Hotel Delicious, I'd like to order the ${name}.`,
}

export const SPECIALS = [
  {
    id: 'kadhai-paneer',
    name: 'Hotel Delicious Kadhai Paneer',
    fact: 'Our house special',
    line: 'Charred paneer, capsicum and onion tossed in our own kadhai masala, ground fresh every morning.',
  },
  {
    id: 'dum-pukht-raan',
    name: 'Dum Pukht Raan',
    nonVeg: true,
    fact: '8 hours on dum',
    line: 'A whole leg of lamb, marinated overnight and sealed in its pot to cook slowly in its own juices.',
  },
  {
    id: 'malvani-thali',
    name: 'Malvani Fish Thali',
    nonVeg: true,
    fact: 'From the Konkan coast',
    line: 'Rava-fried pomfret, coconut fish curry, sol kadhi and rice bhakri, the way Malvan eats on Sundays.',
  },
  {
    id: 'kolhapuri-rassa',
    name: 'Kolhapuri Rassa',
    nonVeg: true,
    fact: 'Tambda & pandhra',
    line: 'Mutton with Kolhapur’s two famous gravies: the fiery red tambda and the soothing white pandhra.',
  },
  {
    id: 'kesar-kulfi',
    name: 'Shahi Kesar Kulfi',
    fact: 'Set in clay matkas',
    line: 'Milk reduced for hours with saffron and pistachio, then set slowly in small clay pots.',
  },
].map((d) => ({ ...d, photo: photo(d.id) }))
