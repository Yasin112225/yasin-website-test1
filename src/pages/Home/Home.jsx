import Hero from './sections/Hero'
import CompanyIntro from './sections/CompanyIntro'
import Philosophy from './sections/Philosophy'
import FeaturedProducts from './sections/FeaturedProducts'
import PlatformsSection from './sections/PlatformsSection'
import ServicesSection from './sections/ServicesSection'
import StatsSection from './sections/StatsSection'
import InsightsSection from './sections/InsightsSection'
import CtaSection from './sections/CtaSection'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'

export default function Home() {
  const { t, isFa } = useLang()
  useDocumentMeta({
    title: isFa ? 'یاسین — فراتر از دیجیتال' : 'YASIN — Beyond Digital',
    description: t('meta.home'),
    image: '/images/hero-atmos.jpg',
  })

  return (
    <>
      <Hero />
      <CompanyIntro />
      <Philosophy />
      <FeaturedProducts />
      <PlatformsSection />
      <ServicesSection />
      <StatsSection />
      <InsightsSection />
      <CtaSection />
    </>
  )
}
