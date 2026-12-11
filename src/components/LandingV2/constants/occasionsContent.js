// V2 section 2, "Invitation cards": every occasion arrives as a sealed
// envelope; the saffron wax seal breaks, the flap opens and the invitation
// slides out. Its booking button opens the WhatsApp booking chat.
// DEMO: the hosts and their stories are placeholders for the pitch.
//
// Photos: ChatGPT, turned into WebP by scripts/optimize-occasions-v2.py
// (src/assets/landing-v2/occasions/<id>-<width>.webp, seal-<width>.webp).

const FILES = import.meta.glob('../../../assets/landing-v2/occasions/*.webp', { eager: true, import: 'default' })
const url = (name, w) => FILES[`../../../assets/landing-v2/occasions/${name}-${w}.webp`]
const photo = (id) => ({
  src: url(id, 800),
  thumb: url(id, 480),
  srcSet: `${url(id, 480)} 480w, ${url(id, 800)} 800w, ${url(id, 1120)} 1120w`,
})

export const SEAL = { src: url('seal', 160), srcSet: `${url('seal', 160)} 160w, ${url('seal', 320)} 320w` }
export const CARD_SIZES = '(min-width: 640px) 300px, 66vw'

export const OCCASIONS_INTRO = {
  eyebrow: 'Celebrations at Hotel Delicious',
  title: 'Every celebration',
  highlight: 'starts with an invite.',
  line: 'Birthdays, anniversaries, deals and engagements. Open an invitation and book it on WhatsApp: our booking assistant sets the table in seconds.',
  invited: "You're invited",
  rsvp: 'Book on WhatsApp',
}

// `tag`: short line under the tile · `title` + `highlight`: the invitation's headline · `line`: one-line story
// · `details`: what the restaurant arranges · `message`: the WhatsApp booking message
export const OCCASIONS = [
  {
    id: 'birthday',
    label: 'Birthday',
    tag: 'Aarav turns six',
    title: 'Aarav turns',
    highlight: 'six!',
    line: 'A car cake, party crowns and one excited birthday boy.',
    details: ['Decor ready', 'Up to 25 guests'],
    message: "Hi Hotel Delicious, I'd like to plan a birthday party.",
    alt: 'A little boy in a party crown gasps as a waiter places a toy-car birthday cake in front of him',
  },
  {
    id: 'anniversary',
    label: 'Anniversary',
    tag: '40 years together',
    title: 'Forty years of',
    highlight: 'us.',
    line: 'Dadu fed Dadi the first bite. Everyone cheered.',
    details: ['Cake & flowers', 'Up to 20 guests'],
    message: "Hi Hotel Delicious, I'd like to plan an anniversary dinner.",
    alt: 'An elderly couple feeding each other cake as their children and grandchild clap',
  },
  {
    id: 'family',
    label: 'Family lunch',
    tag: 'Deshmukhs',
    title: 'Lunch with',
    highlight: 'the Deshmukhs',
    line: 'Sizzlers, fresh naan and three generations at one table.',
    details: ['Long tables', 'Up to 20 guests'],
    message: "Hi Hotel Delicious, I'd like to book a family table.",
    alt: 'A waiter serving a sizzling tandoori platter to a smiling family with their grandfather',
  },
  {
    id: 'business',
    label: 'Business',
    tag: 'Deal done',
    title: 'The deal is',
    highlight: 'done.',
    line: 'Lunch for the team that just signed a big client.',
    details: ['Private room', 'GST bill'],
    message: "Hi Hotel Delicious, I'd like to book a business lunch.",
    alt: 'Two professionals shaking hands across a lunch table as their colleagues smile',
  },
  {
    id: 'kitty',
    label: 'Kitty party',
    tag: 'Full house!',
    title: 'Tambola, chaat &',
    highlight: 'the girls',
    line: 'A full house, mocktails and endless laughter.',
    details: ['Private room', 'Up to 40 guests'],
    message: "Hi Hotel Delicious, I'd like to plan a kitty party.",
    alt: 'Women in colourful sarees laughing with mocktails and a tambola ticket at a kitty party',
  },
  {
    id: 'wedding',
    label: 'Engagement',
    tag: 'Isha & Kabir',
    title: 'Isha & Kabir are',
    highlight: 'engaged!',
    line: 'One ring, rose petals and two families becoming one.',
    details: ['Banquet hall', 'Up to 300 guests'],
    message: "Hi Hotel Delicious, I'd like to know about engagements and weddings.",
    alt: 'A groom slipping a ring on his bride-to-be as both families cheer and throw rose petals',
  },
].map((o) => ({ ...o, photo: photo(o.id) }))
