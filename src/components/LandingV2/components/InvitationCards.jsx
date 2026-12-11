import { useEffect, useRef, useState } from 'react'
import { WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { botLink } from '../constants/botInfo'
import { CARD_SIZES, OCCASIONS, OCCASIONS_INTRO, SEAL } from '../constants/occasionsContent'

// How long each invitation stays before the next envelope arrives, and how
// long the outgoing card takes to fly away.
const SHOW_MS = 9000
const LEAVE_MS = 650

// Fan positions for the other invitations, behind the open one (desktop)
// (x, y in % of a fan card's own size). The fifth sits low, behind the card.
const FAN = [
  { x: -128, y: 4, r: -15 },
  { x: -70, y: -8, r: -7 },
  { x: 70, y: -8, r: 7 },
  { x: 128, y: 4, r: 15 },
  { x: 0, y: 38, r: 3 },
]

// V2 section 2, "Invitation cards". Each occasion arrives as a sealed
// envelope: the wax seal breaks, the flap opens, the invitation slides out
// and comes forward, its button opening the WhatsApp booking chat. The other
// invitations wait in a fan behind it. Plays on its own while on screen; the
// list (or a card in the fan) opens any invitation.
// All motion is CSS (index.css, .inv-*); React only swaps the occasion.
function InvitationCards() {
  const section = useRef(null)
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(null)
  const [live, setLive] = useState(false)
  const occasion = OCCASIONS[index]

  const open = (next) => {
    if (next === index) return
    setLeaving(index)
    setIndex(next)
  }

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { threshold: 0.3 })
    io.observe(section.current)
    return () => io.disconnect()
  }, [])

  // Clear the outgoing card once it has flown away
  useEffect(() => {
    if (leaving === null) return undefined
    const t = window.setTimeout(() => setLeaving(null), LEAVE_MS)
    return () => window.clearTimeout(t)
  }, [leaving])

  // Autoplay while on screen (not for reduced motion)
  useEffect(() => {
    if (!live || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const t = window.setTimeout(() => {
      setLeaving(index)
      setIndex((index + 1) % OCCASIONS.length)
    }, SHOW_MS)
    return () => window.clearTimeout(t)
  }, [live, index])

  const others = OCCASIONS.map((o, i) => ({ o, i })).filter(({ i }) => i !== index)

  return (
    <section
      ref={section}
      id={SECTION_IDS.occasions}
      aria-labelledby="occasions-title"
      className="relative overflow-hidden bg-paper-100 py-16 sm:py-20 lg:py-16"
    >
      <div className="inv-backdrop" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-6 lg:px-10">
        {/* The promise, and the list of invitations */}
        <div className="text-center lg:text-left">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.3em] text-saffron-700 sm:text-xs">{OCCASIONS_INTRO.eyebrow}</p>
          <h2 id="occasions-title" className="mt-3 font-fraunces text-[1.85rem] font-semibold leading-[1.05] tracking-tight sm:text-[2.5rem] lg:text-[2.75rem]">
            {OCCASIONS_INTRO.title} <em className="font-normal italic text-saffron-700">{OCCASIONS_INTRO.highlight}</em>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-char-600 lg:mx-0">{OCCASIONS_INTRO.line}</p>

          {/* The invitations, as small photo tiles; the open one is lifted
              and its bar fills until the next envelope arrives. */}
          <ul className="mx-auto mt-7 grid max-w-md grid-cols-3 gap-2 sm:max-w-xl sm:gap-2.5 lg:mx-0 lg:mt-9">
            {OCCASIONS.map((o, i) => {
              const active = i === index
              return (
                <li key={o.id}>
                  <button
                    type="button"
                    onClick={() => open(i)}
                    aria-pressed={active}
                    className={`group relative flex w-full flex-col items-center gap-1.5 overflow-hidden rounded-2xl border p-2 pb-2.5 text-center transition-[background-color,border-color,box-shadow,transform] duration-300 sm:flex-row sm:gap-2.5 sm:p-2 sm:pr-3 sm:text-left ${
                      active
                        ? 'border-saffron-300 bg-paper-50 shadow-[0_16px_30px_-18px_rgb(179_89_16/0.55)] sm:-translate-y-0.5'
                        : 'border-char-900/8 bg-paper-50/50 hover:border-saffron-300/60 hover:bg-paper-50'
                    }`}
                  >
                    <img
                      src={o.photo.thumb}
                      alt=""
                      width="480"
                      height="600"
                      loading="lazy"
                      decoding="async"
                      className={`size-11 shrink-0 rounded-full object-cover object-[50%_30%] ring-offset-2 ring-offset-paper-50 transition-[filter,box-shadow] sm:size-10 ${
                        active ? 'ring-2 ring-saffron-500' : 'saturate-[0.6] group-hover:saturate-100'
                      }`}
                    />
                    <span className="min-w-0">
                      <span className={`block truncate text-[0.7rem] font-bold sm:text-[0.8rem] ${active ? 'text-char-900' : 'text-char-600'}`}>
                        {o.label}
                      </span>
                      <span className="hidden truncate font-fraunces text-[0.72rem] italic text-char-400 sm:block">{o.tag}</span>
                    </span>
                    {active && live && (
                      <span
                        key={o.id}
                        aria-hidden="true"
                        className="inv-timer absolute inset-x-0 bottom-0 h-0.5 origin-left bg-saffron-500"
                        style={{ animationDuration: `${SHOW_MS}ms` }}
                      />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* The stage: fan, envelope, invitation */}
        <div className="inv-stage relative mx-auto -mt-4 h-[500px] sm:mt-0 w-full max-w-[720px] sm:h-[580px]">
          <div className="inv-fan hidden sm:block" aria-hidden="true">
            {others.map(({ o, i }, k) => (
              <button
                key={o.id}
                type="button"
                onClick={() => open(i)}
                tabIndex={-1}
                className="inv-fan-card"
                style={{ '--x': `${FAN[k].x}%`, '--y': `${FAN[k].y}%`, '--r': `${FAN[k].r}deg` }}
              >
                <img src={o.photo.thumb} alt="" width="480" height="600" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>

          {leaving !== null && <Invitation key={`out-${OCCASIONS[leaving].id}`} occasion={OCCASIONS[leaving]} leaving />}
          {live && <Invitation key={occasion.id} occasion={occasion} />}
        </div>
      </div>
    </section>
  )
}

// One envelope and the invitation inside it. Mounting it plays the opening.
function Invitation({ occasion, leaving = false }) {
  return (
    <div className={`inv-scene ${leaving ? 'inv-leave' : ''}`}>
      {!leaving && (
        <div className="inv-env" aria-hidden="true">
          <div className="inv-env-back" />
          <div className="inv-peek-clip">
            <div className="inv-peek">
              <img src={occasion.photo.thumb} alt="" width="480" height="600" decoding="async" />
            </div>
          </div>
          <div className="inv-env-pocket" />
          <div className="inv-env-flap" />
          <img className="inv-env-seal" src={SEAL.src} srcSet={SEAL.srcSet} sizes="72px" alt="" width="160" height="162" decoding="async" />
        </div>
      )}

      <article className="inv-card" aria-label={`${OCCASIONS_INTRO.invited}: ${occasion.title} ${occasion.highlight}`}>
        <div className="inv-card-frame" aria-hidden="true" />
        <div className="relative flex h-full flex-col items-center px-[9%] pb-[8%] pt-[8%] text-center">
          <div className="inv-arch">
            <img
              src={occasion.photo.src}
              srcSet={occasion.photo.srcSet}
              sizes={CARD_SIZES}
              alt={occasion.alt}
              width="800"
              height="1000"
              decoding="async"
            />
          </div>
          <img className="inv-card-seal" src={SEAL.src} srcSet={SEAL.srcSet} sizes="44px" alt="" width="160" height="162" decoding="async" />

          <p className="inv-rise mt-4 text-[0.55rem] font-bold uppercase tracking-[0.32em] text-[#a8771f] sm:text-[0.6rem]">{OCCASIONS_INTRO.invited}</p>
          <h3 className="inv-rise mt-1.5 font-fraunces text-[1.35rem] font-medium leading-[1.05] tracking-tight text-char-900 sm:text-[1.55rem]">
            {occasion.title} <em className="block whitespace-nowrap font-normal italic text-saffron-700">{occasion.highlight}</em>
          </h3>
          <p className="inv-rise mt-2 line-clamp-2 text-[0.74rem] leading-snug text-char-600 sm:text-[0.78rem]">{occasion.line}</p>
          <p className="inv-rise mt-2 whitespace-nowrap text-[0.6rem] font-bold uppercase tracking-[0.16em] text-char-400">{occasion.details.join(' · ')}</p>
          <a
            href={botLink(occasion.message)}
            target="_blank"
            rel="noreferrer"
            tabIndex={leaving ? -1 : undefined}
            className="inv-rise mt-auto inline-flex items-center gap-2 rounded-full bg-saffron-700 px-5 py-2.5 text-[0.75rem] font-bold text-white shadow-[0_12px_28px_-12px_rgb(179_89_16/0.9)] transition-colors hover:bg-char-900 sm:text-[0.8rem]"
          >
            <WhatsAppIcon className="size-4" />
            {OCCASIONS_INTRO.rsvp}
          </a>
        </div>
      </article>
    </div>
  )
}

export default InvitationCards
