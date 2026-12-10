// Hotel Delicious is a demo restaurant. The name is dummy; every contact
// detail is Auto Appy's official one (from autoappy.com), so the pitch
// leads back to us.

export const SITE = {
  name: 'Hotel Delicious',
  city: 'Pune, Maharashtra',
  mapHref: 'https://www.google.com/maps/search/?api=1&query=Auto+Appy+Pune',
  email: 'support@autoappy.com',
  phone: '+91 93073 61387',
  phoneHref: 'tel:+919307361387',
  whatsappHref: 'https://wa.me/919307361387',
  rating: 4.8, // DEMO
  reviews: 1240, // DEMO
}

export const BUILT_BY = { name: 'Auto Appy', href: 'https://autoappy.com' }

// WhatsApp chat link with a ready-made first message.
export const whatsappLink = (message = `Hi ${SITE.name}, I'd like to reserve a table.`) =>
  `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`

// Section anchors shared by the navbar and CTAs.
export const SECTION_IDS = {
  menu: 'menu',
  specials: 'specials',
  occasions: 'occasions',
  banquets: 'banquets',
  reviews: 'reviews',
  contact: 'contact',
}
