// Version 2, "Fresh Kitchen" (white). A live demo page: every booking button
// opens the Hotel Delicious WhatsApp bot, so a client can try the real
// automation on their own phone. Same section order as Version 1, each shown
// in a new way. Built section by section, starting with the hero.
import { lazy } from 'react'
import LazySection from '../common/components/LazySection'
import { SECTION_IDS } from '../common/constants/siteInfo'
import { useSmoothScroll } from '../common/hooks/useSmoothScroll'
import HeroFlyingDish from './components/HeroFlyingDish'
import V2Navbar from './components/V2Navbar'
import WhatsAppBotButton from './components/WhatsAppBotButton'

const InvitationCards = lazy(() => import('./components/InvitationCards'))
const MenuShowcase = lazy(() => import('./components/MenuShowcase'))
const SignatureSpotlight = lazy(() => import('./components/SignatureSpotlight'))
const BanquetBento = lazy(() => import('./components/BanquetBento'))
const ReviewWall = lazy(() => import('./components/ReviewWall'))
const ClosingBanner = lazy(() => import('./components/ClosingBanner'))

function LandingV2() {
  useSmoothScroll()

  return (
    <div className="landing-v2 font-manrope text-char-900">
      <V2Navbar />
      <main>
        <HeroFlyingDish />
        <LazySection id={SECTION_IDS.occasions} space="min-h-[1300px] lg:min-h-[860px]">
          <InvitationCards />
        </LazySection>
        <LazySection id={SECTION_IDS.menu} space="min-h-[1100px] lg:min-h-[760px]">
          <MenuShowcase />
        </LazySection>
        <LazySection id={SECTION_IDS.specials} space="min-h-[950px] lg:min-h-[660px]">
          <SignatureSpotlight />
        </LazySection>
        <LazySection id={SECTION_IDS.banquets} space="min-h-[1200px] lg:min-h-[640px]">
          <BanquetBento />
        </LazySection>
        <LazySection id={SECTION_IDS.reviews} space="min-h-[1000px] lg:min-h-[620px]">
          <ReviewWall />
        </LazySection>
      </main>
      <LazySection id={SECTION_IDS.contact} space="min-h-[1350px] lg:min-h-[840px]">
        <ClosingBanner />
      </LazySection>
      <WhatsAppBotButton />
    </div>
  )
}

export default LandingV2
