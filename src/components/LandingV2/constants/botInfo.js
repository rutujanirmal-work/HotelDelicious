import { SITE } from '../../common/constants/siteInfo'

// Every booking button on Version 2 opens a WhatsApp chat with Auto Appy's
// official number (the same one Version 1 uses, from siteInfo) and sends
// "Hi". Calls and mail use SITE.phoneHref and SITE.email the same way.
export const BOT_GREETING = 'Hi'
export const botLink = (message = BOT_GREETING) => `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`
