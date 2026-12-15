import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/site/hero'
import { Reveal } from '@/components/site/reveal'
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
        <Hero />
        <Reveal>
          <PainPoints />
        </Reveal>
        <Reveal>
          <PolicyFundService />
        </Reveal>
        <Reveal>
          <FinanceConsulting />
        </Reveal>
        <Reveal>
          <GrowthConsulting />
        </Reveal>
        <Reveal>
          <Certification />
        </Reveal>
        <Reveal>
          <Team />
        </Reveal>
        <Reveal>
          <Process />
        </Reveal>
        <Reveal>
          <Pricing />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
        <Reveal>
          <CtaBanner />
        </Reveal>
      </main>
      <SiteFooter />
      <JsonLd data={faqSchema()} />
    </>
  )
}
