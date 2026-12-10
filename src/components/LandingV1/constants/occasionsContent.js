// V1 section 2, "Moments we celebrated": an album of real-feeling moments at
// the restaurant, one per occasion, each told by the guests who had it.
// DEMO: the guests, their words and the capacities are placeholders for the
// pitch; a real client's own stories replace them.

const FILES = import.meta.glob('../../../assets/landing-v1/occasions/*.webp', { eager: true, import: 'default' })
const url = (id, w) => FILES[`../../../assets/landing-v1/occasions/${id}-${w}.webp`]
const photo = (id) => ({ src: url(id, 800), srcSet: `${url(id, 480)} 480w, ${url(id, 800)} 800w` })

export const OCCASIONS_INTRO = {
  eyebrow: 'Celebrated at Hotel Delicious',
  title: 'Moments we were',
  highlight: 'lucky to host',
}

export const PHOTO_SIZES = '(min-width: 1024px) 420px, 72vw'

// The album opens on the occasion the restaurant is best known for
export const DEFAULT_OCCASION = 'wedding'

// `who`: short name for the index · `caption`: written on the print
export const OCCASIONS = [
  {
    id: 'business',
    who: 'Clients',
    occasion: 'Business Lunch',
    caption: 'Mehta & Co. · the big deal',
    quote: 'We signed our biggest client of the year over that lunch.',
    by: 'Mehta & Co.',
    detail: 'Business lunch for 8',
    specs: 'Private room · Up to 12 guests',
    cta: 'Plan a business lunch',
    message: "Hi Hotel Delicious, I'd like to book a business lunch.",
    alt: 'Business professionals talking over lunch at a sunlit table with tandoori dishes',
    ...photo('business'),
  },
  {
    id: 'family',
    who: 'Family',
    occasion: 'Family Feast',
    caption: 'The Kulkarnis · Sunday lunch',
    quote: 'Dadi served everyone herself. Three generations at one table.',
    by: 'The Kulkarni family',
    detail: 'Sunday lunch for 16',
    specs: 'Long tables · Up to 20 guests',
    cta: 'Plan a family lunch',
    message: "Hi Hotel Delicious, I'd like to book a family table.",
    alt: 'A grandmother serving biryani to her family at a bright Sunday lunch',
    ...photo('family'),
  },
  {
    id: 'wedding',
    who: 'Weddings',
    occasion: 'Wedding Reception',
    caption: 'Riya & Arjun · the reception',
    quote: 'Our three hundred guests still talk about the dessert counter.',
    by: 'Riya & Arjun',
    detail: 'Wedding reception for 300',
    badge: 'Most booked',
    specs: 'Chandelier hall · Up to 300 guests',
    cta: 'Plan your wedding',
    message: "Hi Hotel Delicious, I'd like to know about weddings and banquets.",
    alt: 'A bride and groom at a wedding reception in a hall of chandeliers and flowers',
    ...photo('wedding'),
  },
  {
    id: 'birthday',
    who: 'Birthdays',
    occasion: 'Birthday',
    caption: 'Neha turns 24',
    quote: 'They brought the cake out just as the sun went down. She cried.',
    by: "Neha's friends",
    detail: 'Birthday dinner for 9',
    specs: 'Decor ready · Up to 25 guests',
    cta: 'Plan a birthday',
    message: "Hi Hotel Delicious, I'd like to plan a birthday.",
    alt: 'Friends cheering as a birthday cake with candles arrives at a table by the sunset window',
    ...photo('birthday'),
  },
  {
    id: 'anniversary',
    who: 'Candle-light dinner',
    occasion: 'Candle-light Dinner',
    caption: 'Kavya & Rohan · ten years',
    quote: 'Ten years, the same corner table, and they remembered.',
    by: 'Kavya & Rohan',
    detail: 'Candle-light dinner for their 10th anniversary',
    specs: 'Window table for two · Candle-lit',
    cta: 'Book a candle-light dinner',
    message: "Hi Hotel Delicious, I'd like to book a candle-light dinner.",
    alt: 'A couple holding hands over a candle-lit dinner for two',
    ...photo('anniversary'),
  },
  {
    id: 'kitty',
    who: 'Kitty parties',
    occasion: 'Kitty Party',
    caption: 'Saturday Kitty Club',
    quote: 'Three hours, endless chaat and the best group photo we own.',
    by: 'The Saturday Kitty Club',
    detail: 'Kitty party for 12',
    specs: 'Private room · Up to 40 guests',
    cta: 'Plan a kitty party',
    message: "Hi Hotel Delicious, I'd like to plan a kitty party.",
    alt: 'A group of women taking a selfie at an afternoon kitty party',
    ...photo('kitty'),
  },
]
