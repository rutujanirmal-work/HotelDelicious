// Banquets content, told as a wedding invitation card. Photo: 3:2
// (src/assets/landing-v3/banquets/hall-<w>.webp, from
// scripts/optimize-banquets-v3.py).
// DEMO: capacities and what is included are placeholders until the client
// shares the real ones.

const FILES = import.meta.glob('../../../assets/landing-v3/banquets/*.webp', { eager: true, import: 'default' })
const url = (w) => FILES[`../../../assets/landing-v3/banquets/hall-${w}.webp`]

export const BANQUET_HALL = {
  src: url(800),
  srcSet: `${url(480)} 480w, ${url(800)} 800w, ${url(1200)} 1200w`,
  sizes: '(min-width: 1024px) 420px, 88vw',
  alt: 'The banquet hall decorated for a wedding reception',
}

export const BANQUET_INTRO = {
  eyebrow: 'Banquets',
  title: 'Your celebration,',
  highlight: 'our banquet hall.',
}

// The front of the card, split across its two flaps.
export const BANQUET_COVER = {
  top: 'You are invited',
  name: 'Hotel Delicious',
  sub: 'Banquet Hall',
}

// Inside, middle panel.
export const BANQUET_INVITE = {
  kicker: 'Hotel Delicious',
  line: 'requests the pleasure of hosting your celebration',
  facts: [
    ['500', 'guests'],
    ['2', 'halls'],
    ['1', 'bridal suite'],
  ],
}

// Inside, left flap.
export const BANQUET_EVENTS = {
  title: 'Celebrations',
  items: [
    ['Weddings', 'up to 500 guests'],
    ['Sangeet & Mehendi', '150 – 400 guests'],
    ['Receptions', 'up to 500 guests'],
    ['Birthdays & anniversaries', '40 – 200 guests'],
    ['Corporate events', '30 – 250 guests'],
  ],
}

// Inside, right flap.
export const BANQUET_INCLUDED = {
  title: 'With love, included',
  items: ['Stage & floral decor', 'Veg & non-veg menus', 'Live counters & desserts', 'DJ & sound', 'AC hall & valet parking'],
  cta: 'Plan my event',
  call: 'Call us',
  message: 'Hi Hotel Delicious, I would like to visit the banquet hall and plan my event.',
}
