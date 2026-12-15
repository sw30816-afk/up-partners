import { Award, FlaskConical, Lightbulb, Building2 } from 'lucide-react'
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
          eyebrow="기업인증 지원"
          title="사업 신뢰도를 높이는 기업인증, 준비부터 체계적으로"
          description="인증의 취득 여부는 각 인증기관의 심사로 결정됩니다. 업파트너스는 요건 검토와 준비 과정을 지원합니다."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CERTS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="lift flex flex-col gap-3 rounded-xl border border-border p-6">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="text-base leading-snug font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
