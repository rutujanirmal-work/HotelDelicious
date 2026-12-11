import { SITE } from '../../common/constants/siteInfo'

// V2 section 6, "Review wall": the overall score on the left, and guest
// reviews that drift slowly upwards in two columns on the right.
// DEMO: every review, name, score and count is a placeholder for the pitch;
// replace them with the client's real reviews before going live.

export const REVIEWS_INTRO = {
  eyebrow: 'Guest reviews',
  title: 'Loved by Pune,',
  highlight: 'one plate at a time.',
  from: `from ${SITE.reviews.toLocaleString('en-IN')} reviews`,
  write: 'Write a review',
  writeMessage: "Hi Hotel Delicious, I'd like to share a review of my visit.",
  book: 'Book a table',
  bookMessage: "Hi Hotel Delicious, I'd like to book a table.",
}

// Share of reviews at each star count, 5 down to 1 (per cent)
export const SCORE_BARS = [
  { stars: 5, share: 84 },
  { stars: 4, share: 11 },
  { stars: 3, share: 3 },
  { stars: 2, share: 1 },
  { stars: 1, share: 1 },
]

// `stars` out of 5 · `when`: how long ago · `tag`: what the visit was for
export const REVIEWS = [
  { name: 'Priya Kulkarni', stars: 5, when: '2 days ago', tag: 'Birthday dinner', text: 'Booked on WhatsApp in two minutes and the table was decorated when we walked in. The kadhai paneer is the best in Pune, no doubt.' },
  { name: 'Rahul Mehta', stars: 5, when: '1 week ago', tag: 'Family lunch', text: 'Dum pukht raan was so soft it fell off the bone. Staff were warm with my parents and the kids. Will come back every month.' },
  { name: 'Sneha Joshi', stars: 5, when: '3 days ago', tag: 'Banquet', text: 'Held my sister’s engagement here for 300 guests. Decor, food and service were spot on, and they handled everything end to end.' },
  { name: 'Arjun Patil', stars: 4, when: '2 weeks ago', tag: 'Dinner', text: 'Malvani fish thali tastes exactly like Konkan. Sol kadhi was perfect. Weekends get busy, so book ahead.' },
  { name: 'Ananya Rao', stars: 5, when: '5 days ago', tag: 'Anniversary', text: 'They surprised us with a little cake and candles without us asking. Lovely ambience and the kesar kulfi is a must.' },
  { name: 'Vikram Shinde', stars: 5, when: '1 month ago', tag: 'Corporate', text: 'Our team offsite lunch for 60 people went smoothly. On time, neat setup and great starters. Recommended for office events.' },
  { name: 'Meera Deshpande', stars: 5, when: '4 days ago', tag: 'Kitty party', text: 'Best place for a kitty party. Private corner, quick service and the chicken lollipop vanished in minutes!' },
  { name: 'Karan Malhotra', stars: 4, when: '3 weeks ago', tag: 'Takeaway', text: 'Ordered on call, food was hot and packed well. Kolhapuri rassa is properly spicy, the way it should be.' },
  { name: 'Pooja Iyer', stars: 5, when: '6 days ago', tag: 'Dinner', text: 'Clean, bright and very welcoming. Jalebi rabdi to finish the meal was the best decision of the night.' },
  { name: 'Siddharth Kale', stars: 5, when: '2 weeks ago', tag: 'Wedding', text: 'Our wedding reception on the lawn looked like a film set. Guests are still talking about the food. Thank you, team!' },
]
