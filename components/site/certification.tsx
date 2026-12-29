import { Award, FlaskConical, Lightbulb, Building2, Info } from 'lucide-react'
import { SectionHeading } from './section-heading'

const CERTS = [
  { icon: Lightbulb, title: '벤처기업 확인', body: '확인 유형별 요건을 검토하고 필요한 준비 항목을 정리합니다.' },
  { icon: Award, title: '이노비즈 · 메인비즈', body: '기술혁신형·경영혁신형 인증의 평가 항목과 준비 방향을 안내합니다.' },
  { icon: FlaskConical, title: '기업부설연구소 · 연구개발전담부서', body: '인력·공간 요건 등 설립 신고 전 확인할 사항을 함께 점검합니다.' },
  { icon: Building2, title: '기타 기업 인증', body: '업종과 사업 계획에 맞는 인증을 검토하고 준비 우선순위를 정합니다.' },
]

export function Certification() {
  return (
    <section id="certification" aria-labelledby="cert-title" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="cert-title"
          eyebrow="기업인증 컨설팅"
          title="사업 신뢰도를 높이는 기업인증, 준비부터 체계적으로"
          description="인증의 취득 여부는 각 인증기관의 심사로 결정됩니다. 업파트너스는 전국 온라인으로 요건 검토와 준비 과정을 지원합니다."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CERTS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-3 rounded-xl border border-border p-6">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="text-base leading-snug font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-secondary p-5 text-sm leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            벤처인증 · 연구소설립 컨설팅은 100만 원~(부가세 별도)이며, 특허 출원 대리는 변리사의 고유 업무로
            업파트너스가 직접 대리하지 않고 제휴 변리사를 연결해 드립니다. 인증기관에 납부하는 심사·등록 수수료는
            컨설팅 비용에 포함되지 않습니다.
          </p>
        </div>
      </div>
    </section>
  )
}
