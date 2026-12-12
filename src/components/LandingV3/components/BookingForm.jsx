import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SITE, whatsappLink } from '../../common/constants/siteInfo'
import {
  BOOKING_FORM,
  BOOKING_ID,
  BOOKING_INFO,
  BOOKING_INTRO,
  BOOKING_OCCASIONS,
  BOOKING_PERKS,
  BOOKING_PERKS_TITLE,
  BOOKING_TIMES,
  MAX_GUESTS,
  bookingMessage,
} from '../constants/bookingContent'

const ICONS = { clock: ClockIcon, pin: PinIcon }
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const formatDate = (iso) => new Date(`${iso}T12:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

// "Book a table": what to know before booking on the left (hours, groups,
// perks, a number to call), the booking form on the right. Sending the form
// opens WhatsApp with the booking written out.
function BookingForm() {
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const message = bookingMessage({
      name: String(f.get('name')).trim(),
      guests: f.get('guests'),
      date: formatDate(f.get('date')),
      time: f.get('time'),
      occasion: f.get('occasion'),
      note: String(f.get('note')).trim(),
    })
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id={BOOKING_ID}
      aria-labelledby="booking-title"
      className="flex items-center justify-center bg-white px-5 pb-12 pt-[72px] sm:px-8 lg:min-h-svh lg:pb-10 lg:pt-[88px]"
    >
      <div className="bk-layout w-full">
        {/* What to know */}
        <div className="bk-info">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-chilli-700">{BOOKING_INTRO.eyebrow}</p>
          <h2
            id="booking-title"
            className="mt-2 font-playfair text-[clamp(1.55rem,2.6vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ink-900 lg:mt-3"
          >
            {BOOKING_INTRO.title} <em className="block font-normal italic text-chilli-500">{BOOKING_INTRO.highlight}</em>
          </h2>
          <p className="mt-3 max-w-[440px] text-[14.5px] leading-relaxed text-ink-600 lg:mt-4 lg:text-[16px]">{BOOKING_INTRO.line}</p>

          <ul className="bk-facts">
            {BOOKING_INFO.map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <li key={item.title}>
                  <span className="bk-icon" aria-hidden="true">
                    <Icon className="size-[18px]" />
                  </span>
                  <span>
                    <span className="block text-[14px] font-semibold text-ink-900">{item.title}</span>
                    <span className="block text-[13.5px] text-ink-600">{item.text}</span>
                  </span>
                </li>
              )
            })}
          </ul>

          <p className="bk-perks-title">{BOOKING_PERKS_TITLE}</p>
          <ul className="bk-perks">
            {BOOKING_PERKS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <p className="mt-5 text-[14px] text-ink-600 lg:mt-6">
            {BOOKING_INTRO.callLabel}{' '}
            <a href={SITE.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-ink-900 underline-offset-4 hover:underline">
              <PhoneIcon className="size-4 text-chilli-500" />
              {SITE.phone}
            </a>
          </p>
        </div>

        {/* The form */}
        <form className="bk-card" onSubmit={submit}>
          <p className="font-playfair text-[22px] font-medium text-ink-900 lg:text-[24px]">{BOOKING_FORM.title}</p>

          <div className="bk-grid">
            <label className="bk-field bk-wide">
              <span>{BOOKING_FORM.name}</span>
              <input name="name" type="text" autoComplete="name" required maxLength={40} />
            </label>

            <label className="bk-field">
              <span>{BOOKING_FORM.guests}</span>
              <select name="guests" defaultValue="2">
                {Array.from({ length: MAX_GUESTS }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} {i ? 'guests' : 'guest'}
                  </option>
                ))}
              </select>
            </label>

            <label className="bk-field">
              <span>{BOOKING_FORM.occasion}</span>
              <select name="occasion" defaultValue={BOOKING_OCCASIONS[0]}>
                {BOOKING_OCCASIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>

            <label className="bk-field">
              <span>{BOOKING_FORM.date}</span>
              {/* The earliest date is set when the field is used: the prerendered page cannot know today. */}
              <input name="date" type="date" required onFocus={(e) => (e.target.min = isoDate(new Date()))} />
            </label>

            <label className="bk-field">
              <span>{BOOKING_FORM.time}</span>
              <select name="time" required defaultValue="">
                <option value="" disabled>
                  {BOOKING_FORM.timePlaceholder}
                </option>
                {BOOKING_TIMES.map((g) => (
                  <optgroup key={g.group} label={g.group}>
                    {g.slots.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>

            <label className="bk-field bk-wide">
              <span>{BOOKING_FORM.note}</span>
              <textarea name="note" rows={2} maxLength={200} placeholder={BOOKING_FORM.notePlaceholder} />
            </label>
          </div>

          <button
            type="submit"
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-3 rounded-full bg-ink-900 text-sm font-semibold text-white transition-colors hover:bg-ink-600"
          >
            <WhatsAppIcon className="size-5 text-whatsapp" />
            {BOOKING_FORM.submit}
          </button>
          <p className="mt-2.5 text-center text-[12px] text-ink-400">{BOOKING_FORM.small}</p>
        </form>
      </div>
    </section>
  )
}

export default BookingForm
