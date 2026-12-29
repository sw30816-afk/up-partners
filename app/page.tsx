import { SiteHeader } from '@/components/site/site-header'
import { EventBanner } from '@/components/site/event-banner'
import { Hero } from '@/components/site/hero'
import { PainPoints } from '@/components/site/pain-points'
import { PolicyFundService, GrowthConsulting } from '@/components/site/services'
import { FinanceConsulting } from '@/components/site/finance-consulting'
import { Certification } from '@/components/site/certification'
import { Team } from '@/components/site/team'
import { Process } from '@/components/site/process'
import { Pricing } from '@/components/site/pricing'
import { Faq } from '@/components/site/faq'
import { CtaBanner } from '@/components/site/cta-banner'
import { SiteFooter } from '@/components/site/site-footer'
import { JsonLd } from '@/components/site/json-ld'
import { faqSchema } from '@/lib/schema'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <EventBanner />
        <Hero />
        <PainPoints />
        <PolicyFundService />
        <FinanceConsulting />
        <GrowthConsulting />
        <Certification />
        <Team />
        <Process />
        <Pricing />
        <Faq />
        <CtaBanner />
      </main>
      <SiteFooter />
      <JsonLd data={faqSchema()} />
    </>
  )
}
