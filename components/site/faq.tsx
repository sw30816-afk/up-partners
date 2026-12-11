import { ChevronDown } from 'lucide-react'
import { FAQS } from '@/lib/faq'
import { SectionHeading } from './section-heading'

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="자주 묻는 질문" />
        <ul className="flex flex-col gap-3">
          {FAQS.map((item) => (
            <li key={item.q}>
              <details className="group rounded-xl border border-border px-5 open:bg-secondary">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown
                    className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
