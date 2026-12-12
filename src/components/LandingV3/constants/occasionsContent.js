// "Celebrated here" content: the nine occasions Hotel Delicious is known
// for, in the order the scroll story shows them. Photos are square ChatGPT
// shots in the V3 white style (src/assets/landing-v3/occasions/<id>-<w>.webp,
// from scripts/optimize-occasions-v3.py).
// DEMO: guest counts, tallies and perks are placeholders for the pitch.

const FILES = import.meta.glob('../../../assets/landing-v3/occasions/*.webp', { eager: true, import: 'default' })
const url = (id, w) => FILES[`../../../assets/landing-v3/occasions/${id}-${w}.webp`]
const photo = (id) => ({
  src: url(id, 560),
  thumb: url(id, 120),
  srcSet: `${url(id, 360)} 360w, ${url(id, 560)} 560w, ${url(id, 800)} 800w`,
})

export const OCCASION_SIZES = '(min-width: 1024px) 680px, 420px'
export const OCCASION_STEP_MS = 3000 // how long each occasion stays in focus
export const OCCASION_WALL_MS = 1000 // how long the whole wall shows between rounds

export const OCCASIONS_INTRO = {
  eyebrow: 'What we are known for',
  title: 'They celebrated here.',
  highlight: "Now it's your turn.",
  line: 'Birthdays, anniversaries, weddings and Sunday family dinners: thousands of them have filled these tables.',
  gridLine: 'Pick yours below and we will plan the rest on WhatsApp.',
  guests: 'guests',
  call: 'Call us',
  message: (cta) => `Hi Hotel Delicious, I'd like to ${cta.toLowerCase()} with you. Could you share the details?`,
}

// Each occasion tells the section's story in one sentence: how many were
// celebrated here (count + what + where), then the turn passed to the
// visitor (next), then who to bring and what we arrange, then the CTA.
const occasion = (id, name, { count, what, where, next, guests, perks, cta }) => ({
  id,
  name,
  count,
  what,
  where,
  next,
  guests,
  perks,
  cta,
  photo: photo(id),
})

export const OCCASIONS = [
  occasion('family-dinner', 'Family Dinner', {
    count: '2,100+', what: 'family dinners', where: 'were shared at these tables.',
    next: 'Bring your family next.',
    guests: '4–20',
    perks: ['Large family tables', 'Less-spicy and Jain', 'Kids portions'],
    cta: 'Plan a family dinner',
  }),
  occasion('birthday', 'Birthday', {
    count: '1,200+', what: 'birthdays', where: 'were celebrated at these tables.',
    next: 'Yours could be the next one.',
    guests: '6–40',
    perks: ['Cake-cutting setup', 'Balloon décor', 'Custom cake'],
    cta: 'Plan my birthday',
  }),
  occasion('date-night', 'Date Night', {
    count: '650+', what: 'date nights', where: 'began at these tables.',
    next: 'Bring your someone special.',
    guests: '2',
    perks: ['Quiet corner table', 'Candle-lit setup', 'Dessert for two'],
    cta: 'Plan a date night',
  }),
  occasion('anniversary', 'Anniversary', {
    count: '480+', what: 'anniversaries', where: 'were toasted at these tables.',
    next: 'Raise your glass here next.',
    guests: '2–30',
    perks: ['Flowers and cake', 'Private corner', 'Set menus'],
    cta: 'Plan an anniversary',
  }),
  occasion('kitty-party', 'Kitty Party', {
    count: '410+', what: 'kitty parties', where: 'met at these tables.',
    next: 'Your gang is next.',
    guests: '8–30',
    perks: ['Private section', 'Per-head menus', 'Chaat platters'],
    cta: 'Plan a kitty party',
  }),
  occasion('baby-shower', 'Baby Shower', {
    count: '160+', what: 'baby showers', where: 'were blessed at these tables.',
    next: 'Welcome your little one here.',
    guests: '15–60',
    perks: ['Pastel floral décor', 'Ritual seating', 'Sweet platters'],
    cta: 'Plan a baby shower',
  }),
  occasion('office-lunch', 'Office Lunch', {
    count: '390+', what: 'team lunches', where: 'celebrated wins at these tables.',
    next: 'Your team is next.',
    guests: '10–60',
    perks: ['Quick set lunches', 'GST invoice', 'Advance booking'],
    cta: 'Plan a team lunch',
  }),
  occasion('retirement', 'Retirement', {
    count: '120+', what: 'retirements', where: 'were celebrated at these tables.',
    next: 'Give yours a proper send-off.',
    guests: '15–80',
    perks: ['Mic for speeches', 'Bouquet', 'Group set menus'],
    cta: 'Plan a retirement party',
  }),
  occasion('wedding', 'Weddings', {
    count: '180+', what: 'weddings', where: 'were celebrated in our banquet hall.',
    next: 'Your function could be next.',
    guests: '50–500',
    perks: ['Banquet hall for 500', 'Custom menus', 'Décor and stage'],
    cta: 'Plan my function',
  }),
]
