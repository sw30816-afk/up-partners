'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { fbqTrackOnce } from '@/lib/meta-pixel'
import { QUESTIONS, type Answers } from './questions'
import { DiagnosisResult } from './diagnosis-result'

export function DiagnosisWizard() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [done, setDone] = useState(false)

  // 결과 화면이 처음 열릴 때 Meta 픽셀로 진단 완료(CompleteRegistration)를 한 번 보냅니다.
  useEffect(() => {
    if (!done) return
    fbqTrackOnce('diagnosis_complete', 'CompleteRegistration', {
      content_name: 'diagnosis_complete',
      content_category: '정책자금 사전진단',
    })
  }, [done])

  const total = QUESTIONS.length
  const question = QUESTIONS[step]
  const selected = answers[question.id]
  const isLast = step === total - 1

  function restart() {
    setAnswers({})
    setStep(0)
    setDone(false)
  }

  if (done) {
    return <DiagnosisResult answers={answers} onRestart={restart} />
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-primary">
          {step + 1} / {total} 단계
        </span>
        <span className="text-muted-foreground">무료 사전진단</span>
      </div>
      <div
        className="mt-3 flex gap-1.5"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={step + 1}
        aria-label="진단 진행 상황"
      >
        {QUESTIONS.map((q, i) => (
          <span key={q.id} className={cn('h-1.5 flex-1 rounded-full', i <= step ? 'bg-primary' : 'bg-secondary')} />
        ))}
      </div>

      <fieldset className="mt-8">
        <legend className="text-balance text-xl leading-snug font-bold md:text-2xl">{question.title}</legend>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{question.description}</p>
        <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {question.options.map((opt) => {
            const checked = selected === opt.value
            return (
              <label
                key={opt.value}
                className={cn(
                  'flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                  checked ? 'border-primary bg-accent' : 'border-border hover:border-input hover:bg-secondary',
                )}
              >
                <input
                  type="radio"
                  name={question.id}
                  value={opt.value}
                  checked={checked}
                  onChange={() => setAnswers((prev) => ({ ...prev, [question.id]: opt.value }))}
                  className="sr-only"
                />
                <span className="flex flex-col">
                  <span className={cn('text-base font-semibold', checked && 'text-accent-foreground')}>{opt.label}</span>
                  {opt.hint && <span className="text-xs text-muted-foreground">{opt.hint}</span>}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-5 shrink-0 items-center justify-center rounded-full border',
                    checked ? 'border-primary bg-primary text-primary-foreground' : 'border-input',
                  )}
                >
                  {checked && <Check className="size-3" />}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-8 flex items-center justify-between gap-3">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="inline-flex items-center gap-1.5 rounded-lg px-4 py-3 text-sm font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            이전
          </button>
        ) : (
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-1.5 rounded-lg px-4 py-3 text-sm font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            초기화
          </button>
        )}
        <button
          type="button"
          disabled={!selected}
          onClick={() => (isLast ? setDone(true) : setStep((s) => s + 1))}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isLast ? '참고 안내 보기' : '다음'}
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
