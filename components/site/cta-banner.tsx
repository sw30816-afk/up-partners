import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { KakaoButton } from '@/components/site/kakao-button'

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="px-5 pb-16 md:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-2xl bg-primary px-7 py-10 text-primary-foreground md:flex-row md:items-center md:justify-between md:px-12 md:py-14">
        <div className="flex flex-col gap-2">
          <h2 id="cta-title" className="text-balance text-2xl leading-snug font-bold md:text-3xl">
            1분 사전진단으로 준비 방향부터 확인하세요
          </h2>
          <p className="text-sm leading-relaxed text-primary-foreground/80 md:text-base">
            매출·업력·신용 상태까지 6개 질문이면 충분합니다. 무료이며, 결과는 상담을 위한 참고 안내로
            제공됩니다. 전국 어디서나 온라인으로 진행합니다.
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 md:w-auto">
          <Link
            href="/diagnosis"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-background px-6 py-4 text-base font-semibold text-foreground transition-opacity hover:opacity-90"
          >
            무료 사전진단 시작
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <KakaoButton label="카카오톡으로 바로 상담" />
        </div>
      </div>
    </section>
  )
}
