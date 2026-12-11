import { useEffect, useRef, useState } from 'react'
import { StarIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE } from '../../common/constants/siteInfo'
import { botLink } from '../constants/botInfo'
import { REVIEWS, REVIEWS_INTRO, SCORE_BARS } from '../constants/reviewsContent'

// Seconds a column takes to scroll past one review
const SECONDS_PER_REVIEW = 7

// V2 section 6, "Review wall". The score on the left; on the right the
// reviews drift upwards in two columns (one on phones), the second a little
// slower so the cards never line up. Hovering a column holds it. Motion is
// CSS (.rv-* in index.css) and only runs while the section is on screen.
function ReviewWall() {
  const section = useRef(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { rootMargin: '80px 0px' })
    io.observe(section.current)
    return () => io.disconnect()
  }, [])

  const left = REVIEWS.filter((_, i) => i % 2 === 0)
  const right = REVIEWS.filter((_, i) => i % 2 === 1)

  return (
    <section
      ref={section}
      id={SECTION_IDS.reviews}
      aria-labelledby="reviews-title"
      className={`bg-white py-16 lg:py-14 ${live ? 'rv-live' : ''}`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[340px_1fr] lg:items-center lg:gap-14">
        {/* The score */}
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.3em] text-saffron-700 sm:text-xs">{REVIEWS_INTRO.eyebrow}</p>
          <h2 id="reviews-title" className="mt-2 font-fraunces text-[1.7rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.1rem]">
            {REVIEWS_INTRO.title} <em className="font-normal italic text-saffron-700">{REVIEWS_INTRO.highlight}</em>
          </h2>

          <div className="mt-6 rounded-[1.5rem] border border-paper-200 bg-paper-50 p-5">
            <div className="flex items-end gap-4">
              <p className="font-fraunces text-6xl font-semibold leading-none tracking-tight">{SITE.rating}</p>
              <div className="pb-1">
                <Stars count={5} className="size-4" />
                <p className="mt-1 text-xs font-bold text-char-600">{REVIEWS_INTRO.from}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-1.5" aria-label="Reviews by star rating">
              {SCORE_BARS.map((b) => (
                <li key={b.stars} className="flex items-center gap-3 text-xs font-bold text-char-600">
                  <span className="w-3 tabular-nums">{b.stars}</span>
                  <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-paper-200">
                    <span className="rv-bar absolute inset-y-0 left-0 rounded-full bg-saffron-500" style={{ width: `${b.share}%` }} />
                  </span>
                  <span className="w-8 text-right tabular-nums text-char-400">{b.share}%</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={botLink(REVIEWS_INTRO.bookMessage)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-saffron-700 px-4 py-2.5 text-[0.8rem] font-bold text-white transition-colors hover:bg-char-900"
            >
              <WhatsAppIcon className="size-3.5" />
              {REVIEWS_INTRO.book}
            </a>
            <a
              href={botLink(REVIEWS_INTRO.writeMessage)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-char-900/15 px-4 py-2.5 text-[0.8rem] font-bold text-char-900 transition-colors hover:border-saffron-700 hover:text-saffron-700"
            >
              {REVIEWS_INTRO.write}
            </a>
          </div>
        </div>

        {/* The wall */}
        <div className="rv-wall grid h-[440px] gap-3 sm:h-[480px] lg:h-[min(520px,calc(100svh-200px))] lg:grid-cols-2">
          <Column reviews={REVIEWS} className="lg:hidden" />
          <Column reviews={left} className="hidden lg:block" />
          <Column reviews={right} className="hidden lg:block" slow />
        </div>
      </div>
    </section>
  )
}

// One column: the reviews twice over, sliding up by half its height
// forever, so it loops without a seam. The copy is hidden from screen readers.
function Column({ reviews, className, slow = false }) {
  return (
    <div className={`rv-col overflow-hidden ${className}`}>
      <div className="rv-track" style={{ '--rv-time': `${reviews.length * SECONDS_PER_REVIEW * (slow ? 1.25 : 1)}s` }}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="space-y-3 pb-3" aria-hidden={copy === 1}>
            {reviews.map((r) => (
              <li key={r.name}>
                <Card review={r} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

function Card({ review }) {
  return (
    <article className="rounded-[1.25rem] border border-paper-200 bg-paper-50 p-4 sm:p-5">
      <header className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-saffron-300/30 font-fraunces text-sm font-semibold text-saffron-700">
          {review.name[0]}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{review.name}</p>
          <p className="text-[0.7rem] text-char-400">{review.when}</p>
        </div>
        <span className="shrink-0 rounded-full bg-paper-100 px-2.5 py-1 text-[0.62rem] font-bold text-leaf-700">{review.tag}</span>
      </header>
      <Stars count={review.stars} className="mt-3 size-3.5" />
      <p className="mt-2 text-[0.85rem] leading-relaxed text-char-600">{review.text}</p>
    </article>
  )
}

function Stars({ count, className }) {
  return (
    <p className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={`${className} ${i < count ? 'text-saffron-500' : 'text-paper-200'}`} />
      ))}
    </p>
  )
}

export default ReviewWall
