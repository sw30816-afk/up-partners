import Link from 'next/link'
import { Logo } from './logo'

const COMPANY_INFO = [
  { label: '상호', value: '업(UP)파트너스' },
  { label: '대표자', value: '신민철' },
  { label: '사업자등록번호', value: '193-31-01886' },
  { label: '주소', value: '인천 검단구 한들로 74 7층' },
  { label: '대표 연락처', value: '010-3988-3321', href: 'tel:010-3988-3321' },
  { label: '이메일', value: 'smc3321@gmail.com', href: 'mailto:smc3321@gmail.com' },
  { label: '개인정보 보호책임자', value: '신민철' },
]

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col gap-4">
            <Logo inverted />
            <p className="max-w-sm text-sm leading-relaxed text-navy-foreground/60">
              전국 온라인으로 정책자금·기업인증 컨설팅을 제공하는 민간 컨설팅 업체입니다.
            </p>
          </div>
          <nav aria-label="푸터 메뉴">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <li>
                <Link href="/#policy-fund" className="text-navy-foreground/80 hover:text-navy-foreground">
                  서비스
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="text-navy-foreground/80 hover:text-navy-foreground">
                  이용 요금
                </Link>
              </li>
              <li>
                <Link href="/diagnosis" className="text-navy-foreground/80 hover:text-navy-foreground">
                  무료 사전진단
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="font-semibold text-navy-foreground hover:underline">
                  개인정보 처리방침
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <dl className="grid gap-x-8 gap-y-2 border-t border-navy-foreground/15 pt-8 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY_INFO.map((item) => (
            <div key={item.label} className="flex gap-2">
              <dt className="text-navy-foreground/50">{item.label}</dt>
              <dd className="text-navy-foreground/80">
                {item.href ? (
                  <a href={item.href} className="hover:text-navy-foreground hover:underline">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="rounded-xl border border-navy-foreground/15 p-5 text-xs leading-relaxed text-navy-foreground/60">
          <p className="font-semibold text-navy-foreground/80">고지 사항</p>
          <p className="mt-2">
            UP PARTNERS(업파트너스)는 정부기관, 공공기관 또는 정책자금 시행기관이 아닌 민간 컨설팅 업체입니다. 정책자금 및 기업인증의 심사·승인은 각 시행기관 및 인증기관이 결정하며, 당사는 승인 여부나 지원 금액을 보장하지 않습니다. 웹사이트의 사전진단 결과는 참고용 안내입니다.
          </p>
          <p className="mt-2">
            모든 컨설팅 요금은 부가세 별도이며, 대리 접수와 사업계획서 대필은 진행하지 않습니다(본인 신청 원칙). 특허 출원 대리는 제휴 변리사를 연결해 드립니다.
          </p>
        </div>

        <p className="text-xs text-navy-foreground/40">© UP PARTNERS. All rights reserved.</p>
      </div>
    </footer>
  )
}
