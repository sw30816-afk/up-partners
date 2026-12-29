const STEPS = [
  { title: '무료 사전진단', body: '매출·업력·신용 상태 등 6가지 항목을 선택해 현재 상황을 확인합니다.' },
  { title: '상담 신청', body: '진단 내용을 바탕으로 전화·문자·화상 상담 일정을 조율합니다.' },
  { title: '현황 확인·패키지 안내', body: '현황을 확인하고 맞는 정찰제 패키지와 포함·제외 범위를 안내합니다.' },
  { title: '자료 정리·방향 검토', body: '매칭표·체크리스트를 받아 신청 자료를 정리하고, 사업계획서 작성 방향을 함께 검토합니다.' },
  { title: '온라인·전화 대응', body: '전화·화상으로 궁금한 점을 정리하고, 필요 시 1년 사업 성장 컨설팅을 별도로 안내합니다.' },
]

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-navy py-16 text-navy-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-semibold text-navy-foreground/60">상담 진행절차 · 전국 온라인</p>
          <h2 id="process-title" className="text-balance text-2xl leading-snug font-bold tracking-tight md:text-3xl">
            진단부터 대응까지, 투명하게 진행합니다
          </h2>
        </div>
        <ol className="mt-10 grid gap-3 md:grid-cols-5">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-xl border border-navy-foreground/15 p-5 md:flex-col md:gap-3"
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
