import Link from 'next/link'
import { ArrowRight, Gift } from 'lucide-react'

const CONDITIONS = ['정상 영업 중', '국세·지방세·금융 연체 없음', '신용회복·회생·파산 미진행']

export function EventBanner() {
  return (
    <section aria-label="1월 한정 이벤트" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground px-2.5 py-1 text-xs font-bold text-primary">
              <Gift className="size-3.5" aria-hidden="true" />
              1월 한정 이벤트
            </span>
            <p className="text-base leading-snug font-bold md:text-lg">
              소상공인 정책자금 가이드{' '}
              <span className="underline decoration-primary-foreground/50 decoration-2 underline-offset-4">
                무료 3건
              </span>
            </p>
          </div>
          <p className="text-xs leading-relaxed text-primary-foreground/85 md:text-sm">
            후기 작성 조건 · 적격 3조건 통과자 한정 — {CONDITIONS.join(' / ')}
          </p>
        </div>
        <Link
          href="/diagnosis"
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-background px-5 py-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90 md:self-auto"
        >
          무료신청하기
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
