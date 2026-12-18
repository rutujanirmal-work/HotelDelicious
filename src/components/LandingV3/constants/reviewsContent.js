// "Reviews" content: guests' reviews, pinned as polaroids on a line. Each
// card shows the occasion the guest celebrated, reusing the square occasion photos
// (src/assets/landing-v3/occasions/<id>-360.webp).
// DEMO: names, ratings, counts and every review are placeholders until the
// client shares real ones.

const FILES = import.meta.glob('../../../assets/landing-v3/occasions/*-360.webp', { eager: true, import: 'default' })
const photo = (id) => FILES[`../../../assets/landing-v3/occasions/${id}-360.webp`]

export const REVIEWS_INTRO = {
  eyebrow: 'Reviews',
  title: 'Loved by our guests,',
  highlight: 'one table at a time.',
  rating: '4.8',
  ratingLabel: 'average rating',
  count: '2,400+',
  countLabel: 'reviews on Google & Zomato',
  hint: 'Every note sways, can be tugged, and opens into a full card.',
  prev: 'Previous reviews',
  next: 'Next reviews',
  open: 'Read the full review from',
  close: 'Close',
  cta: 'Book your table',
  message: "Hi Hotel Delicious, I read your reviews and I'd like to book a table.",
}

// Dishes are named across the reviews in the site's order: veg, non-veg,
// seafood, dessert.
const review = (id, name, city, occasion, stars, text) => ({ id, name, city, occasion, stars, text, photo: photo(id) })

export const REVIEWS = [
  review('family-dinner', 'Sneha Patil', 'Pune', 'Family dinner', 5, 'Dal makhani and paneer tikka exactly like we remember from ten years ago. Our kids now ask for "Delicious" every Sunday.'),
  review('birthday', 'Amit Deshmukh', 'Pune', 'Birthday', 5, "They decorated our table, brought the cake out singing and the veg platter was gone in minutes. My mother's best birthday yet."),
  review('date-night', 'Priya & Kunal', 'Pimpri', 'Date night', 5, 'A quiet corner table, candles and the best butter chicken we have had in Pune. We are coming back for our anniversary.'),
  review('anniversary', 'Meera Joshi', 'Kothrud', 'Anniversary', 5, 'Thirty years married and the staff made us feel like newlyweds. The mutton nalli nihari melts off the bone.'),
  review('office-lunch', 'Rahul Kulkarni', 'Hinjewadi', 'Office lunch', 4, 'Booked for twenty-two people at a day’s notice. Chicken biryani on time, bill split without fuss. Lunch rush is busy, so book early.'),
  review('kitty-party', 'Anjali Shah', 'Baner', 'Kitty party', 5, 'Surmai fry crisp outside and soft inside, and they kept the mocktails coming. Our kitty group has made this our regular place.'),
  review('baby-shower', 'Pooja Pawar', 'Aundh', 'Baby shower', 5, 'The hall looked beautiful and the Konkani prawn curry was the talk of the evening. Every elder blessed the food.'),
  review('retirement', 'Vikas Rao', 'Wakad', 'Retirement party', 5, 'My father’s farewell from forty years of service. The team handled eighty guests like family, and the kesar jamun was perfect.'),
  review('wedding', 'Neha & Saurabh', 'Pune', 'Wedding reception', 5, 'Five hundred guests and not one cold plate. From the welcome drinks to the last gulab jamun, they took care of everything.'),
]
