import { SECTION_IDS, SITE } from '../../common/constants/siteInfo'

// V2 section 7, "Closing banner": a full-width night photo of the restaurant
// with one big line and every way to reach us (call, WhatsApp, mail,
// directions), then the footer. Every contact is Auto Appy's official one.
// DEMO: the address and timings are placeholders for the pitch.
//
// Photo: ChatGPT, turned into WebP by scripts/optimize-contact-v2.py
// (src/assets/landing-v2/contact/night-<width>.webp).

const FILES = import.meta.glob('../../../assets/landing-v2/contact/*.webp', { eager: true, import: 'default' })
const url = (w) => FILES[`../../../assets/landing-v2/contact/night-${w}.webp`]

export const NIGHT_PHOTO = url(1200)
  ? { src: url(1200), srcSet: `${url(800)} 800w, ${url(1200)} 1200w, ${url(1600)} 1600w`, alt: 'A table for two set with brass thalis and a glowing diya at Hotel Delicious at night' }
  : null

export const CLOSING = {
  eyebrow: `Hotel Delicious · ${SITE.city.split(',')[0]}`,
  title: 'See you',
  highlight: 'tonight?',
  line: 'Call, WhatsApp or mail us and we’ll keep a table ready for you.',
  hours: 'Open every day till 11:30 pm',
  call: 'Call',
  whatsapp: 'WhatsApp',
  whatsappMessage: "Hi Hotel Delicious, I'd like to book a table for tonight.",
  mail: 'Mail us',
  directions: 'Directions',
}

export const FOOTER = {
  line: 'Fresh Indian kitchen, banquets and celebrations in Pune.',
  address: ['Hotel Delicious', SITE.city],
  hours: [
    { days: 'Mon – Thu', time: '12 pm – 11 pm' },
    { days: 'Fri – Sun', time: '11 am – 11:30 pm' },
  ],
  links: [
    { label: 'Menu', href: `#${SECTION_IDS.menu}` },
    { label: 'Signature dishes', href: `#${SECTION_IDS.specials}` },
    { label: 'Occasions', href: `#${SECTION_IDS.occasions}` },
    { label: 'Banquets', href: `#${SECTION_IDS.banquets}` },
    { label: 'Reviews', href: `#${SECTION_IDS.reviews}` },
  ],
  copyright: `© ${new Date().getFullYear()} Hotel Delicious. Demo website.`,
  builtBy: 'Website by',
}
