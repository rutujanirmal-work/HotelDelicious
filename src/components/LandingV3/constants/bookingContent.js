// "Book a table" content: what the visitor needs to know on the left, the
// booking form on the right. The booking itself is a WhatsApp message to
// the restaurant, written from the form.
// DEMO: hours, time slots and perks are placeholders until the client
// confirms the real ones.

export const BOOKING_ID = 'booking'

export const BOOKING_INTRO = {
  eyebrow: 'Book a table',
  title: 'Your table is waiting,',
  highlight: 'just tell us when.',
  line: 'Reserve in under a minute. We confirm on WhatsApp, usually within ten minutes.',
  callLabel: 'Prefer to call?',
}

// Shown on the left, with an icon each (see BookingForm.jsx).
export const BOOKING_INFO = [
  { icon: 'clock', title: 'Lunch', text: '12 – 3:30 pm, daily' },
  { icon: 'clock', title: 'Dinner', text: '7 – 11:30 pm, daily' },
  { icon: 'pin', title: 'Groups of 12 or more', text: 'Book our banquet hall' },
]

// What every table comes with (DEMO).
export const BOOKING_PERKS_TITLE = 'Every booking includes'
export const BOOKING_PERKS = [
  'No booking fee',
  'Free birthday & anniversary decor',
  'Kids menu & high chairs',
  'Soft baby cradle (jhula) on request',
  'Baby feeding & changing room',
  'Free valet parking',
  'Wheelchair-friendly entry',
  'Jain & no-onion food on request',
  'Cake & candles arranged for you',
  'Free Wi-Fi, UPI & cards',
]

export const BOOKING_FORM = {
  title: 'Reserve a table',
  name: 'Your name',
  guests: 'Guests',
  date: 'Date',
  time: 'Time',
  timePlaceholder: 'Pick a time',
  occasion: 'Occasion',
  note: 'Anything we should know?',
  notePlaceholder: 'Window seat, a cake, a wheelchair…',
  submit: 'Reserve on WhatsApp',
  small: 'Opens WhatsApp with your booking written out.',
}

export const MAX_GUESTS = 12
export const BOOKING_OCCASIONS = ['Just a meal', 'Birthday', 'Anniversary', 'Date night', 'Business']
export const BOOKING_TIMES = [
  { group: 'Lunch', slots: ['12:30 pm', '1:30 pm', '2:30 pm'] },
  { group: 'Dinner', slots: ['7:30 pm', '8:30 pm', '9:30 pm', '10:30 pm'] },
]

export const bookingMessage = ({ name, guests, date, time, occasion, note }) =>
  [
    "Hi Hotel Delicious, I'd like to reserve a table.",
    `Name: ${name}`,
    `Guests: ${guests}`,
    `Date: ${date}`,
    `Time: ${time}`,
    occasion !== BOOKING_OCCASIONS[0] && `Occasion: ${occasion}`,
    note && `Note: ${note}`,
  ]
    .filter(Boolean)
    .join('\n')
