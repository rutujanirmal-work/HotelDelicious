// "What's on" content: this week's events, written on the restaurant's
// chalkboard. Photos are square (src/assets/landing-v3/events/<id>-<w>.webp,
// from scripts/optimize-events-v3.py).
// DEMO: events, times and prices are placeholders until the client shares
// the real ones.

const FILES = import.meta.glob('../../../assets/landing-v3/events/*.webp', { eager: true, import: 'default' })
const url = (id, w) => FILES[`../../../assets/landing-v3/events/${id}-${w}.webp`]

export const WHATS_ON_ID = 'events'
export const WHATS_ON_STEP_MS = 3500 // each event stays circled this long

export const WHATS_ON_INTRO = {
  eyebrow: "What's on",
  title: 'Something good,',
  highlight: 'every day of the week.',
  board: 'This week at Hotel Delicious',
  reserve: 'Reserve a table',
  call: 'Call us',
  message: (e) => `Hi Hotel Delicious, I'd like to reserve a table for ${e.name} (${e.day}).`,
}

// doodle: the little chalk drawing next to the event (see WhatsOnBoard.jsx).
const event = (id, day, name, time, doodle, note) => ({
  id,
  day,
  name,
  time,
  doodle,
  note,
  photo: { src: url(id, 640), srcSet: `${url(id, 360)} 360w, ${url(id, 640)} 640w` },
})

export const WHATS_ON = [
  event('thali', 'Mon – Fri', 'Executive Thali', '12 – 3 pm', 'thali', 'A full veg thali: dal makhani, paneer, rotis, rice and a gulab jamun, for ₹249.'),
  event('ghazal', 'Friday', 'Live Ghazal Night', '8 pm', 'music', 'Harmonium, tabla and old ghazals with your dinner. It fills up early.'),
  event('bbq', 'Saturday', 'Tandoor & BBQ Night', '7 pm', 'skewer', 'Paneer tikka, seekh kebabs and tandoori chicken straight off the coals.'),
  event('brunch', 'Sunday', 'Family Brunch', '11 am', 'chai', 'Chole bhature, dosas, live jalebi and unlimited chai for the whole family.'),
  event('diwali', 'Diwali week', 'Mithai & Lights', 'All day', 'diya', 'Festive thalis, a mithai counter and gift boxes to take home.'),
]
