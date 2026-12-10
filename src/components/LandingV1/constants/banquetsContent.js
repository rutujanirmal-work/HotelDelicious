// V1 section 5, "Banquets": one sunlit hall filling the screen, decorated for
// each kind of event (photos prepared by scripts/optimize-banquets-v1.mjs).
// Each event comes as a clear package: the staff, decoration and facilities
// the hotel provides, and a live quotation that is sent on WhatsApp.
// DEMO: capacities, inclusions and prices are placeholders for the pitch; a
// real client's own numbers replace them.

const FILES = import.meta.glob('../../../assets/landing-v1/banquets/*.webp', { eager: true, import: 'default' })
const hall = (id) => {
  const url = (w) => FILES[`../../../assets/landing-v1/banquets/${id}-${w}.webp`]
  return { src: url(1000), srcSet: `${url(640)} 640w, ${url(1000)} 1000w, ${url(1536)} 1536w` }
}

export const BANQUETS_INTRO = {
  eyebrow: 'Banquets & Events',
  title: 'One hall,',
  highlight: 'every celebration',
  hallName: 'The Garden Hall',
}

export const PACKAGE = {
  seePackage: 'See what’s included',
  eyebrow: (label) => `The ${label} package`,
  title: 'Everything from our side,',
  highlight: 'one clear price',
  line: 'Food, staff, decoration and facilities are arranged by our team. You bring the guests.',
  perPlateRange: 'per plate',
  food: 'Food',
  from: 'from',
  perPlate: '/ plate',
  staff: 'Staff',
  decor: 'Decoration',
  facilities: 'Facilities',
  quote: 'Your quotation',
  guests: 'Guests',
  foodLine: (n, price) => `Food · ${n} plates × ${price}`,
  foodNote: (items) => `${items} dishes per plate, unlimited servings`,
  hallDecor: 'Hall & decoration',
  staffLine: 'Staff & facilities',
  includedValue: 'Included',
  total: 'Total',
  note: 'Indicative, taxes extra',
  custom: 'Need a custom plan?',
  customCta: 'Talk to our planner',
  cta: 'Send enquiry',
  minGuests: 20,
  step: 10,
  guestsPerServer: 20, // one service staff member for every 20 guests
}

export const HALL_SIZES = '100vw'

// One course of the buffet: how many dishes, and what it costs per plate
// (a range, ₹ from–to) for a veg or a non-veg booking
const course = (count, name, veg, nonveg = veg) => ({ count, name, veg, nonveg })

// `includes`: the short line over the photo · `staff`: on top of the
// service staff, which grows with the guests · `menu`: the courses on every plate
export const EVENTS = [
  {
    id: 'wedding',
    label: 'Wedding',
    name: 'Wedding Reception',
    capacity: 400,
    defaultGuests: 250,
    perPlate: { veg: 750, nonveg: 950 },
    hallDecor: 45000,
    includes: ['Floral stage & couple sofa', 'Bridal suite on the day', 'Custom wedding menu'],
    staff: ['1 event manager', '4 chefs at live counters', 'Valet team'],
    decor: ['Floral stage & couple sofa', 'Entrance arch & aisle', 'Centrepieces & lighting'],
    facilities: ['Bridal suite', 'Parking for 120 cars', 'Sound & power backup'],
    menu: [
      course(2, 'Welcome drinks', [60, 80]),
      course(4, 'Starters', [150, 200], [200, 250]),
      course(5, 'Main course', [250, 300], [320, 380]),
      course(4, 'Rice & breads', [80, 100], [100, 130]),
      course(2, 'Live counters', [80, 100]),
      course(3, 'Desserts', [70, 90]),
    ],
    alt: 'The banquet hall in daylight, decorated for a wedding with a white and peach floral arch, a couple sofa on stage and round tables with gold chairs',
    ...hall('wedding'),
  },
  {
    id: 'engagement',
    label: 'Engagement',
    name: 'Engagement & Sangeet',
    capacity: 300,
    defaultGuests: 150,
    perPlate: { veg: 700, nonveg: 900 },
    hallDecor: 30000,
    includes: ['Marigold & pastel stage', 'Ring ceremony setup', 'Dance floor with DJ'],
    staff: ['1 event manager', '2 chefs at live counters', 'DJ for 4 hours'],
    decor: ['Marigold & pastel stage', 'Ring ceremony table', 'Dance floor lighting'],
    facilities: ['Green room', 'Parking for 80 cars', 'Sound & power backup'],
    menu: [
      course(2, 'Welcome drinks', [60, 80]),
      course(4, 'Starters', [140, 180], [180, 230]),
      course(4, 'Main course', [220, 270], [290, 350]),
      course(3, 'Rice & breads', [70, 90], [90, 120]),
      course(1, 'Live counter', [60, 80]),
      course(2, 'Desserts', [60, 80]),
    ],
    alt: 'The banquet hall in daylight, decorated for an engagement with marigold strings, peach and mint drapes and a ring ceremony table',
    ...hall('engagement'),
  },
  {
    id: 'birthday',
    label: 'Birthday',
    name: 'Birthday Party',
    capacity: 150,
    defaultGuests: 60,
    perPlate: { veg: 550, nonveg: 700 },
    hallDecor: 15000,
    includes: ['Balloon arch & neon sign', 'Cake table setup', 'Kids’ menu on request'],
    staff: ['1 party host', '1 chef at a live counter', 'Kids’ play attendant'],
    decor: ['Balloon arch & neon sign', 'Cake table setup', 'Theme colours of your choice'],
    facilities: ['Music system', 'Parking for 40 cars', 'Kids’ menu on request'],
    menu: [
      course(2, 'Welcome drinks', [50, 70]),
      course(3, 'Starters', [100, 140], [140, 180]),
      course(3, 'Main course', [170, 210], [220, 270]),
      course(3, 'Rice & breads', [60, 80], [80, 100]),
      course(1, 'Live counter', [50, 70]),
      course(2, 'Desserts', [50, 70]),
    ],
    alt: 'The banquet hall in daylight, decorated for a birthday with a pink and gold balloon arch, a Happy Birthday neon sign and a tiered cake',
    ...hall('birthday'),
  },
  {
    id: 'corporate',
    label: 'Corporate',
    name: 'Corporate Event',
    capacity: 250,
    defaultGuests: 100,
    perPlate: { veg: 600, nonveg: 800 },
    hallDecor: 20000,
    includes: ['Screen, podium & mics', 'High-speed Wi-Fi', 'Working lunch or gala dinner'],
    staff: ['1 event coordinator', '1 AV technician', 'Registration desk staff'],
    decor: ['Stage with your branding', 'Podium & floral front', 'Table name cards'],
    facilities: ['Screen, projector & mics', 'High-speed Wi-Fi', 'Parking for 80 cars'],
    menu: [
      course(2, 'Tea, coffee & drinks', [50, 70]),
      course(2, 'Starters', [100, 140], [140, 180]),
      course(3, 'Main course', [200, 240], [260, 310]),
      course(3, 'Rice & breads', [70, 90], [90, 110]),
      course(1, 'Salad bar', [40, 60]),
      course(2, 'Desserts', [50, 70]),
    ],
    alt: 'The banquet hall in daylight, set up for a conference with a projection screen, a podium and round tables with notepads',
    ...hall('corporate'),
  },
]

export const enquiryMessage = ({ event, guests, diet, food, total }) =>
  [
    'Hi Hotel Delicious, I’d like to book a banquet.',
    `Event: ${event.name}`,
    `Guests: about ${guests}`,
    `Food: ${diet === 'veg' ? 'Veg' : 'Non-Veg'} (${food})`,
    `Quotation on the website: ${total}`,
    'Please share available dates.',
  ].join('\n')

export const customMessage = (event) =>
  `Hi Hotel Delicious, I’d like a custom plan for a ${event.name}. Can your planner call me?`
