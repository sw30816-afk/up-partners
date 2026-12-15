import Link from 'next/link'
import { Landmark, LineChart, ClipboardList, Info } from 'lucide-react'
import { SectionHeading } from './section-heading'

const ITEMS = [
  {
    icon: Landmark,
    title: '기존 대출 구조 점검',
    body: '보유 중인 대출의 금리, 만기, 상환 방식을 한눈에 정리하고 부담이 큰 부분을 함께 확인합니다.',
  },
  {
    icon: LineChart,
    title: '자금 흐름 · 상환 계획',
    body: '매출과 고정비 흐름을 바탕으로 무리 없는 상환 일정과 운영자금 계획을 세워 봅니다.',
  },
  {
    icon: ClipboardList,
    title: '금융기관 상담 전 준비',
    body: '은행 등 금융기관 상담 전에 필요한 서류와 확인할 질문을 미리 정리해 드립니다.',
  },
]

export function FinanceConsulting() {
  return (
    <section id="finance" aria-labelledby="finance-title" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="finance-title"
            eyebrow="사업자 금융 상담"
            title="대출과 자금 흐름, 한 번에 정리해 보세요"
            description="정책자금 외에도 현재 대출 구조와 자금 운용 상황을 사업자 관점에서 함께 살펴봅니다."
          />
          <Link
            href="/diagnosis"
            className="w-fit shrink-0 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-navy-foreground transition-opacity hover:opacity-90"
          >
            금융 상담 신청하기
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="lift flex flex-col gap-3 rounded-xl border border-border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-lg bg-accent">
                <Icon className="size-5 text-primary" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          업파트너스는 금융회사나 대출모집인이 아니며, 금융상품의 판매·중개·대리를 하지 않습니다. 대출 승인, 한도, 금리 조건은 각 금융기관의 심사로 결정됩니다.
        </p>
      </div>
    </section>
  )
}
