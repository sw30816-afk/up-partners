'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { Check, Copy, Loader2, ShieldCheck } from 'lucide-react'
import { KakaoButton } from '@/components/site/kakao-button'
import { fbqTrackOnce } from '@/lib/meta-pixel'
import { answerSummaryRows, labelFor, type Answers, type QuestionId } from './questions'

/** 구글시트 접수용 Google Apps Script 웹 앱 주소입니다. 신청 버튼 한 번으로 이 주소에 접수됩니다. */
const SHEET_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbwhCCqHf4zfqF1tXHbAC1zK8Q3up8eZCJUlYK0tiPTTakY9iJF_VIdy4Fde8Kvhmj8I7g/exec'
const COMPANY_PHONE = '010-3988-3321'

const CONSENT_ROWS = [
  { label: '수집 항목', value: '성함, 연락처 (선택 시 사전진단 응답)' },
  { label: '수집 목적', value: '상담 신청 확인, 상담 일정 안내 및 상담 진행' },
  { label: '보유 기간', value: '상담 종료 후 1년 또는 삭제 요청 시 즉시 파기' },
]

/** Apps Script가 시트에 적는 JSON 키와 같은 순서·이름으로 맞춘 payload입니다. */
type SheetPayload = {
  name: string
  phone: string
  businessType: string
  period: string
  revenue: string
  arrears: string
  debt: string
  topic: string
  agreed: boolean
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

type Receipt = {
  name: string
  phone: string
  rows: { label: string; value: string }[]
  copyText: string
}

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

/**
 * Apps Script 웹 앱은 CORS 응답 헤더를 주지 않으므로, preflight가 없는
 * 단순 요청(text/plain)으로 보냅니다. 응답은 opaque라 읽을 수 없기 때문에
 * true는 "전송 요청이 나갔다"는 뜻이며 시트 기록까지 확인한 것은 아닙니다.
 */
async function submitToSheet(payload: SheetPayload): Promise<boolean> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    await fetch(SHEET_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    return true
  } catch {
    return false
  } finally {
    clearTimeout(timer)
  }
}

export function ConsultForm({ answers }: { answers?: Answers }) {
  const [status, setStatus] = useState<Status>('idle')
  const [receipt, setReceipt] = useState<Receipt | null>(null)
  const [copied, setCopied] = useState(false)

  const sending = status === 'sending'

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim().slice(0, 30)
    const phone = String(data.get('phone') ?? '').replace(/[^0-9-]/g, '').slice(0, 13)
    if (!name || !phone) return

    const includeAnswers = data.get('includeSummary') === 'on'
    const answer = (id: QuestionId) => (includeAnswers && answers ? labelFor(id, answers[id]) : '')
    const rows = includeAnswers && answers ? answerSummaryRows(answers) : []

    const payload: SheetPayload = {
      name,
      phone,
      businessType: answer('bizType'),
      period: answer('period'),
      revenue: answer('revenue'),
      arrears: answer('delinquency'),
      debt: answer('credit'),
      topic: answer('field'),
      agreed: data.get('consent') === 'on',
    }

    setStatus('sending')
    const sent = await submitToSheet(payload)
    if (!sent) {
      // 입력값은 그대로 두어 다시 누르기만 하면 되게 합니다.
      setStatus('error')
      return
    }

    const lines = ['[UP PARTNERS 상담 신청]', `성함: ${name}`, `연락처: ${phone}`]
    if (rows.length) lines.push('', '[사전진단 응답]', ...rows.map((row) => `${row.label}: ${row.value}`))

    setCopied(false)
    setReceipt({ name, phone, rows, copyText: lines.join('\n') })
    setStatus('sent')
    form.reset()

    // 접수가 끝난 시점에 Meta 픽셀로 Lead를 세션당 한 번 보냅니다.
    // 이름·연락처 같은 개인정보는 보내지 않고, 신청 종류만 함께 전달합니다.
    fbqTrackOnce('consult_lead', 'Lead', {
      content_name: 'consult_request',
      content_category: rows.length ? '사전진단 후 상담 신청' : '상담 신청',
    })
  }

  // 카카오톡 채널·복사 같은 후속 행동을 Contact로 집계합니다. 각각 세션당 한 번만 보냅니다.
  function trackContact(method: 'kakao' | 'copy') {
    fbqTrackOnce(`consult_contact_${method}`, 'Contact', {
      content_name: 'consult_send',
      content_category: method,
    })
  }

  async function handleCopy() {
    if (!receipt) return
    let ok = false
    try {
      await navigator.clipboard.writeText(receipt.copyText)
      ok = true
    } catch {
      ok = copyFallback(receipt.copyText)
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
        동의 후 신청하시면 담당자에게 바로 접수되며, 확인 후 순차적으로 연락드립니다. 입력하신 정보는 상담 접수와 진행
        목적으로만 사용하고, 상담 종료 후 1년 뒤 파기합니다.
      </p>

      {status === 'sent' && receipt ? (
        <div role="status" className="mt-6 flex flex-col gap-4 rounded-xl border border-navy-foreground/20 p-5 text-sm leading-relaxed">
          <div>
            <p className="text-base font-semibold">상담 신청이 접수되었습니다.</p>
            <p className="mt-1 text-navy-foreground/70">
              담당자가 확인 후 순차적으로 연락드립니다. 급하시면 아래 카카오톡 채널이나 전화로 바로 문의하실 수 있습니다.
            </p>
          </div>

          <dl className="flex flex-col gap-2 rounded-lg bg-navy-foreground/5 p-4">
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-navy-foreground/60">성함</dt>
              <dd className="font-semibold">{receipt.name}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-navy-foreground/60">연락처</dt>
              <dd className="font-semibold">{receipt.phone}</dd>
            </div>
            {receipt.rows.map((row) => (
              <div key={row.label} className="flex gap-3">
                <dt className="w-20 shrink-0 text-navy-foreground/60">{row.label}</dt>
                <dd className="font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>

          <KakaoButton label="카카오톡 채널로 상담하기" className="py-3.5" onClick={() => trackContact('kakao')} />
          <p className="text-navy-foreground/70">
            전화 상담은{' '}
            <a href={`tel:${COMPANY_PHONE}`} className="font-semibold underline underline-offset-2">
              {COMPANY_PHONE}
            </a>
            로 연락 주세요.
          </p>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 rounded-lg border border-navy-foreground/25 py-3.5 text-base font-semibold hover:bg-navy-foreground/10"
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied ? '복사되었습니다' : '진단 결과 + 연락처 복사'}
          </button>
          <p className="text-xs leading-relaxed text-navy-foreground/60" aria-live="polite">
            {copied
              ? '복사한 내용을 카카오톡이나 문자에 붙여넣어 보내주세요.'
              : '접수 내용을 복사해 두시면 상담할 때 그대로 활용하실 수 있습니다.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCopied(false)
              setReceipt(null)
              setStatus('idle')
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
            {answers ? (
              <label className="flex items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" name="includeSummary" defaultChecked className="mt-1 size-4 shrink-0 accent-primary" />
                <span>(선택) 사전진단 응답을 함께 보내 상담에 활용하는 것에 동의합니다.</span>
              </label>
            ) : null}
          </fieldset>

          {status === 'error' ? (
            <p role="alert" className="rounded-lg bg-destructive/20 px-4 py-3 text-sm leading-relaxed text-navy-foreground">
              접수가 완료되지 않았습니다. 잠시 후 다시 눌러 주시거나 {COMPANY_PHONE}로 전화 주세요.
            </p>
          ) : null}

          <button
            type="submit"
            disabled={sending}
            aria-busy={sending}
            className="flex items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
          >
            {sending ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                접수 중...
              </>
            ) : (
              '동의하고 상담 신청하기'
            )}
          </button>
        </form>
      )}
    </section>
  )
}
