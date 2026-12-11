import { useEffect, useRef, useState } from 'react'
import DietMark from '../../common/components/DietMark'
import { PhoneIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE } from '../../common/constants/siteInfo'
import { botLink } from '../constants/botInfo'
import { SPECIALS, SPECIALS_INTRO, SPOTLIGHT_SIZES, SPOTLIGHT_STEP_MS } from '../constants/specialsContent'

const pad = (n) => String(n + 1).padStart(2, '0')

// V2 section 4, "Spotlight". A dark stage: the signature dishes are
// listed large on the left; the chosen one opens with its story and buttons,
// and lights up on the right. On wide screens it moves to the next dish
// every few seconds while on screen; it holds while the pointer is on the
// list and carries on when it leaves.
function SignatureSpotlight() {
  const section = useRef(null)
  const [index, setIndex] = useState(0)
  const [live, setLive] = useState(false)
  // Walks on its own only on wide screens: on phones the chosen dish opens
  // inside the list, and moving it on its own would shift the page.
  const [wide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches)
  const [holding, setHolding] = useState(false)
  const auto = wide && !holding

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { threshold: 0.35 })
    io.observe(section.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!live || !auto) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % SPECIALS.length), SPOTLIGHT_STEP_MS)
    return () => clearTimeout(id)
  }, [live, auto, index])


  return (
    <section
      ref={section}
      id={SECTION_IDS.specials}
      aria-labelledby="specials-title"
      className="spot relative overflow-hidden bg-char-900 py-16 text-paper-50 lg:py-14"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14">
        {/* The list */}
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.3em] text-saffron-300 sm:text-xs">{SPECIALS_INTRO.eyebrow}</p>
          <h2 id="specials-title" className="mt-2 font-fraunces text-[1.7rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.1rem]">
            {SPECIALS_INTRO.title} <em className="font-normal italic text-saffron-300">{SPECIALS_INTRO.highlight}</em>
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-paper-50/60">{SPECIALS_INTRO.line}</p>

          <ol className="mt-6 border-t border-paper-50/10" onPointerEnter={(e) => e.pointerType === 'mouse' && setHolding(true)} onPointerLeave={() => setHolding(false)}>
            {SPECIALS.map((d, i) => (
              <li key={d.id} className="relative border-b border-paper-50/10">
                <button
                  type="button"
                  aria-expanded={i === index}
                  onClick={() => setIndex(i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setIndex(i)}
                  className={`flex w-full items-baseline gap-4 py-3 text-left transition-colors sm:gap-5 ${
                    i === index ? 'text-paper-50' : 'text-paper-50/35 hover:text-paper-50/70'
                  }`}
                >
                  <span className={`w-6 shrink-0 text-xs font-bold tabular-nums ${i === index ? 'text-saffron-300' : ''}`}>{pad(i)}</span>
                  <span className="font-fraunces text-[1.3rem] font-medium leading-tight tracking-tight sm:text-[1.75rem]">{d.name}</span>
                </button>
                {i === index && (
                  <div className="spot-copy pb-4 pl-10 sm:pl-11">
                    <Photo dish={d} className="mb-4 aspect-[4/3] w-full rounded-[1.25rem] object-cover object-[center_62%] lg:hidden" sizes="92vw" />
                    <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.22em] text-saffron-300">
                      <DietMark nonVeg={d.nonVeg} />
                      {d.fact}
                    </p>
                    <p className="mt-1.5 max-w-md text-[0.85rem] leading-relaxed text-paper-50/70">{d.line}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={SITE.phoneHref}
                        className="inline-flex items-center gap-2 rounded-full bg-paper-50 px-4 py-2 text-[0.8rem] font-bold text-char-900 transition-colors hover:bg-saffron-300"
                      >
                        <PhoneIcon className="size-3.5" />
                        {SPECIALS_INTRO.call}
                      </a>
                      <a
                        href={botLink(SPECIALS_INTRO.message(d.name))}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-[0.8rem] font-bold text-white transition-opacity hover:opacity-90"
                      >
                        <WhatsAppIcon className="size-3.5" />
                        {SPECIALS_INTRO.whatsapp}
                      </a>
                    </div>
                  </div>
                )}
                {i === index && auto && live && (
                  <span key={index} aria-hidden="true" className="spot-timer absolute inset-x-0 -bottom-px h-px bg-saffron-300" style={{ '--spot-ms': `${SPOTLIGHT_STEP_MS}ms` }} />
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* The lit dish (desktop; on phones the photo opens inside the list) */}
        <div aria-hidden="true" className="spot-frame relative hidden aspect-[4/5] w-[min(380px,calc((100svh-150px)*0.8))] overflow-hidden rounded-[1.75rem] bg-char-600/20 lg:block">
          {SPECIALS.map((d, i) => (
            <Photo key={d.id} dish={d} sizes={SPOTLIGHT_SIZES} className={`spot-photo absolute inset-0 size-full object-cover ${i === index ? 'is-on' : ''}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Photo({ dish, className, sizes }) {
  if (!dish.photo) return null
  return (
    <img
      src={dish.photo.src}
      srcSet={dish.photo.srcSet}
      sizes={sizes}
      alt={dish.name}
      width="800"
      height="1000"
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}

export default SignatureSpotlight
