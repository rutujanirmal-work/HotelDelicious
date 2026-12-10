import { AnimatePresence, m } from 'motion/react'
import { DISHES } from '../constants/heroContent'

const EASE = [0.22, 1, 0.36, 1]
const pad = (n) => String(n).padStart(2, '0')

// The story of the dish in the spotlight. Swaps with a soft rise each time
// the table brings a new dish forward.
function DishStory({ front }) {
  const item = DISHES[front]

  return (
    <div className="relative min-h-[10.5rem] sm:min-h-[14rem] short:sm:min-h-[11.5rem]" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <m.article
          key={item.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <p className="flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-label text-brass-500 sm:text-xs">
            <span className="text-cream-300">
              {pad(front + 1)} / {pad(DISHES.length)}
            </span>
            <span className="h-px w-8 bg-brass-500/50" />
            {item.tag}
          </p>

          <h2 className="mt-3 font-display text-3xl font-medium leading-[1.05] text-cream-50 sm:mt-4 sm:text-5xl">
            {item.name} <em className="font-normal italic text-brass-300">{item.highlight}</em>
          </h2>

          <p className="mt-3 line-clamp-2 max-w-md text-sm font-light leading-relaxed text-cream-300 sm:mt-4 sm:line-clamp-none sm:text-base short:sm:line-clamp-2">
            {item.line}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-5 sm:gap-x-4">
            <span className="font-display text-2xl text-brass-300 sm:text-3xl">
              {/* ₹ from the system font: Cormorant only has it in its extra
                  latin-ext file, which would cost a 30 KB download. */}
              <span className="mr-0.5 font-[system-ui] text-[0.8em]">₹</span>
              {item.price.replace('₹', '')}
            </span>
            <ul className="flex flex-wrap gap-1.5 sm:gap-2">
              {item.facts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-night-700 bg-night-900/60 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.14em] text-cream-300 last:hidden sm:px-3 sm:text-[0.65rem] sm:tracking-[0.16em] sm:last:block"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </m.article>
      </AnimatePresence>
    </div>
  )
}

export default DishStory
