// V2 section 5, "Bento gallery": the banquet hall shown as a wall of photo
// tiles of different sizes, with the numbers that matter (guests, halls,
// parking) set between them, and Call / WhatsApp to check a date.
// DEMO: capacities and facilities are placeholders for the pitch.
//
// Photos: ChatGPT, turned into WebP by scripts/optimize-banquets-v2.py
// (src/assets/landing-v2/banquets/<id>-<width>.webp).

const FILES = import.meta.glob('../../../assets/landing-v2/banquets/*.webp', { eager: true, import: 'default' })
const url = (id, w) => FILES[`../../../assets/landing-v2/banquets/${id}-${w}.webp`]
const photo = (id) =>
  url(id, 800) ? { src: url(id, 800), srcSet: `${url(id, 480)} 480w, ${url(id, 800)} 800w, ${url(id, 1200)} 1200w` } : null

export const BANQUETS_INTRO = {
  eyebrow: 'Banquets',
  title: 'Celebrate big,',
  highlight: 'we handle the rest.',
  line: 'Two air-conditioned halls, a garden lawn and our own kitchen, for 50 to 500 guests.',
  call: 'Call us',
  whatsapp: 'WhatsApp',
  message: "Hi Hotel Delicious, I'd like to check a date for an event in your banquet hall.",
}

// `area` places the tile in the bento grid (.bento in index.css).
// `sizes` is how wide the tile shows, for srcset.
export const TILES = [
  { type: 'photo', id: 'stage', area: 'stage', label: 'The main hall', sizes: '(min-width: 1024px) 560px, 92vw' },
  { type: 'photo', id: 'dining', area: 'dining', label: 'Dinner setup', sizes: '(min-width: 1024px) 280px, 46vw' },
  { type: 'stat', area: 'guests', value: '500', label: 'guests at a time', tone: 'saffron' },
  { type: 'photo', id: 'decor', area: 'decor', label: 'Decor your way', sizes: '(min-width: 1024px) 280px, 46vw' },
  { type: 'stat', area: 'halls', value: '2', label: 'AC halls and a lawn', tone: 'paper' },
  { type: 'photo', id: 'lawn', area: 'lawn', label: 'The garden lawn', sizes: '(min-width: 1024px) 560px, 92vw' },
  { type: 'stat', area: 'parking', value: '80', label: 'cars, with valet', tone: 'dark' },
].map((t) => (t.type === 'photo' ? { ...t, photo: photo(t.id) } : t))
