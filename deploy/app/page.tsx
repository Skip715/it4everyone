import Opener from '@/components/Opener'
import Hero from '@/components/Hero'
import { TrustBar } from '@/components/TrustBar'
import AboutCollage from '@/components/AboutCollage'
import ProductGrid from '@/components/ProductGrid'
import CrmSection from '@/components/CrmSection'
import ServicesSection from '@/components/ServicesSection'
import StatsBand from '@/components/StatsBand'
import WhyUsSection from '@/components/WhyUsSection'
import B2BSection from '@/components/B2BSection'
import ContactSection from '@/components/ContactSection'
import HomeMotion from '@/components/HomeMotion'

export default function Home() {
  return (
    <>
      <div className="rd">
        <Opener />
        <Hero />
        <TrustBar />
        <AboutCollage />
      </div>
      <ProductGrid />
      <div className="rd">
        <CrmSection />
        <ServicesSection />
        <StatsBand />
        <WhyUsSection />
        <B2BSection />
      </div>
      <ContactSection />
      <HomeMotion />
    </>
  )
}
