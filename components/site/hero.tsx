import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

const CHECK_ITEMS = [
  { label: '사업자 유형', value: '개인 · 법인' },
  { label: '운영기간', value: '업력 확인' },
  { label: '연매출 범위', value: '매출 규모' },
  { label: '컨설팅 방향', value: '자금 · 성장 맞춤 설계' },
  { label: '기존 대출 규모', value: '현재 상황' },
  { label: '희망 상담 분야', value: '관심 분야' },
]

const TRUST_POINTS = ['서류 제출 없음', '신용조회 영향 0', '1분 무료 진단']

/** 배지 → 제목 → 카피 → CTA → 안심 포인트 → 진단 카드 순서로 80~120ms 간격의 순차 등장 */
const rise = (delayMs: number): CSSProperties => ({ animationDelay: `${delayMs}ms` })

export function Hero() {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-14 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="flex min-w-0 flex-col gap-6">
          <p
            className="hero-rise w-fit rounded-full border border-navy-foreground/20 px-3 py-1 text-xs font-medium text-navy-foreground/80"
            style={rise(0)}
          >
            사업자 맞춤 정책자금 · 성장 컨설팅
          </p>
          <h1
            className="hero-rise text-[1.75rem] leading-[1.3] font-bold tracking-tight sm:text-4xl md:text-[2.5rem] md:leading-[1.25] lg:text-[2.6rem] lg:leading-[1.22]"
            style={rise(100)}
          >
            내 사업장 정책자금,
            <br />
            지금 얼마나{' '}
            <span className="text-primary-foreground underline decoration-primary decoration-4 underline-offset-[6px] md:underline-offset-8">
              가능할까요?
            </span>
          </h1>
          <p
            className="hero-rise max-w-xl text-pretty text-base leading-relaxed text-navy-foreground/75 md:text-lg"
            style={rise(200)}
          >
            당장 신청 가능한 정책자금부터 조건이 부족할 때의 1년 성장 로드맵까지, 현재 매출·업력·신용에 맞춰 1분
            만에 방향을 잡아드립니다.
          </p>
          <div className="flex flex-col items-start gap-5">
            <div
              className="hero-rise flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:items-center"
              style={rise(300)}
            >
              <Link
                href="/diagnosis"
                className="relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary px-6 py-4 text-base font-semibold text-primary-foreground transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:-translate-y-0.5 sm:w-auto"
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                  <span className="hero-shimmer absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/25 to-transparent" />
                </span>
                <span className="relative inline-flex items-center gap-2">
                  무료 사전진단 시작하기
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
              <Link
                href="#pricing"
                className="inline-flex items-center gap-1 text-sm font-medium text-navy-foreground/70 underline-offset-4 transition-colors hover:text-navy-foreground hover:underline"
              >
                서비스 범위 보기
              </Link>
            </div>
            <ul
              className="hero-rise flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-navy-foreground/70 sm:text-sm"
              style={rise(400)}
            >
              {TRUST_POINTS.map((label) => (
                <li key={label} className="inline-flex items-center gap-1.5">
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                    <Check className="size-2.5 text-accent" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="hero-rise rounded-2xl bg-background p-6 text-foreground shadow-2xl shadow-navy/40 md:p-8"
          style={rise(480)}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">무료 사전진단</p>
            <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
              6단계 · 약 1분
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            아래 6가지를 선택하면 지금 살펴볼 만한 준비 방향을 참고용으로 안내해 드립니다.
          </p>
          <ol className="mt-6 flex flex-col gap-2">
            {CHECK_ITEMS.map((item, i) => (
              <li
                key={item.label}
                className="flex items-center justify-between rounded-lg border border-border px-4 py-3"
              >
                <span className="flex items-center gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-navy text-xs font-semibold text-navy-foreground">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium">{item.label}</span>
                </span>
                <span className="text-xs text-muted-foreground">{item.value}</span>
              </li>
            ))}
          </ol>
          <Link
            href="/diagnosis"
            className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm font-semibold text-primary"
          >
            진단 시작하기
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
