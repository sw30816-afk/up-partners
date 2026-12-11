import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { DiagnosisWizard } from '@/components/diagnosis/diagnosis-wizard'

export const metadata: Metadata = {
  title: '정책자금 무료 사전진단',
  description:
    '국세·지방세 체납과 금융 연체 여부부터 업력·매출·기존 대출까지 6개 질문으로 확인하는 정책자금 무료 사전진단. 답변에 따라 검토할 자금 창구나 준비 순서를 다르게 안내합니다.',
  alternates: {
    canonical: '/diagnosis',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/diagnosis',
    siteName: '업파트너스',
    title: '정책자금 무료 사전진단 | 업파트너스',
    description:
      '국세·지방세 체납과 금융 연체 여부부터 업력·매출·기존 대출까지 6개 질문으로 확인하는 정책자금 무료 사전진단.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '업파트너스 정책자금 무료 사전진단' }],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function DiagnosisPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-secondary py-10 md:py-16">
        <div className="mx-auto flex max-w-3xl flex-col gap-8 px-5">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-primary">무료 사전진단 · 약 1분</p>
            <h1 className="text-balance text-2xl leading-snug font-bold tracking-tight md:text-3xl">
              정책자금 사전진단, 6가지 질문이면 충분합니다
            </h1>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              체납·연체 여부에 따라 안내가 달라집니다. 응답 내용은 저장되지 않으며, 결과는 참고 안내입니다.
            </p>
          </div>
          <DiagnosisWizard />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
