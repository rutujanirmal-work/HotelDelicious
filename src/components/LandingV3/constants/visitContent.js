// "Visit us" and footer content. The map is a drawing, not a real map: the
// "Get directions" button opens the real location (SITE.mapHref).
// DEMO: the address, landmarks, distances and hours are placeholders until
// the client shares the real ones. Hours match bookingContent.js.

export const VISIT_INTRO = {
  eyebrow: 'Visit us',
  title: 'Come hungry,',
  highlight: "we're easy to find.",
  arrived: "You've arrived",
  directions: 'Get directions',
  whatsapp: 'WhatsApp us',
}

export const VISIT_ADDRESS = {
  title: 'Address',
  lines: ['Main Road, near City Mall,', 'Pune, Maharashtra 411005'],
}

// Opening hours in minutes from midnight, for the live "Open now" status.
export const VISIT_HOURS = [
  { label: 'Lunch', from: 12 * 60, to: 15 * 60 + 30, text: '12 – 3:30 pm' },
  { label: 'Dinner', from: 19 * 60, to: 23 * 60 + 30, text: '7 – 11:30 pm' },
]
export const VISIT_HOURS_NOTE = 'Open all 7 days'

export const VISIT_NEARBY = [
  { time: '5 min', from: 'the highway exit' },
  { time: '4 min', from: 'Tech Park' },
  { time: '2 min', from: 'City Mall' },
]

export const VISIT_PARKING = 'Free valet parking at the gate'

// The drawing's landmarks (see VisitRoute.jsx for where they stand).
export const VISIT_MAP = {
  highway: 'From Highway',
  tech: 'Tech Park',
  mall: 'City Mall',
  park: 'Central Park',
  river: 'River',
  road: 'Main Road',
}

export const FOOTER = {
  tagline: 'Same corner, same fire, since 1999.',
  explore: 'Explore',
  visit: 'Visit',
  contact: 'Contact',
  rights: (year) => `© ${year} Hotel Delicious. Demo website.`,
  builtBy: 'Website by',
}
