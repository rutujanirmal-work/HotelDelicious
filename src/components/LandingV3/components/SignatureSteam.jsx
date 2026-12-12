import { useEffect, useRef, useState } from 'react'
import { PhoneIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { DISH_TYPES } from '../constants/heroContent'
import { PHOTO_RATIO, SIGNATURE_INTRO, SIGNATURE_SIZES, SIGNATURE_STEP_MS, SIGNATURES } from '../constants/signatureContent'
import { createSteam } from './steamGl'

const COUNT = SIGNATURES.length
const FOG_IN_MS = 650
const FOG_OUT_MS = 1100
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

// Where the dish sits inside the frame, given the photo is drawn with
// object-fit: cover at horizontal position `px`. Returns 0..1 with y up,
// as the steam shader wants it.
function steamOrigin(frame, spot, px) {
  const w = frame.clientWidth
  const h = frame.clientHeight
  const scale = Math.max(w / PHOTO_RATIO, h)
  const pw = scale * PHOTO_RATIO
  const ph = scale
  const left = (w - pw) * px
  const top = (h - ph) / 2
  return [(left + spot.x * pw) / w, 1 - (top + spot.y * ph) / h]
}

// "Signature": the four dishes the restaurant is known for, one at a time,
// big, with live steam rising from the plate (WebGL, steamGl.js) that leans
// toward the pointer. To change dish, a white mist rolls over the frame and
// clears on the next one. Plays while on screen; holds under the pointer.
function SignatureSteam() {
  const ref = useRef(null)
  const frameRef = useRef(null)
  const canvasRef = useRef(null)
  const steamRef = useRef(null)
  const [step, setStep] = useState(0) // the dish asked for
  const [shown, setShown] = useState(0) // the dish on screen (changes under the mist)
  const [inView, setInView] = useState(false)
  const [holding, setHolding] = useState(false)
  const playing = inView && !holding

  // Start the steam once; run it only while on screen.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    steamRef.current = createSteam(canvasRef.current)
    return () => steamRef.current?.destroy()
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    steamRef.current?.set({ running: inView })
  }, [inView])

  // Keep the steam over the dish on screen.
  useEffect(() => {
    const place = () => {
      const steam = steamRef.current
      if (!steam || !frameRef.current) return
      const px = window.matchMedia('(min-width: 1024px)').matches ? 0.5 : 0.78
      const spot = SIGNATURES[shown].steam
      if (!spot) {
        steam.set({ origin: [0.5, -2], lean: [0.5, 0.95] }) // no steam: rise from far below the frame
        return
      }
      const origin = steamOrigin(frameRef.current, spot, px)
      steam.set({ origin, lean: [origin[0], 0.95] })
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [shown])

  // Next dish every few seconds.
  useEffect(() => {
    if (!playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setStep((s) => (s + 1) % COUNT), SIGNATURE_STEP_MS)
    return () => clearTimeout(timer)
  }, [step, playing])

  // Change dish under a rolling mist.
  useEffect(() => {
    if (step === shown) return
    const steam = steamRef.current
    if (!steam) {
      setShown(step)
      return
    }
    let frame = 0
    let swapped = false
    const start = performance.now()
    const tick = (now) => {
      const t = now - start
      if (t < FOG_IN_MS) {
        steam.set({ fog: ease(t / FOG_IN_MS) })
      } else {
        if (!swapped) {
          swapped = true
          setShown(step)
        }
        const k = Math.min(1, (t - FOG_IN_MS) / FOG_OUT_MS)
        steam.set({ fog: 1 - ease(k) })
        if (k >= 1) return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      steam.set({ fog: 0 })
    }
  }, [step, shown])

  const lean = (event) => {
    const box = frameRef.current.getBoundingClientRect()
    steamRef.current?.set({ lean: [(event.clientX - box.left) / box.width, 1 - (event.clientY - box.top) / box.height] })
  }
  const hold = (on) => (event) => event.pointerType === 'mouse' && setHolding(on)

  const item = SIGNATURES[shown]

  return (
    <section
      id={SECTION_IDS.specials}
      ref={ref}
      aria-labelledby="signature-title"
      onPointerEnter={hold(true)}
      onPointerLeave={hold(false)}
      className="flex flex-col items-center justify-center bg-white px-5 pb-10 pt-[64px] sm:px-8 lg:min-h-svh lg:pb-10 lg:pt-[88px]"
    >
      <div className="sg-layout w-full">
        {/* Heading and the four dishes */}
        <header className="flex flex-col items-center gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-chilli-700">{SIGNATURE_INTRO.eyebrow}</p>
            <h2
              id="signature-title"
              className="mt-2 font-playfair text-[clamp(1.55rem,2.6vw,2.6rem)] font-medium leading-[1.06] tracking-[-0.015em] text-ink-900 lg:mt-3"
            >
              {SIGNATURE_INTRO.title} <em className="font-normal italic text-chilli-500">{SIGNATURE_INTRO.highlight}</em>
            </h2>
          </div>
          <ol className="sg-tabs flex gap-3.5 sm:gap-5 lg:gap-8" style={{ '--step': `${SIGNATURE_STEP_MS}ms` }}>
            {SIGNATURES.map((d, i) => {
              const on = i === step
              return (
                <li key={d.id}>
                  <button type="button" onClick={() => setStep(i)} aria-pressed={on} className={`sg-tab ${on ? 'is-on' : ''}`}>
                    <span className="block text-[10.5px] font-bold tracking-[0.16em] text-ink-400">0{i + 1}</span>
                    <span className="mt-0.5 block whitespace-nowrap text-[12px] font-semibold sm:text-[12.5px] lg:text-[14px]">{d.name}</span>
                    <span aria-hidden="true" className="sg-tab-bar">
                      {on && <span className={playing ? 'is-running' : ''} />}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </header>

        {/* The dish, with steam */}
        <div ref={frameRef} className="sg-frame" onPointerMove={lean}>
          {SIGNATURES.map((d, i) => (
            <img
              key={d.id}
              src={d.photo.src}
              srcSet={d.photo.srcSet}
              sizes={SIGNATURE_SIZES}
              width="1536"
              height="1024"
              alt={i === shown ? d.name : ''}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`sg-photo ${i === shown ? 'is-on' : ''}`}
            />
          ))}
          <canvas ref={canvasRef} aria-hidden="true" className="sg-steam" />

          {/* The story, on the marble (below the photo on phones) */}
          <div aria-live="polite" className="sg-info">
            <div key={item.id} className="mn-info">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ink-600">
                <span className="size-2 rounded-full" style={{ backgroundColor: DISH_TYPES[item.type].color }} />
                {DISH_TYPES[item.type].label}
              </p>
              <h3 className="mt-2 font-playfair text-[1.9rem] font-medium leading-none tracking-[-0.01em] text-ink-900 lg:mt-3 lg:text-[clamp(2.4rem,3.6vw,3.6rem)]">
                {item.name}
              </h3>
              <p className="mt-3 max-w-[420px] text-[14px] leading-relaxed text-ink-600 lg:mt-4 lg:text-[16px]">{item.story}</p>
              <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1.5 lg:justify-start">
                {item.notes.map((note) => (
                  <li key={note} className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-900 lg:text-[13.5px]">
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 text-chilli-500">
                      <path d="M3.5 8.4l2.8 2.8 6.2-6.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {note}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-center gap-2.5 lg:mt-7 lg:justify-start">
                <a
                  href={whatsappLink(SIGNATURE_INTRO.message(item.name, item.price))}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-ink-900 pl-1.5 pr-5 text-sm font-semibold text-white transition-colors hover:bg-ink-600 sm:pr-6"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-whatsapp">
                    <WhatsAppIcon className="size-[18px]" />
                  </span>
                  {SIGNATURE_INTRO.order(item.name)} · ₹{item.price}
                </a>
                <a
                  href={SITE.phoneHref}
                  aria-label={`Call ${SITE.name}`}
                  className="inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-snow-100 pl-1.5 pr-1.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-snow-200 sm:pr-6"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-chilli-500 text-white">
                    <PhoneIcon className="size-4" />
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    {SIGNATURE_INTRO.call}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignatureSteam
