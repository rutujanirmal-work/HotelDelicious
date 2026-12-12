import { useEffect, useRef, useState } from 'react'
import { STORY_CHAPTERS, STORY_INTRO, STORY_SIZES } from '../constants/storyContent'

const COUNT = STORY_CHAPTERS.length
const STEP_MS = 2000 // each year stays this long before its page turns

// "Our story", told by night like an old film, in the founder's own words.
// Every two seconds the photo fades into the next year's, beside what
// Raghav remembers of it. A timeline of the years runs along the bottom; it plays only while
// in view, pauses while a mouse rests on the photo, and loops.
function OurStory() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [hold, setHold] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const go = (index) => {
    setActive(index)
  }

  // The next photo comes STEP_MS after the last change.
  useEffect(() => {
    if (!inView || hold) return
    const id = setTimeout(() => {
      setActive((active + 1) % COUNT)
    }, STEP_MS)
    return () => clearTimeout(id)
  }, [active, inView, hold])

  const item = STORY_CHAPTERS[active]

  return (
    <section
      id="story"
      ref={ref}
      aria-labelledby="story-title"
      className="st-night relative"
    >
      <div className="relative flex items-center justify-center overflow-hidden px-5 pb-10 pt-[72px] sm:px-8 lg:min-h-svh lg:pb-10 lg:pt-[88px]">
        <div className="st-layout w-full">
          <header className="st-head">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-saffron-300">{STORY_INTRO.eyebrow}</p>
            <h2
              id="story-title"
              className="mt-2 font-playfair text-[clamp(1.55rem,2.6vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.015em] text-white lg:mt-3"
            >
              {STORY_INTRO.title} <em className="font-normal italic text-saffron-300 lg:block">{STORY_INTRO.highlight}</em>
            </h2>
          </header>

          {/* The photos, one shown at a time */}
          <div
            className="st-frame"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
            onPointerLeave={() => setHold(false)}
          >
            {STORY_CHAPTERS.map((c, i) => (
              <img
                key={c.id}
                src={c.photo.src}
                srcSet={c.photo.srcSet}
                sizes={STORY_SIZES}
                width="1536"
                height="1024"
                alt={i === active ? `${c.title}, ${c.year}` : ''}
                loading="lazy"
                decoding="async"
                className={`st-photo ${i === active ? 'is-on' : ''}`}
              />
            ))}
          </div>

          {/* What Raghav remembers of that year */}
          <div key={item.id} aria-live="polite" className="st-text">
            <p className="st-year font-playfair">{item.year}</p>
            <h3 className="st-title font-playfair">{item.title}</h3>
            <blockquote className="st-quote font-playfair">{item.line}</blockquote>
            <p className="st-by">
              <span className="font-playfair italic text-white/90">{STORY_INTRO.founder}</span> · {STORY_INTRO.role}
            </p>
          </div>

          {/* The years, filled up to the one on screen */}
          <nav aria-label="Years of our story" className="st-time" style={{ '--p': active / (COUNT - 1) }}>
            <span className="st-time-line" aria-hidden="true" />
            {STORY_CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`${c.year}: ${c.title}`}
                aria-current={i === active ? 'step' : undefined}
                className={`st-tick ${i === active ? 'is-on' : ''} ${i < active ? 'is-past' : ''}`}
              >
                <span className="st-dot" aria-hidden="true" />
                <span className="st-tick-year">{c.year}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}

export default OurStory
