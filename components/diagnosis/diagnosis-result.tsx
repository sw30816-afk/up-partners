import { AlertTriangle, Check, CircleHelp, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  QUESTIONS,
  delinquencyStatus,
  labelFor,
  prepSteps,
  recommendedTracks,
  referenceNotes,
  trackCaveats,
  type Answers,
  type DelinquencyStatus,
} from './questions'
import { ConsultForm } from './consult-form'

const SHORT_LABELS: Record<string, string> = {
  bizType: '사업자 유형',
  period: '운영기간',
  revenue: '연매출 범위',
  delinquency: '체납 · 연체',
  credit: '기존 대출 규모',
  field: '희망 상담 분야',
}

const STATUS: Record<
  DelinquencyStatus,
  { title: string; body: string; tone: 'good' | 'warn' | 'check'; icon: typeof Check }
> = {
  clean: {
    title: '지금 바로 검토할 수 있는 상태입니다',
    body: '국세·지방세 체납과 금융기관 연체가 없다고 답하셨습니다. 정책자금 신청의 기본 요건은 충족하는 상태이므로, 이제 업력과 매출에 맞는 자금을 고르는 단계입니다.',
    tone: 'good',
    icon: Check,
  },
  resolved: {
    title: '현재 체납·연체는 없는 상태입니다',
    body: '과거 이력이 있더라도 현재 체납과 연체가 모두 해소되었다면 대부분 요건을 충족합니다. 다만 연체 정보가 신용평가사에 아직 남아 있는지 한 번 더 확인해 주세요.',
    tone: 'good',
    icon: Check,
  },
  unknown: {
    title: '체납·연체 여부를 먼저 확인해 주세요',
    body: '홈택스·위택스에서 국세·지방세 체납 여부를, 신용정보원에서 금융기관 연체 여부를 확인할 수 있습니다. 확인되기 전에는 자금 방향을 단정하지 않습니다.',
    tone: 'check',
    icon: CircleHelp,
  },
  blocked: {
    title: '지금 조건에서 시작할 수 있는 방법이 있습니다',
    body: '체납 또는 연체가 남아 있다고 답하셨습니다. 정책자금은 대부분 체납·연체가 없는 사업자를 대상으로 하지만, 지금 단계에서 1년 사업 성장 컨설팅과 금융권 연계 솔루션으로 신용·재무 정비부터 함께 준비하실 수 있습니다.',
    tone: 'warn',
    icon: AlertTriangle,
  },
}

export function DiagnosisResult({ answers, onRestart }: { answers: Answers; onRestart: () => void }) {
  const status = delinquencyStatus(answers)
  const info = STATUS[status]
  const notes = referenceNotes(answers)
  const blocked = status === 'blocked'
  const Icon = info.icon

  return (
    <div className="flex flex-col gap-6">
      <section aria-labelledby="result-title" className="rounded-2xl border border-border bg-card p-6 md:p-10">
        <p className="text-sm font-semibold text-primary">사전진단 참고 안내</p>
        <h2 id="result-title" className="mt-2 text-balance text-xl leading-snug font-bold md:text-2xl">
          {info.title}
        </h2>

        <div
          role="note"
          className={cn(
            'mt-6 flex gap-3 rounded-xl p-4 text-sm leading-relaxed',
            info.tone === 'warn' && 'bg-destructive/10',
            info.tone === 'good' && 'bg-accent',
            info.tone === 'check' && 'bg-secondary',
          )}
        >
          <Icon
            className={cn('mt-0.5 size-4 shrink-0', info.tone === 'warn' ? 'text-destructive' : 'text-primary')}
            aria-hidden="true"
          />
          <p>{info.body}</p>
        </div>

        <dl className="mt-6 grid gap-2 sm:grid-cols-2">
          {QUESTIONS.map((q) => (
            <div key={q.id} className="flex items-center justify-between gap-3 rounded-lg border border-border px-4 py-3 text-sm">
              <dt className="text-muted-foreground">{SHORT_LABELS[q.id]}</dt>
              <dd className="text-right font-semibold">{labelFor(q.id, answers[q.id])}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          이 안내는 참고용이며, 정책자금 승인 가능 여부를 판정하거나 보장하지 않습니다. 실제 심사와 승인은 각 시행기관이
          결정합니다.
        </p>

        <button
          type="button"
          onClick={onRestart}
          className="mt-6 inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold hover:bg-secondary"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          다시 진단하기
        </button>
      </section>

      {blocked ? (
        <>
          <section aria-labelledby="growth-start-title" className="rounded-2xl bg-navy p-6 text-navy-foreground md:p-10">
            <h3 id="growth-start-title" className="text-base font-bold md:text-lg">
              1년 사업 성장 컨설팅으로 먼저 시작하실 수 있습니다
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-foreground/75">
              자금 신청이 바로 어려운 단계라면, 신용·재무 정비부터 순서대로 함께 준비합니다. 분기별 점검으로 개선 상황을
              확인하고, 다음 공고에 맞춰 다시 신청할 수 있는 상태를 만들어 갑니다.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {[
                '신용·재무 상태 정비 로드맵과 우선순위 설계',
                '금융권 연계 솔루션(기존 대출 구조·상환 계획 정리, 금융기관 상담 전 준비)',
                '연간 정책자금·지원사업 공고 일정 정리와 재신청 시점 관리',
                '기업인증 등 다음 단계 준비 우선순위 점검',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-navy-foreground/55">
              업파트너스는 금융회사나 대출모집인이 아니며, 대출 승인·한도·금리 조건은 각 금융기관의 심사로 결정됩니다.
            </p>
          </section>

          <section aria-labelledby="prep-title" className="rounded-2xl border border-destructive/30 bg-card p-6 md:p-10">
            <h3 id="prep-title" className="text-base font-bold md:text-lg">
              지금부터 준비할 순서
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              아래 순서대로 준비하시면 해소 직후 공고에 바로 대응할 수 있습니다. 준비 과정은 1년 사업 성장 컨설팅에서
              분기별로 함께 점검합니다.
            </p>
            <ol className="mt-6 flex flex-col gap-4">
              {prepSteps(answers).map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-semibold text-navy-foreground">
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold">{step.title}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </>
      ) : (
        <section aria-labelledby="tracks-title" className="rounded-2xl border border-border bg-card p-6 md:p-10">
          <h3 id="tracks-title" className="text-base font-bold md:text-lg">
            지금 검토해 볼 수 있는 자금 창구
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            답변하신 업력·매출·희망 분야를 기준으로 우선 확인할 곳을 정리했습니다. 실제 대상 여부와 한도는 공고별 요건과
            기관 심사로 결정됩니다.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {recommendedTracks(answers).map((track) => (
              <li key={track.org} className="flex flex-col gap-2 rounded-xl border border-border p-5">
                <p className="text-xs font-semibold text-primary">{track.org}</p>
                <p className="text-base font-bold">{track.program}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{track.why}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-col gap-2">
            {trackCaveats(answers).map((caveat) => (
              <li key={caveat} className="flex gap-2.5 text-xs leading-relaxed text-muted-foreground">
                <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground" />
                {caveat}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="notes-title" className="rounded-2xl border border-border bg-card p-6 md:p-10">
        <h3 id="notes-title" className="text-base font-bold md:text-lg">
          상담 시 함께 살펴볼 내용
        </h3>
        <ul className="mt-4 flex flex-col gap-2.5">
          {notes.map((note) => (
            <li key={note} className="flex gap-3 text-sm leading-relaxed">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              {note}
            </li>
          ))}
        </ul>
      </section>

      <ConsultForm
        summary={QUESTIONS.map((q) => `${SHORT_LABELS[q.id]}: ${labelFor(q.id, answers[q.id])}`).join('\n')}
      />
    </div>
  )
}
