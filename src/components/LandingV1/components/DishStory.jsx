import { AnimatePresence, m } from 'motion/react'
import { WhatsAppIcon } from '../../common/components/Icons'
import { SITE, whatsappLink } from '../../common/constants/siteInfo'
import { DISHES } from '../constants/heroContent'

const EASE = [0.22, 1, 0.36, 1]
const pad = (n) => String(n).padStart(2, '0')

// The label of the dish in the spotlight, pinned right beside the plate so
// the name and price are read where the eye already is. Placed by the
// .turning-tag CSS in index.css: to the left of the dish on wide screens
// (with a short brass line to the plate), above it everywhere else. Swaps
// with a soft rise each time the table brings a new dish forward. Its
// WhatsApp button books a table with this dish named in the message.
function DishStory({ front }) {
  const item = DISHES[front]

  return (
    <div className="turning-tag" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <m.article
          key={item.id}
          className="turning-tag-card"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <p className="flex items-center gap-2 whitespace-nowrap text-[0.6rem] font-medium uppercase tracking-[0.2em] text-brass-500">
            <span className="text-cream-300">
              {pad(front + 1)} / {pad(DISHES.length)}
            </span>
            <span className="h-px w-4 shrink-0 bg-brass-500/50" />
            {item.tag}
          </p>

          <h2 className="mt-1.5 font-display text-[1.6rem] font-medium leading-[1.02] text-cream-50 lg:text-[1.85rem]">
            {item.name} <em className="font-normal italic text-brass-300">{item.highlight}</em>
          </h2>

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <p className="font-display text-[1.7rem] leading-none text-brass-300">
              {/* ₹ from the system font: Cormorant only has it in its extra
                  latin-ext file, which would cost a 30 KB download. */}
              <span className="mr-0.5 font-[system-ui] text-[0.8em]">₹</span>
              {item.price.replace('₹', '')}
            </p>
            <a
              href={whatsappLink(`Hi ${SITE.name}, I'd like to book a table and have the ${item.name} ${item.highlight} (${item.price}).`)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Book on WhatsApp for the ${item.name} ${item.highlight}`}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-brass-500/50 bg-transparent pl-2.5 pr-3.5 text-xs font-semibold tracking-wide text-brass-300 transition-colors hover:border-brass-300 hover:text-brass-100"
            >
              <WhatsAppIcon className="size-4 text-whatsapp" />
              Book
            </a>
          </div>
          <p className="mt-2 text-[0.6rem] uppercase tracking-[0.14em] text-cream-300">{item.facts.join(' · ')}</p>
        </m.article>
      </AnimatePresence>
    </div>
  )
}

export default DishStory
