import { CircleHelp, FileWarning, Route } from 'lucide-react'
import { SectionHeading } from './section-heading'

const CONCERNS = [
  {
    icon: CircleHelp,
    title: '우리 회사가 신청 대상인지 모르겠어요',
    body: '정책자금 종류는 많지만 업력·매출·업종에 따라 조건이 달라 어디서부터 확인해야 할지 막막합니다.',
  },
  {
    icon: FileWarning,
    title: '기존 대출이나 신용 상황이 걱정돼요',
    body: '이미 대출이 있거나 신용 관리가 필요한 상황에서 무엇을 먼저 정리해야 하는지 판단하기 어렵습니다.',
  },
  {
    icon: Route,
    title: '자금 이후의 성장 계획이 막연해요',
    body: '자금 확보만큼 중요한 매출 구조 개선, 인증 준비 등 중장기 방향을 함께 고민할 곳이 필요합니다.',
  },
]

export function PainPoints() {
  return (
    <section aria-labelledby="concerns-title" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="concerns-title"
          eyebrow="이런 고민이 있으신가요?"
          title="사업주가 정책자금 앞에서 가장 많이 겪는 3가지 고민"
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {CONCERNS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="lift flex flex-col gap-4 rounded-xl bg-card p-6 md:p-7">
              <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg leading-snug font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
