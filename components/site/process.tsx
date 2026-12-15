const STEPS = [
  { title: '무료 사전진단', body: '매출·업력·신용 상태 등 6가지 항목을 선택해 현재 상황을 확인합니다.' },
  { title: '상담 신청', body: '진단 내용을 바탕으로 상담 일정을 조율합니다.' },
  { title: '현황 상담', body: '매출, 대출, 사업 계획 등 실제 현황을 자세히 살펴봅니다.' },
  { title: '서비스 안내 및 계약', body: '필요한 서비스 범위와 비용을 서면으로 안내하고 동의 후 진행합니다.' },
  { title: '컨설팅 진행', body: '준비 방향과 체크리스트에 따라 단계별로 함께 준비합니다.' },
]

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-navy py-16 text-navy-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-semibold text-navy-foreground/60">상담 진행절차</p>
          <h2 id="process-title" className="text-balance text-2xl leading-snug font-bold tracking-tight md:text-3xl">
            진단부터 컨설팅까지, 투명하게 진행합니다
          </h2>
        </div>
        <ol className="mt-10 grid gap-3 md:grid-cols-5">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="lift lift-dark flex gap-4 rounded-xl border border-navy-foreground/15 p-5 md:flex-col md:gap-3"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-bold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-navy-foreground/70">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
