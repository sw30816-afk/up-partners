'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, CircleX, Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

type Plan = {
  name: string
  target: string
  amount: number
  priceSuffix: string
  description: string
  features: string[]
  note?: string
  featured: boolean
}

const PLANS: Plan[] = [
  {
    name: '소상공인 정책자금 가이드',
    target: '소상공인 · 개인사업자',
    amount: 30,
    priceSuffix: '만 원',
    description: '소상공인 정책자금 신청 방향과 절차를 온라인으로 1회 정리해 드립니다.',
    features: [
      '맞춤 자금 매칭표',
      '신청 절차·서류 체크리스트',
      '사업계획서 작성 및 방향성 검토',
      '온라인·전화 대응',
    ],
    featured: false,
  },
  {
    name: '중소기업 정책자금 가이드',
    target: '중소기업 · 법인사업자',
    amount: 60,
    priceSuffix: '만 원',
    description: '중소기업·법인의 정책자금 신청 방향과 절차를 온라인으로 1회 정리해 드립니다.',
    features: [
      '맞춤 자금 매칭표 (중진공·기보·신보 비교)',
      '신청 절차·서류 체크리스트 (재무·매출 자료 포함)',
      '사업계획서 작성 및 방향성 검토',
      '온라인·전화 대응',
      '기업인증(벤처·연구소) 로드맵 기본 진단',
    ],
    featured: true,
  },
  {
    name: '벤처인증 · 연구소설립 컨설팅',
    target: '벤처 · 연구소 준비 기업',
    amount: 100,
    priceSuffix: '만 원~',
    description: '벤처기업확인·기업부설연구소 설립 요건을 검토하고, 신청 및 자금 준비 방향을 온라인으로 1회 정리해 드립니다.',
    features: [
      '벤처·연구소 요건 사전 진단',
      '기업인증 신청 절차·서류 체크리스트',
      '사업계획서·연구개발계획 방향성 검토',
      '온라인·전화 대응',
    ],
    note: '특허 출원 대리는 변리사의 고유 업무입니다. 업파트너스가 직접 대리하지 않고 제휴 변리사를 연결해 드립니다.',
    featured: false,
  },
]

const EXCLUDED = [
  '대리 접수 · 사업계획서 대필 불가 (본인 신청 원칙)',
  '무제한 질의응답 불가 (추가 첨삭·재상담은 별도)',
  '승인 · 한도 보장 불가',
]

/** Card fade/slide-up and price count-up timing (ms). */
const CARD_DURATION_MS = 1000
const CARD_STAGGER_MS = 450
const COUNT_DURATION_MS = 1000

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

export function Pricing() {
  const gridRef = useRef<HTMLUListElement>(null)
  const [armed, setArmed] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [counts, setCounts] = useState<number[] | null>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    // Respect reduced-motion (and browsers without IntersectionObserver):
    // keep the server-rendered final prices and full visibility, no animation.
    if (
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return
    }

    setArmed(true)

    let isRevealed = false
    let rafId = 0
    let observer: IntersectionObserver | null = null

    const stopWatching = () => {
      observer?.disconnect()
      observer = null
      window.removeEventListener('scroll', checkPosition)
      window.removeEventListener('resize', checkPosition)
    }

    const runCountUp = () => {
      setCounts(PLANS.map(() => 0))
      const start = performance.now()
      const totalDuration = COUNT_DURATION_MS + CARD_STAGGER_MS * (PLANS.length - 1)

      const tick = (now: number) => {
        const elapsed = now - start
        setCounts(
          PLANS.map((plan, index) => {
            const progress = Math.min(
              1,
              Math.max(0, (elapsed - index * CARD_STAGGER_MS) / COUNT_DURATION_MS),
            )
            return Math.round(easeOutCubic(progress) * plan.amount)
          }),
        )
        if (elapsed < totalDuration) {
          rafId = window.requestAnimationFrame(tick)
        } else {
          setCounts(PLANS.map((plan) => plan.amount))
        }
      }
      rafId = window.requestAnimationFrame(tick)
    }

    function checkPosition() {
      const el = gridRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) reveal()
    }

    const reveal = () => {
      if (isRevealed) return
      isRevealed = true
      stopWatching()
      setRevealed(true)
      runCountUp()
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal()
      },
      { threshold: 0.05, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(grid)
    // Passive scroll/resize check is a safety net so the cards can never stay hidden.
    window.addEventListener('scroll', checkPosition, { passive: true })
    window.addEventListener('resize', checkPosition)

    return () => {
      stopWatching()
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="pricing-title"
          eyebrow="정찰제 이용 안내"
          title="필요한 범위만, 정해진 요금으로"
          description="전국 온라인으로 진행하는 1회 패키지입니다. 사전진단과 첫 상담은 무료이며, 아래 금액은 모두 부가세 별도입니다."
        />
        <ul ref={gridRef} className="mt-10 grid gap-4 md:grid-cols-3">
          {PLANS.map((plan, index) => (
            <li
              key={plan.name}
              style={
                revealed
                  ? {
                      transitionDuration: `${CARD_DURATION_MS}ms`,
                      transitionDelay: `${index * CARD_STAGGER_MS}ms`,
                    }
                  : undefined
              }
              className={cn(
                'flex flex-col gap-5 rounded-2xl p-7 md:p-8',
                plan.featured ? 'bg-navy text-navy-foreground' : 'border border-border bg-card',
                revealed
                  ? 'translate-y-0 opacity-100 transition-[opacity,translate] ease-out'
                  : armed
                    ? 'translate-y-3.5 opacity-0'
                    : '',
              )}
            >
              <div className="flex flex-col gap-2">
                <span
                  className={cn(
                    'w-fit rounded-full px-2.5 py-1 text-xs font-semibold',
                    plan.featured ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground',
                  )}
                >
                  {plan.target}
                </span>
                <h3 className="text-lg leading-snug font-bold">{plan.name}</h3>
                <p
                  className={cn(
                    'text-sm leading-relaxed',
                    plan.featured ? 'text-navy-foreground/70' : 'text-muted-foreground',
                  )}
                >
                  {plan.description}
                </p>
              </div>
              <div className={cn('border-y py-4', plan.featured ? 'border-navy-foreground/15' : 'border-border')}>
                <p className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight tabular-nums">
                    <span className="sr-only">
                      {plan.amount}
                      {plan.priceSuffix}
                    </span>
                    <span aria-hidden="true">
                      {counts ? counts[index] : plan.amount}
                      {plan.priceSuffix}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'text-xs font-medium',
                      plan.featured ? 'text-navy-foreground/60' : 'text-muted-foreground',
                    )}
                  >
                    부가세 별도
                  </span>
                </p>
              </div>
              <ul className="flex flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={cn(
                        'mt-0.5 size-4 shrink-0',
                        plan.featured ? 'text-primary-foreground' : 'text-primary',
                      )}
                      aria-hidden="true"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              {plan.note ? (
                <p
                  className={cn(
                    'rounded-lg px-3.5 py-3 text-xs leading-relaxed',
                    plan.featured ? 'bg-navy-foreground/10 text-navy-foreground/75' : 'bg-secondary text-muted-foreground',
                  )}
                >
                  {plan.note}
                </p>
              ) : null}
              <Link
                href="/diagnosis"
                className={cn(
                  'mt-auto flex items-center justify-center gap-2 rounded-lg py-3.5 text-sm font-semibold transition-opacity hover:opacity-90',
                  plan.featured ? 'bg-primary text-primary-foreground' : 'bg-navy text-navy-foreground',
                )}
              >
                무료 사전진단 시작하기
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-2xl border border-border bg-card p-6 md:p-7">
          <h3 className="text-base font-bold">진행하지 않는 것 (제외)</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {EXCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                <CircleX className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
          <p>
            모든 금액은 부가세 별도입니다. 기업인증 심사·등록 수수료, 특허 출원 관납료·변리사 비용 등 기관·제3자에게
            납부하는 비용은 컨설팅 비용에 포함되지 않습니다.
          </p>
          <p>컨설팅 비용은 정책자금 승인 여부와 무관하게 청구되며, 승인을 보장하는 대가가 아닙니다.</p>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-dashed border-border bg-card px-5 py-4 md:flex-row md:items-center md:justify-between">
          <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-foreground">1년 사업 성장 컨설팅 (별도 옵션)</strong> — 분기별 현황
              점검, 연간 공고 일정 정리, 기업인증 우선순위 설계를 1년간 함께 관리합니다. 위 정찰제 1회 패키지와는
              별도이며, 요금은 상담에서 안내드립니다.
            </span>
          </p>
          <Link
            href="#growth"
            className="shrink-0 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            자세히 보기
          </Link>
        </div>
      </div>
    </section>
  )
}
