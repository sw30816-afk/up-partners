'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { Check, Copy, Mail, MessageSquare, ShieldCheck } from 'lucide-react'
import { KakaoButton } from '@/components/site/kakao-button'
import { fbqTrackOnce } from '@/lib/meta-pixel'

const COMPANY_PHONE = '01039883321'
const COMPANY_EMAIL = 'smc3321@gmail.com'

const CONSENT_ROWS = [
  { label: '수집 항목', value: '성함, 연락처 (선택 시 사전진단 응답)' },
  { label: '수집 목적', value: '상담 신청 확인, 상담 일정 안내 및 상담 진행' },
  { label: '보유 기간', value: '상담 종료 후 1년 또는 삭제 요청 시 즉시 파기' },
]

type Draft = { body: string; hasSummary: boolean }

/** 클립보드 API가 막힌 브라우저(구형 iOS 등)를 위한 예비 경로입니다. */
function copyFallback(text: string) {
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

export function ConsultForm({ summary }: { summary?: string }) {
  const [draft, setDraft] = useState<Draft | null>(null)
  const [copied, setCopied] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim().slice(0, 30)
    const phone = String(data.get('phone') ?? '').replace(/[^0-9-]/g, '').slice(0, 13)
    const includeSummary = data.get('includeSummary') === 'on'

    const lines = ['[UP PARTNERS 상담 신청]', `성함: ${name}`, `연락처: ${phone}`]
    if (includeSummary && summary) lines.push('', '[사전진단 응답]', summary)
    lines.push('', '개인정보 수집·이용에 동의합니다.')

    setCopied(false)
    setDraft({ body: lines.join('\n'), hasSummary: includeSummary && Boolean(summary) })
    e.currentTarget.reset()

    // 상담 신청이 접수되어 신청 내용이 만들어진 시점에 Meta 픽셀로 Lead를 한 번 보냅니다.
    // 이름·연락처 같은 개인정보는 보내지 않고, 신청 종류만 함께 전달합니다.
    fbqTrackOnce('consult_lead', 'Lead', {
      content_name: 'consult_request',
      content_category: summary ? '사전진단 후 상담 신청' : '상담 신청',
    })
  }

  // 문자·메일로 실제 전송하거나 내용을 복사해 전달하러 가는 행동을 Contact로 집계합니다.
  function trackContact(method: 'sms' | 'email' | 'copy') {
    fbqTrackOnce('consult_contact', 'Contact', {
      content_name: 'consult_send',
      content_category: method,
    })
  }

  async function handleCopy() {
    if (!draft) return
    let ok = false
    try {
      await navigator.clipboard.writeText(draft.body)
      ok = true
    } catch {
      ok = copyFallback(draft.body)
    }
    setCopied(ok)
    if (ok) trackContact('copy')
  }

  const inputClass =
    'rounded-lg border border-navy-foreground/20 bg-navy-foreground/5 px-4 py-3 text-base text-navy-foreground placeholder:text-navy-foreground/40 focus:border-primary focus:outline-none'

  return (
    <section aria-labelledby="consult-title" className="rounded-2xl bg-navy p-6 text-navy-foreground md:p-10">
      <h2 id="consult-title" className="text-xl font-bold md:text-2xl">
        상담 신청
      </h2>
      <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-navy-foreground/75">
        <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        웹사이트는 입력하신 정보를 서버에 저장하지 않습니다. 동의 후 신청하시면 고객님의 휴대폰 문자 또는 메일 앱에서 업파트너스로 직접 보내실 수 있도록 내용이 작성됩니다.
      </p>

      {draft ? (
        <div role="status" className="mt-6 flex flex-col gap-4 rounded-xl border border-navy-foreground/20 p-5 text-sm leading-relaxed">
          <div>
            <p className="font-semibold">신청 내용이 준비되었습니다.</p>
            <p className="mt-1 text-navy-foreground/70">
              아래 버튼을 누르고 문자 또는 메일을 전송하시면 신청이 완료됩니다. 전송하지 않으면 어떤 정보도 전달되지 않습니다.
            </p>
          </div>
          <pre className="whitespace-pre-wrap rounded-lg bg-navy-foreground/5 p-4 font-sans text-sm text-navy-foreground/85">
            {draft.body}
          </pre>
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={`sms:${COMPANY_PHONE}?body=${encodeURIComponent(draft.body)}`}
              onClick={() => trackContact('sms')}
              className="flex items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              문자로 보내기
            </a>
            <a
              href={`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent('UP PARTNERS 상담 신청')}&body=${encodeURIComponent(draft.body)}`}
              onClick={() => trackContact('email')}
              className="flex items-center justify-center gap-2 rounded-lg border border-navy-foreground/25 py-3.5 text-base font-semibold hover:bg-navy-foreground/10"
            >
              <Mail className="size-4" aria-hidden="true" />
              메일로 보내기
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 rounded-lg border border-navy-foreground/25 py-3.5 text-base font-semibold hover:bg-navy-foreground/10"
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied ? '복사되었습니다' : draft.hasSummary ? '진단 결과 + 연락처 한 번에 복사' : '신청 내용 한 번에 복사'}
          </button>
          <p className="text-xs leading-relaxed text-navy-foreground/60" aria-live="polite">
            {copied
              ? '복사한 내용을 카카오톡이나 문자에 붙여넣어 보내주세요.'
              : '문자·메일 앱이 열리지 않으면 복사해서 카카오톡 채널이나 문자로 붙여넣어 보내주세요.'}
          </p>
          <KakaoButton label="카카오톡 채널로 상담하기" className="py-3.5" />
          <p className="text-navy-foreground/70">
            앱이 열리지 않으면 <a href="tel:010-3988-3321" className="font-semibold underline underline-offset-2">010-3988-3321</a>로 전화 주세요.
          </p>
          <button
            type="button"
            onClick={() => {
              setCopied(false)
              setDraft(null)
            }}
            className="w-fit rounded-lg border border-navy-foreground/25 px-4 py-2 text-sm font-semibold hover:bg-navy-foreground/10"
          >
            다시 작성하기
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5" autoComplete="off">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="consult-name" className="text-sm font-medium">
                성함
              </label>
              <input id="consult-name" name="name" type="text" required maxLength={30} placeholder="홍길동" className={inputClass} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="consult-phone" className="text-sm font-medium">
                연락처
              </label>
              <input
                id="consult-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                maxLength={13}
                pattern="0[0-9]{1,2}-?[0-9]{3,4}-?[0-9]{4}"
                title="010-0000-0000 형식으로 입력해 주세요"
                placeholder="010-0000-0000"
                className={inputClass}
              />
            </div>
          </div>

          <fieldset className="flex flex-col gap-3 rounded-xl border border-navy-foreground/20 p-4 md:p-5">
            <legend className="px-1 text-sm font-semibold">개인정보 수집·이용 동의</legend>
            <dl className="flex flex-col gap-2 text-sm">
              {CONSENT_ROWS.map((row) => (
                <div key={row.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                  <dt className="shrink-0 text-navy-foreground/60 sm:w-20">{row.label}</dt>
                  <dd className="leading-relaxed">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs leading-relaxed text-navy-foreground/60">
              동의를 거부하실 수 있으며, 거부 시 온라인 상담 신청이 제한됩니다. 전화 상담은 동의 없이도 가능합니다.
            </p>
            <label className="flex items-start gap-3 text-sm leading-relaxed">
              <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-primary" />
              <span>
                (필수) 위 개인정보 수집·이용에 동의합니다.{' '}
                <Link href="/privacy" className="font-semibold underline underline-offset-2">
                  처리방침 전문
                </Link>
              </span>
            </label>
            {summary ? (
              <label className="flex items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" name="includeSummary" defaultChecked className="mt-1 size-4 shrink-0 accent-primary" />
                <span>(선택) 사전진단 응답을 함께 보내 상담에 활용하는 것에 동의합니다.</span>
              </label>
            ) : null}
          </fieldset>

          <button
            type="submit"
            className="rounded-lg bg-primary py-3.5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            동의하고 상담 신청하기
          </button>
        </form>
      )}
    </section>
  )
}
