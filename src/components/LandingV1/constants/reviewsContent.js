// V1 section 6, "Reviews": the restaurant's guest book. Each review is an
// entry written by hand on the book's pages, signed by the guest.
// DEMO: the guests, their words, the dates and the rating breakdown are
// placeholders for the pitch; a real client's Google reviews replace them.
import { SITE } from '../../common/constants/siteInfo'

export const REVIEWS_INTRO = {
  eyebrow: 'The Guest Book',
  title: 'Words our guests',
  highlight: 'left behind',
  line: 'Every guest is handed our book before they leave. A few of the pages.',
  ratingLabel: `${SITE.reviews.toLocaleString('en-IN')} Google reviews`,
  read: 'Read all reviews',
  page: (n, total) => `Page ${n} of ${total}`,
  write: 'Write a review',
  googleHref: SITE.mapHref,
  bookName: 'Guest Book',
  coverLabel: 'Opening the book…',
  coverOf: 'The Guest Book of',
  sinceYear: '~ Since 2012 ~',
  volume: `${SITE.city.split(',')[0]} · Volume XIV`,
  plate: 'This book belongs to',
  since: `${SITE.city.split(',')[0]} · Est. 2012`,
  welcome: 'Kindly leave a few words for us. We keep every one.',
  yoursOccasion: 'Your visit',
  yoursDate: 'Today',
  yoursHint: 'This page is waiting for your words…',
  yoursCta: 'Write in our book',
  yoursSign: '— You?',
}

// Share of reviews by stars, 5 down to 1 (DEMO)
export const RATING_SPLIT = [86, 10, 3, 1, 0]

// `occasion`: printed at the top of the entry · `text`: written by hand
export const ENTRIES = [
  {
    id: 'riya-arjun',
    date: '14 February 2026',
    occasion: 'Wedding reception · 300 guests',
    stars: 5,
    text: 'Three hundred guests and not one cold plate. The galouti kebabs vanished in minutes, and the hall looked like a dream. Thank you for making our day so easy.',
    by: 'Riya & Arjun',
    city: 'Pune',
  },
  {
    id: 'kulkarni',
    date: '2 March 2026',
    occasion: 'Sunday family lunch · 16 guests',
    stars: 5,
    text: 'Aaji said the dal makhani tasted like her own. That is the biggest compliment our family gives. We will be back every month.',
    by: 'The Kulkarni family',
    city: 'Kothrud',
  },
  {
    id: 'meera',
    date: '21 March 2026',
    occasion: 'Birthday dinner · 12 guests',
    stars: 5,
    text: 'They brought out the cake with sparklers and the whole staff sang. My daughter has not stopped talking about it. The rasmalai was perfect.',
    by: 'Meera Joshi',
    city: 'Baner',
  },
  {
    id: 'mehta',
    date: '9 April 2026',
    occasion: 'Corporate offsite · 40 guests',
    stars: 5,
    text: 'Projector worked on the first try, lunch arrived on the minute and our clients asked for the chef’s name. Smoothest offsite we have hosted.',
    by: 'Rohan Mehta',
    city: 'Mehta & Co., Hinjewadi',
  },
  {
    id: 'sana-kabir',
    date: '27 April 2026',
    occasion: 'Anniversary dinner · table for 2',
    stars: 5,
    text: 'A quiet corner, candles, and a butter chicken we are still dreaming about. Ten years married and this was our favourite dinner yet.',
    by: 'Sara & Kabir',
    city: 'Koregaon Park',
  },
  {
    id: 'deshpande',
    date: '18 May 2026',
    occasion: 'Engagement & sangeet · 180 guests',
    stars: 5,
    text: 'The marigold stage was even prettier than the photos. The DJ kept everyone dancing and the chaat counter never had a queue.',
    by: 'Aditi & Nikhil',
    city: 'Aundh',
  },
  {
    id: 'vikram',
    date: '6 June 2026',
    occasion: 'Dinner with friends · 6 guests',
    stars: 4,
    text: 'Mutton rogan josh was the best I have had outside Kashmir. It was a busy Saturday so dessert took a while, but the staff kept checking on us.',
    by: 'Vikram Rao',
    city: 'Wakad',
  },
  {
    id: 'fernandes',
    date: '30 June 2026',
    occasion: 'Retirement party · 60 guests',
    stars: 5,
    text: 'Dad wanted a simple evening with his old colleagues. The team made it feel grand without any fuss. Everyone took home a box of gulab jamun!',
    by: 'The Fernandes family',
    city: 'Camp',
  },
]
