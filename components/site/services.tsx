import Image from 'next/image'
import { Check } from 'lucide-react'
import { SectionHeading } from './section-heading'

const POLICY_FUND_ITEMS = [
  { title: '사업 현황 진단', body: '매출 추이, 업력, 업종, 기존 대출 및 신용 상황을 함께 정리합니다.' },
  { title: '검토 가능한 자금 방향 안내', body: '공고된 정책자금 중 현재 상황에서 살펴볼 만한 유형과 준비 순서를 안내합니다.' },
  { title: '신청 준비 체크리스트', body: '필요 서류, 사업계획 정리 포인트, 일정 등 준비 항목을 정리해 드립니다.' },
  { title: '보완 방향 제안', body: '지금 당장 어렵다면 무엇을 개선해야 다음 기회를 준비할 수 있는지 함께 찾습니다.' },
]

const GROWTH_ITEMS = [
  '분기별 사업 현황 점검과 재무 흐름 리뷰',
  '매출 구조·비용 구조 개선 방향 논의',
  '연간 정책자금·지원사업 공고 일정 정리',
  '기업인증 준비 시점과 우선순위 설계',
]

export function PolicyFundService() {
  return (
    <section id="policy-fund" aria-labelledby="policy-fund-title" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="policy-fund-title"
          eyebrow="정책자금 컨설팅"
          title="신청 전, 현재 상황에서 준비할 수 있는 자금을 함께 살펴봅니다"
          description="자금 신청 가능 여부는 각 시행기관의 심사로 결정됩니다. 업파트너스는 그 전 단계에서 현황을 정리하고 준비 방향을 함께 설계합니다."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {POLICY_FUND_ITEMS.map((item, i) => (
            <li key={item.title} className="lift flex gap-5 rounded-xl border border-border p-6">
              <span className="text-sm font-bold text-primary tabular-nums">STEP {i + 1}</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function GrowthConsulting() {
  return (
    <section id="growth" aria-labelledby="growth-title" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src="/images/consulting-desk.png"
            alt="사업주와 컨설턴트가 재무 자료를 함께 검토하는 모습"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="growth-title"
            eyebrow="1년 사업 성장 컨설팅"
            title="한 번의 자금이 아니라, 1년의 성장 흐름을 함께 관리합니다"
            description="자금 확보 이후에도 사업이 안정적으로 성장할 수 있도록 1년 동안 정기적으로 현황을 점검하고 다음 단계를 준비합니다."
          />
          <ul className="flex flex-col gap-3">
            {GROWTH_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-lg bg-card px-4 py-3.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
