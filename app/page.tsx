import { SmoothScroll } from '@/components/smooth-scroll'
import { CustomCursor } from '@/components/custom-cursor'
import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Experience } from '@/components/experience'
import { MenuSection } from '@/components/menu-section'
import { GallerySection } from '@/components/gallery-section'
import { WhySection } from '@/components/why-section'
import { Testimonials } from '@/components/testimonials'
import { Reservation } from '@/components/reservation'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <SiteNav />
      <main>
        <Hero />
        <Experience />
        <MenuSection />
        <GallerySection />
        <WhySection />
        <Testimonials />
        <Reservation />
      </main>
      <SiteFooter />
    </SmoothScroll>
  )
}
