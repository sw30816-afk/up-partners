import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'

export const metadata: Metadata = {
  title: '개인정보 처리방침',
  description: 'UP PARTNERS(업파트너스) 개인정보 처리방침',
  alternates: {
    canonical: '/privacy',
  },
  robots: {
    index: false,
    follow: false,
  },
}

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: '1. 개인정보 수집 방법',
    body: (
      <p>
        웹사이트의 무료 사전진단 응답과 상담 신청 화면에 입력된 정보는 당사 서버로 전송되거나 저장되지 않습니다. 정보주체가 개인정보 수집·이용에 동의한 후, 본인의 휴대폰 문자·메일 또는 전화로 직접 전달한 정보만 수집합니다.
      </p>
    ),
  },
  {
    title: '2. 수집하는 개인정보 항목',
    body: (
      <ul className="flex list-disc flex-col gap-1 pl-5">
        <li>필수: 성함, 연락처</li>
        <li>선택(별도 동의 시): 사업자 유형, 운영기간, 연매출 범위, 기존 대출 및 신용 상황, 희망 상담 분야</li>
        <li>상담 과정에서 정보주체가 직접 제공하는 사업 관련 자료</li>
      </ul>
    ),
  },
  {
    title: '3. 개인정보의 수집 및 이용 목적',
    body: (
      <ul className="flex list-disc flex-col gap-1 pl-5">
        <li>상담 신청 접수 및 상담 일정 안내</li>
        <li>상담 내용에 따른 서비스 안내</li>
        <li>문의 응대 및 분쟁 처리를 위한 기록 보존</li>
      </ul>
    ),
  },
  {
    title: '4. 보유 및 이용 기간',
    body: (
      <p>
        상담 신청 정보는 상담 종료 후 1년간 보관한 뒤 지체 없이 파기하며, 정보주체가 삭제를 요청하면 즉시 파기합니다. 다만 계약이 체결된 경우 「전자상거래 등에서의 소비자보호에 관한 법률」 등 관계 법령에 따라 정해진 기간 동안 보관합니다.
      </p>
    ),
  },
  {
    title: '5. 개인정보의 제3자 제공',
    body: (
      <p>
        당사는 정보주체의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 법령에 특별한 규정이 있는 경우에는 예외로 합니다.
      </p>
    ),
  },
  {
    title: '6. 개인정보 처리의 위탁',
    body: <p>현재 위탁 중인 업무는 없습니다. 위탁이 필요한 경우 수탁자와 위탁 업무 내용을 사전에 고지합니다.</p>,
  },
  {
    title: '7. 정보주체의 권리와 행사 방법',
    body: (
      <p>
        정보주체는 언제든지 개인정보 열람, 정정, 삭제, 처리정지를 요구할 수 있으며, 당사는 관련 법령에 따라 지체 없이 조치합니다.
      </p>
    ),
  },
  {
    title: '8. 개인정보의 파기',
    body: (
      <p>
        전자적 파일 형태의 정보는 복구할 수 없는 방법으로 삭제하며, 종이 문서는 분쇄하거나 소각하여 파기합니다.
      </p>
    ),
  },
  {
    title: '9. 개인정보의 안전성 확보 조치',
    body: (
      <p>
        정식 수집 기능 제공 시 전송 구간 암호화, 접근 권한 관리, 접속 기록 보관 등 관련 법령이 요구하는 안전성 확보 조치를 적용합니다.
      </p>
    ),
  },
  {
    title: '10. 개인정보 보호책임자',
    body: (
      <ul className="flex flex-col gap-1">
        <li>성명: 신민철 (대표)</li>
        <li>
          연락처: <a href="tel:010-3988-3321" className="underline underline-offset-2">010-3988-3321</a>
        </li>
        <li>
          이메일: <a href="mailto:smc3321@gmail.com" className="underline underline-offset-2">smc3321@gmail.com</a>
        </li>
      </ul>
    ),
  },
  {
    title: '11. 권익침해 구제 방법',
    body: (
      <p>
        개인정보 침해에 대한 신고나 상담이 필요한 경우 개인정보침해신고센터(국번 없이 118), 개인정보분쟁조정위원회(1833-6972) 등에 문의하실 수 있습니다.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="py-12 md:py-20">
        <article className="mx-auto flex max-w-3xl flex-col gap-10 px-5">
          <header className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-primary">UP PARTNERS 업파트너스</p>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">개인정보 처리방침</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              UP PARTNERS(업파트너스, 이하 &apos;당사&apos;)는 「개인정보 보호법」 등 관련 법령을 준수하며, 정보주체의 개인정보를 보호하기 위해 다음과 같이 개인정보 처리방침을 수립·공개합니다.
            </p>
          </header>
          {SECTIONS.map((s) => (
            <section key={s.title} className="flex flex-col gap-3 border-t border-border pt-6">
              <h2 className="text-lg font-bold">{s.title}</h2>
              <div className="text-sm leading-relaxed text-muted-foreground [&_strong]:text-foreground">{s.body}</div>
            </section>
          ))}
          <p className="rounded-xl bg-secondary p-5 text-sm leading-relaxed text-muted-foreground">
            시행일: 2026년 12월 7일
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
