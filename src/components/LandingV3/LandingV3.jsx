// Version 3, "Big Food Close-up" (white). A clean white page where very
// close, cinematic food photos do the talking. Its own 10-section structure
// (not V1/V2's), built one section at a time. Order follows what a visitor
// asks next: does the food look good (hero), is it right for my occasion,
// what's on the menu, then signature, story, banquets, events, reviews,
// booking and the visit details.
import { lazy } from 'react'
import LazySection from '../common/components/LazySection'
import { SECTION_IDS } from '../common/constants/siteInfo'
import { useSmoothScroll } from '../common/hooks/useSmoothScroll'
import HeroCloseUp from './components/HeroCloseUp'
import V3Navbar from './components/V3Navbar'

const OccasionStory = lazy(() => import('./components/OccasionStory'))
const MenuFlyover = lazy(() => import('./components/MenuFlyover'))
const SignatureSteam = lazy(() => import('./components/SignatureSteam'))
const OurStory = lazy(() => import('./components/OurStory'))
const BanquetInvite = lazy(() => import('./components/BanquetInvite'))
const WhatsOnBoard = lazy(() => import('./components/WhatsOnBoard'))
const ReviewsDrum = lazy(() => import('./components/ReviewsDrum'))
const BookingForm = lazy(() => import('./components/BookingForm'))
const VisitRoute = lazy(() => import('./components/VisitRoute'))
const V3Footer = lazy(() => import('./components/V3Footer'))

function LandingV3() {
  useSmoothScroll()

  return (
    <div className="landing-v3 font-dmsans text-ink-900">
      <V3Navbar />
      <main>
        <HeroCloseUp />
        {/* Occasions and Menu start only once the visitor scrolls (the negative
            margin needs the section to be 40px on screen): kept out of the first load. */}
        <LazySection id={SECTION_IDS.occasions} space="min-h-svh" margin="-40px 0px">
          <OccasionStory />
        </LazySection>
        <LazySection id={SECTION_IDS.menu} space="min-h-svh" margin="-40px 0px">
          <MenuFlyover />
        </LazySection>
        <LazySection id={SECTION_IDS.specials} space="min-h-svh">
          <SignatureSteam />
        </LazySection>
        <LazySection id="story" space="min-h-svh">
          <OurStory />
        </LazySection>
        <LazySection id={SECTION_IDS.banquets} space="min-h-svh">
          <BanquetInvite />
        </LazySection>
        <LazySection id="events" space="min-h-svh">
          <WhatsOnBoard />
        </LazySection>
        <LazySection id={SECTION_IDS.reviews} space="min-h-svh">
          <ReviewsDrum />
        </LazySection>
        <LazySection id="booking" space="min-h-svh">
          <BookingForm />
        </LazySection>
        <LazySection id={SECTION_IDS.contact} space="min-h-svh">
          <VisitRoute />
        </LazySection>
      </main>
      <LazySection space="min-h-[360px]">
        <V3Footer />
      </LazySection>
    </div>
  )
}

export default LandingV3
