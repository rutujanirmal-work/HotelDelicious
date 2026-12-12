// "Our story" content: eight chapters, 1999 to today, told by the founder in
// his own words. Photos are 3:2 (src/assets/landing-v3/story/<id>-<w>.webp,
// from scripts/optimize-story-v3.py).
// DEMO: years, numbers and the story are placeholders until the client
// shares the real one.

const FILES = import.meta.glob('../../../assets/landing-v3/story/*.webp', { eager: true, import: 'default' })
const url = (id, w) => FILES[`../../../assets/landing-v3/story/${id}-${w}.webp`]

export const STORY_SIZES = '(min-width: 1024px) 46vw, 100vw'

export const STORY_INTRO = {
  eyebrow: 'Our story',
  title: 'Same corner, same fire,',
  highlight: 'since 1999.',
  founder: 'Raghav Kulkarni', // DEMO founder
  role: 'Founder, in his own words',
}

const chapter = (id, year, title, line) => ({
  id,
  year,
  title,
  line,
  photo: { src: url(id, 1200), srcSet: `${url(id, 640)} 640w, ${url(id, 1200)} 1200w, ${url(id, 1600)} 1600w` },
})

// Each line is Raghav's own words.
export const STORY_CHAPTERS = [
  chapter('shop-then', '1999', 'Six tables and a tandoor', 'I was 24. I had my savings, six steel tables and one clay tandoor on this corner. I painted the menu myself.'),
  chapter('family-then', '2001', 'Aai’s masala dabba', 'My mother gave me her masala dabba and one rule: grind every masala fresh. I still follow her rule, every morning.'),
  chapter('kitchen-then', '2006', 'The Sunday queue', 'By 2006 the queue for our tandoori roti ran down the lane every Sunday. I stood at the tandoor myself, all day.'),
  chapter('shop-now', '2012', 'A bigger home', 'We rebuilt the same corner: three floors, 220 seats. The old tandoor came inside with us. I could not leave it behind.'),
  chapter('kitchen-now', '2018', 'New kitchen, same hands', 'Twelve cooks work with me now, but no gravy leaves the kitchen before I taste it.'),
  chapter('banquet', '2022', 'A hall for 500', 'Families kept asking us to cook for their weddings. So we built them a hall for 500, right here.'),
  chapter('family-now', '2025', 'The next hands', 'Today my son Aditya runs the restaurant and my nephew Rohan is our youngest chef. The dabba is theirs now.'),
  chapter('team', '2026', 'The Delicious family', 'Twenty-seven years. Sixty of us now: cooks, waiters, cleaners, family. This place was never mine alone. It is ours.'),
]
