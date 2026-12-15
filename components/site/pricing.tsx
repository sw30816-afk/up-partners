import Link from 'next/link'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

const PLANS = [
  {
    name: '정책자금 컨설팅',
    unit: '1회 진행',
    description: '현재 상황에서 준비할 수 있는 정책자금 방향을 확인하고 싶은 사업주',
    features: ['사업 현황 진단', '검토 가능한 자금 방향 안내', '신청 준비 체크리스트 제공', '보완 방향 제안'],
    featured: false,
  },
  {
    name: '1년 사업 성장 컨설팅',
    unit: '1년 진행',
    description: '자금 준비와 함께 1년간 사업 성장 흐름을 관리하고 싶은 사업주',
    features: [
      '정책자금 컨설팅 내용 포함',
      '분기별 사업 현황 점검',
      '연간 지원사업 공고 일정 정리',
      '기업인증 준비 우선순위 설계',
    ],
    featured: true,
  },
]

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="pricing-title"
          eyebrow="서비스 범위 안내"
          title="필요한 범위만, 사전진단 후 맞춤 안내"
          description="사전진단과 첫 상담은 무료입니다. 진행 범위와 비용은 1차 상담에서 사업 조건을 확인한 뒤 범위별로 안내드립니다."
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={cn(
                'lift flex flex-col gap-6 rounded-2xl p-7 md:p-8',
                plan.featured ? 'bg-navy text-navy-foreground' : 'border border-border bg-card',
              )}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  {plan.featured ? (
                    <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                      연간 관리
                    </span>
                  ) : null}
                </div>
                <p className={cn('text-sm leading-relaxed', plan.featured ? 'text-navy-foreground/70' : 'text-muted-foreground')}>
                  {plan.description}
                </p>
              </div>
              <div
                className={cn(
                  'rounded-lg border border-dashed px-4 py-3.5',
                  plan.featured ? 'border-navy-foreground/25' : 'border-border',
                )}
              >
                <p className={cn('text-xs font-semibold', plan.featured ? 'text-navy-foreground/60' : 'text-muted-foreground')}>
                  진행 방식
                </p>
                <p className="mt-1 text-sm font-medium">{plan.unit}</p>
                <p className={cn('mt-1 text-xs leading-relaxed', plan.featured ? 'text-navy-foreground/60' : 'text-muted-foreground')}>
                  비용은 사전진단 후 상담 시 범위별 맞춤 안내 (상담 시 서면 고지)
                </p>
              </div>
              <ul className="flex flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={cn('mt-0.5 size-4 shrink-0', plan.featured ? 'text-primary-foreground' : 'text-primary')}
                      aria-hidden="true"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/diagnosis"
                className={cn(
                  'mt-auto flex items-center justify-center rounded-lg py-3.5 text-sm font-semibold transition-opacity hover:opacity-90',
                  plan.featured ? 'bg-primary text-primary-foreground' : 'bg-navy text-navy-foreground',
                )}
              >
                무료 사전진단 먼저 받기
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
          <p>
            비용은 서비스 범위와 사업 조건(업력·매출·기존 대출 등)에 따라 달라지며, 1차 상담에서 확인한 뒤 범위별로
            개별 안내드립니다. 계약 전에 포함 범위와 비용을 서면으로 고지하고, 동의하신 뒤에만 진행합니다.
            기업인증 지원은 인증 종류에 따라 범위가 달라지며, 인증기관에 납부하는 심사·등록 수수료는 컨설팅
            비용에 포함되지 않습니다. 금융 상담은 진행 범위를 확인한 뒤 별도로 안내합니다.
          </p>
          <p>컨설팅 비용은 정책자금 승인 여부와 무관하게 청구되며, 승인을 보장하는 대가가 아닙니다.</p>
        </div>
      </div>
    </section>
  )
}
