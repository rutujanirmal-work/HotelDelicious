// V1 section 7, "Contact", the page's call to action. Tables other guests
// have reserved flash by (photos prepared by scripts/optimize-contact-v1.mjs,
// the names are printed on the tent cards), then the camera lands on a table
// whose card is blank: the visitor's. What they type in the form is written
// on that card live, and they send it by email, WhatsApp or a call.
// DEMO: the guests, timings and address are placeholders for the pitch.
import { SITE } from '../../common/constants/siteInfo'

const FILES = import.meta.glob('../../../assets/landing-v1/contact/*.webp', { eager: true, import: 'default' })
const photo = (id) => {
  const url = (w) => FILES[`../../../assets/landing-v1/contact/${id}-${w}.webp`]
  return { src: url(800), srcSet: `${url(480)} 480w, ${url(800)} 800w` }
}
export const TABLE_SIZES = '(min-width: 1024px) 30rem, 90vw'

// The tables already reserved, shown one after another
export const RESERVED = [
  { id: 'family', status: 'Reserved', name: 'The Kulkarni Family', detail: 'Sunday lunch · 12 guests', ...photo('family') },
  { id: 'anniversary', status: 'Reserved', name: 'Sara & Kabir', detail: 'Anniversary dinner · Table for two', ...photo('anniversary') },
  { id: 'wedding', status: 'Booked', name: 'Riya weds Arjun', detail: 'The Garden Hall · 300 guests', ...photo('wedding') },
  { id: 'corporate', status: 'Booked', name: 'Mehta & Co.', detail: 'Team offsite · 40 guests', ...photo('corporate') },
]

// The visitor's table. `card` is the blank tent card's front face in the
// photo, in % of the photo: its top-left corner, size, tilt and lean.
export const YOUR_TABLE = {
  ...photo('yours'),
  alt: 'A family table set with brass thalis and marigolds, its reserved card waiting for your name',
  card: { left: 37.9, top: 65.05, width: 30.4, height: 13.85, rotate: -4, skew: 3.4 },
}

export const CONTACT_INTRO = {
  eyebrow: 'Reservations',
  title: 'Every table here has a story.',
  highlight: 'This one is yours.',
  line: 'Fill in your details and watch your card being written. Then send it the way you like.',
  tour: (n, total) => `Reserved today · ${n} / ${total}`,
  yours: 'Your table',
  replay: 'See who else booked',
}

// What the card says, live from the form
export const CARD = {
  status: 'Reserved',
  namePlaceholder: 'Your name here',
  datePlaceholder: 'Pick a date',
  guests: (occasion, n) => (occasion === 'Table' ? `Table for ${n}` : `${occasion} · ${n} ${Number(n) === 1 ? 'guest' : 'guests'}`),
  seal: 'Reserved',
}

// Opening hours by day, Sunday first like Date.getDay() (DEMO)
export const HOURS = [
  { day: 'Sunday', open: '11:00', close: '23:30' },
  { day: 'Monday', open: '12:00', close: '23:00' },
  { day: 'Tuesday', open: '12:00', close: '23:00' },
  { day: 'Wednesday', open: '12:00', close: '23:00' },
  { day: 'Thursday', open: '12:00', close: '23:00' },
  { day: 'Friday', open: '12:00', close: '23:30' },
  { day: 'Saturday', open: '11:00', close: '23:30' },
]

export const DESK = {
  address: `Hotel Delicious, ${SITE.city}`,
  directions: 'Directions',
  openNow: (close) => `Open now · till ${close}`,
  closedNow: (open) => `Closed now · opens ${open}`,
  fields: {
    name: 'Your name',
    phone: 'Phone',
    email: 'Email (optional)',
    occasion: 'Occasion',
    guests: 'Guests',
    date: 'Date',
    time: 'Time',
  },
  occasions: ['Table', 'Birthday', 'Anniversary', 'Wedding', 'Engagement', 'Corporate event', 'Family function'],
  sendVia: 'Send your card by',
  email: 'Email',
  whatsapp: 'WhatsApp',
  call: 'Call us',
  note: 'Email and WhatsApp open with every detail filled in, just press send. Prefer talking? Call us.',
  sent: {
    email: 'Your mail app has your card ready. Press send and the table is yours.',
    whatsapp: 'WhatsApp has your card ready. Press send and the table is yours.',
  },
}

const lines = (f) =>
  [
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    f.email && `Email: ${f.email}`,
    `Occasion: ${f.occasion}`,
    `Guests: ${f.guests}`,
    `Date: ${f.date}${f.time ? `, ${f.time}` : ''}`,
  ].filter(Boolean)

export const emailHref = (f) => {
  const subject = `Reservation: ${f.name}, ${f.occasion}, ${f.guests} guests, ${f.date}`
  const body = [`Hi ${SITE.name},`, '', 'Please reserve this table for me.', '', ...lines(f), '', 'Thank you!'].join('\n')
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export const whatsappMessage = (f) => [`Hi ${SITE.name}, please reserve this table for me.`, ...lines(f)].join('\n')

export const FOOTER = {
  eyebrow: 'Before you go',
  title: 'A little saunf,',
  highlight: 'a lot of thanks.',
  line: 'Every meal here ends the old way: a black-and-gold katori of fennel and mishri, and a promise to see you again.',
  note: 'Thank you for dining with us!',
  noteAgain: 'Visit again soon',
  noteSign: '~ Team Hotel Delicious',
  bowlAlt: 'A black and gold katori heaped with saunf, coloured fennel and mishri, with a gold spoon',
  take: 'Take a pinch',
  call: 'Call',
  mail: 'Email',
  directions: 'Directions',
  top: 'Back to top',
  rights: (year) => `© ${year} ${SITE.name}. Demo website.`,
  builtBy: 'Website by',
}
