import Link from 'next/link'
import { ArrowRight, Info } from 'lucide-react'

const CHECK_ITEMS = [
  { label: '사업자 유형', value: '개인 · 법인' },
  { label: '운영기간', value: '업력 확인' },
  { label: '연매출 범위', value: '매출 규모' },
  { label: '컨설팅 방향', value: '자금 · 성장 맞춤 설계' },
  { label: '기존 대출 규모', value: '현재 상황' },
  { label: '희망 상담 분야', value: '관심 분야' },
]

export function Hero() {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-14 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <p className="w-fit rounded-full border border-navy-foreground/20 px-3 py-1 text-xs font-medium text-navy-foreground/80">
            전국 온라인 · 정책자금 · 기업인증 컨설팅
          </p>
          <h1 className="text-balance text-4xl leading-tight font-bold tracking-tight md:text-5xl md:leading-tight">
            정책자금, 신청 전에{' '}
            <br />
            <span className="text-primary-foreground underline decoration-primary decoration-4 underline-offset-8">가능성</span>부터
            확인하세요.
          </h1>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-navy-foreground/75 md:text-lg">
            지금 당장 자금이 필요하든 조건을 먼저 만들어 가야 하든, 현재 매출·업력·신용 상태에 맞춰 지금 가능한 자금과
            신청 순서를 정리해 드립니다. 전국 어디서나 온라인으로, 정해진 요금의 1회 패키지로 진행합니다.
          </p>
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/diagnosis"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
            >
              무료 사전진단 시작하기
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="#pricing"
              className="inline-flex items-center gap-1 text-sm font-medium text-navy-foreground/70 underline-offset-4 transition-colors hover:text-navy-foreground hover:underline"
            >
              서비스 범위 보기
            </Link>
          </div>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-navy-foreground/60">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            업파트너스는 정책자금 시행기관이 아닌 민간 컨설팅 업체이며, 승인 여부를 보장하지 않습니다.
          </p>
        </div>

        <div className="rounded-2xl bg-background p-6 text-foreground shadow-2xl shadow-navy/40 md:p-8">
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
