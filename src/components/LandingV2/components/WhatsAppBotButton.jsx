import { WhatsAppIcon } from '../../common/components/Icons'
import { botLink } from '../constants/botInfo'

// Always-visible WhatsApp button (bottom-right) that opens the booking bot.
// Only the icon shows; the bot's number lives in the link, never on the page.
function WhatsAppBotButton() {
  return (
    <a
      href={botLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Hotel Delicious on WhatsApp to book a table"
      className="group fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] transition-transform hover:scale-105 sm:bottom-7 sm:right-7 sm:size-16"
    >
      <span className="absolute inset-0 rounded-full ring-4 ring-whatsapp/25" aria-hidden="true" />
      <WhatsAppIcon className="size-7 sm:size-8" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-char-900 px-3 py-1.5 text-xs font-bold text-white opacity-0 transition-opacity group-hover:opacity-100 sm:block">
        Book on WhatsApp
      </span>
    </a>
  )
}

export default WhatsAppBotButton
