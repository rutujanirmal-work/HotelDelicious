import { useEffect, useRef, useState } from 'react'
import { PhoneIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { BANQUET_COVER, BANQUET_EVENTS, BANQUET_HALL, BANQUET_INCLUDED, BANQUET_INTRO, BANQUET_INVITE } from '../constants/banquetContent'

// When each step of the opening starts, in ms after the card comes into view
// (every time it does):
// 1 the seal breaks and the flap lifts, 2 the card slides out, 3 the
// envelope drops away, 4 the card's two flaps open.
const STEPS = [0, 500, 1300, 2100, 2800]

// A gold mandala for the cover.
function Mandala({ className }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="50" cy="50" r="46" />
      <circle cx="50" cy="50" r="41" strokeDasharray="1.5 3" />
      {petals.map((a) => (
        <path key={a} d="M50 14 C57 26 57 34 50 42 C43 34 43 26 50 14 Z" transform={`rotate(${a} 50 50)`} />
      ))}
      {petals.map((a) => (
        <circle key={`d${a}`} cx="50" cy="9" r="1.6" fill="currentColor" stroke="none" transform={`rotate(${a + 15} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="8" />
      <circle cx="50" cy="50" r="3" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Cover() {
  return (
    <div className="bq-cover">
      <p className="bq-cover-top font-playfair">{BANQUET_COVER.top}</p>
      <Mandala className="bq-mandala" />
      <div>
        <p className="bq-cover-name font-playfair">{BANQUET_COVER.name}</p>
        <p className="bq-cover-sub">{BANQUET_COVER.sub}</p>
      </div>
    </div>
  )
}

function Cta({ className = '' }) {
  return (
    <div className={`bq-cta ${className}`}>
      <a
        href={whatsappLink(BANQUET_INCLUDED.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center gap-2.5 whitespace-nowrap rounded-full bg-ink-900 pl-1 pr-5 text-[13px] font-semibold text-white transition-colors hover:bg-ink-600"
      >
        <span className="grid size-9 place-items-center rounded-full bg-whatsapp">
          <WhatsAppIcon className="size-[18px]" />
        </span>
        {BANQUET_INCLUDED.cta}
      </a>
      <a
        href={SITE.phoneHref}
        aria-label={`Call ${SITE.name}`}
        className="inline-flex h-11 items-center gap-2.5 whitespace-nowrap rounded-full bg-snow-100 pl-1 pr-5 text-[13px] font-semibold text-ink-900 transition-colors hover:bg-snow-200"
      >
        <span className="grid size-9 place-items-center rounded-full bg-chilli-500 text-white">
          <PhoneIcon className="size-4" />
        </span>
        {BANQUET_INCLUDED.call}
      </a>
    </div>
  )
}

// Banquets, told as a wedding invitation: a red envelope with a gold seal
// waits on the page. When it comes into view the seal breaks, the flap
// lifts, the card slides out and the envelope drops away; then the card's
// two flaps open to the inside: the hall in the middle, the celebrations
// on one side, what is included and the WhatsApp / call buttons on the other.
// Side by side on desktop; on phones the flaps open up and down.
function BanquetInvite() {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const [instant, setInstant] = useState(false) // jumps without animating
  const timers = useRef([])
  const reduce = useRef(false)

  const clear = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  // Back into the sealed envelope at once, out of sight.
  const seal = () => {
    clear()
    setInstant(true)
    setStep(0)
  }
  // Seal it, then play the whole opening.
  const play = () => {
    if (reduce.current) return setStep(STEPS.length - 1)
    seal()
    timers.current.push(setTimeout(() => setInstant(false), 50))
    STEPS.forEach((at, i) => i && timers.current.push(setTimeout(() => setStep(i), at)))
  }

  // Opens each time the card comes into view, and seals itself again once
  // it has left the screen, ready for the next visit.
  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let shown = false
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.45 && !shown) {
          shown = true
          play()
        } else if (!e.isIntersecting && shown) {
          shown = false
          if (!reduce.current) seal()
        }
      },
      { threshold: [0, 0.45] },
    )
    io.observe(ref.current)
    return () => {
      io.disconnect()
      clear()
    }
    // Runs once: play and seal only use refs and state setters.
  }, [])

  const open = step >= 4

  return (
    <section
      id={SECTION_IDS.banquets}
      ref={ref}
      aria-labelledby="banquets-title"
      className="flex flex-col items-center justify-center overflow-hidden bg-white px-5 pb-12 pt-[72px] sm:px-8 lg:min-h-svh lg:pb-10 lg:pt-[88px]"
    >
      <header className="text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-chilli-700">{BANQUET_INTRO.eyebrow}</p>
        <h2
          id="banquets-title"
          className="mt-2 font-playfair text-[clamp(1.55rem,2.6vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.015em] text-ink-900"
        >
          {BANQUET_INTRO.title} <em className="font-normal italic text-chilli-500">{BANQUET_INTRO.highlight}</em>
        </h2>
      </header>

      <div className="bq-stage" data-step={step} data-instant={instant || undefined}>
        {/* The envelope */}
        <div className="bq-envelope" aria-hidden="true">
          <span className="bq-env-back" />
          <span className="bq-env-pocket" />
          <span className="bq-env-flap" />
          <span className="bq-seal font-playfair">HD</span>
        </div>

        {/* The card */}
        <div className="bq-card" aria-hidden={!open || undefined}>
          <div className="bq-center">
            <img
              src={BANQUET_HALL.src}
              srcSet={BANQUET_HALL.srcSet}
              sizes={BANQUET_HALL.sizes}
              width="1536"
              height="1024"
              alt={BANQUET_HALL.alt}
              loading="lazy"
              decoding="async"
              className="bq-photo"
            />
            <div className="bq-inside bq-invite">
              <p className="bq-kicker">{BANQUET_INVITE.kicker}</p>
              <h3 className="font-playfair">{BANQUET_INVITE.line}</h3>
              <dl className="bq-facts">
                {BANQUET_INVITE.facts.map(([n, label]) => (
                  <div key={label}>
                    <dt className="font-playfair">{n}</dt>
                    <dd>{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="bq-flap bq-flap-a">
            <div className="bq-face bq-face-out">
              <Cover />
            </div>
            <div className="bq-face bq-face-in">
              <div className="bq-inside">
                <p className="bq-panel-title font-playfair">{BANQUET_EVENTS.title}</p>
                <ul className="bq-list">
                  {BANQUET_EVENTS.items.map(([name, note]) => (
                    <li key={name}>
                      <span className="font-playfair">{name}</span>
                      <small>{note}</small>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bq-flap bq-flap-b">
            <div className="bq-face bq-face-out">
              <Cover />
            </div>
            <div className="bq-face bq-face-in">
              <div className="bq-inside">
                <p className="bq-panel-title font-playfair">{BANQUET_INCLUDED.title}</p>
                <ul className="bq-list bq-list-tight">
                  {BANQUET_INCLUDED.items.map((name) => (
                    <li key={name}>
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
                <Cta className="hidden lg:flex" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Cta className="bq-cta-below" />
    </section>
  )
}

export default BanquetInvite
