// Version 1, "Royal Ember" (dark, cinematic).
// Only the navbar and hero load up front; every section below the fold
// downloads its code and renders when the visitor scrolls near it.
import { lazy } from 'react'
import { domAnimation, LazyMotion } from 'motion/react'
import LazySection from '../common/components/LazySection'
import { SECTION_IDS } from '../common/constants/siteInfo'
import { useSmoothScroll } from '../common/hooks/useSmoothScroll'
import HeroTurningTable from './components/HeroTurningTable'
import V1Navbar from './components/V1Navbar'

const OccasionAlbum = lazy(() => import('./components/OccasionAlbum'))
const ThaliMenu = lazy(() => import('./components/ThaliMenu'))
const SignatureMenu = lazy(() => import('./components/SignatureMenu'))
const BanquetHall = lazy(() => import('./components/BanquetHall'))
const GuestBook = lazy(() => import('./components/GuestBook'))
const ReserveTable = lazy(() => import('./components/ReserveTable'))

function LandingV1() {
  useSmoothScroll()

  return (
    // LazyMotion + `m` components ship only the animation features we use.
    <LazyMotion features={domAnimation} strict>
      <V1Navbar />
      <main>
        <HeroTurningTable />
        <LazySection id={SECTION_IDS.occasions} space="min-h-[1150px] lg:h-svh lg:min-h-[620px] lg:max-h-[1000px]">
          <OccasionAlbum />
        </LazySection>
        <LazySection id={SECTION_IDS.menu} space="min-h-[1300px] lg:h-svh lg:min-h-[640px] lg:max-h-[1000px]">
          <ThaliMenu />
        </LazySection>
        <LazySection id={SECTION_IDS.specials} space="min-h-[1250px] lg:h-svh lg:min-h-[640px] lg:max-h-[1000px]">
          <SignatureMenu />
        </LazySection>
        <LazySection id={SECTION_IDS.banquets} space="min-h-[2150px] lg:min-h-[1300px]">
          <BanquetHall />
        </LazySection>
        <LazySection id={SECTION_IDS.reviews} space="min-h-[1250px] lg:h-svh lg:min-h-[640px] lg:max-h-[1000px]">
          <GuestBook />
        </LazySection>
        <LazySection id={SECTION_IDS.contact} space="min-h-[2400px] lg:min-h-[1300px]">
          <ReserveTable />
        </LazySection>
      </main>
    </LazyMotion>
  )
}

export default LandingV1
