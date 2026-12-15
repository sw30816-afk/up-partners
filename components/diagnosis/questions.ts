export type Option = { value: string; label: string; hint?: string }

export type QuestionId = 'bizType' | 'period' | 'revenue' | 'delinquency' | 'credit' | 'field'

export type Question = {
  id: QuestionId
  title: string
  description: string
  options: Option[]
}

export const QUESTIONS: Question[] = [
  {
    id: 'bizType',
    title: '사업자 유형을 선택해 주세요',
    description: '현재 운영 중인 사업자 형태를 알려주세요.',
    options: [
      { value: 'individual', label: '개인사업자' },
      { value: 'corporation', label: '법인사업자' },
      { value: 'preparing', label: '예비 창업자', hint: '사업자등록 전' },
    ],
  },
  {
    id: 'period',
    title: '사업 운영기간은 얼마나 되셨나요?',
    description: '사업자등록일 기준으로 선택해 주세요.',
    options: [
      { value: 'under1', label: '1년 미만' },
      { value: '1to3', label: '1년 이상 ~ 3년 미만' },
      { value: '3to7', label: '3년 이상 ~ 7년 미만' },
      { value: 'over7', label: '7년 이상' },
    ],
  },
  {
    id: 'revenue',
    title: '최근 1년 연매출 범위를 선택해 주세요',
    description: '정확하지 않아도 괜찮습니다. 대략적인 범위를 선택해 주세요.',
    options: [
      { value: 'none', label: '매출 없음' },
      { value: 'under100m', label: '1억원 미만' },
      { value: '100m-500m', label: '1억원 이상 ~ 5억원 미만' },
      { value: '500m-1b', label: '5억원 이상 ~ 10억원 미만' },
      { value: 'over1b', label: '10억원 이상' },
    ],
  },
  {
    id: 'delinquency',
    title: '국세·지방세 체납 또는 금융기관 연체가 있으신가요?',
    description:
      '정책자금은 대부분 체납·연체가 없는 사업자를 대상으로 하지만, 지금 조건이 달라도 1년 사업 성장 컨설팅으로 신용·재무 정비부터 함께 준비할 수 있습니다. 답변은 저장되지 않습니다.',
    options: [
      { value: 'none', label: '체납 · 연체 없음' },
      { value: 'resolved', label: '과거 이력은 있으나 현재는 해소', hint: '완납 · 연체 정리 완료' },
      { value: 'tax', label: '국세 · 지방세 체납 있음' },
      { value: 'loan', label: '금융기관 연체 있음' },
      { value: 'both', label: '체납과 연체 모두 있음' },
      { value: 'unknown', label: '확인해 본 적 없음' },
    ],
  },
  {
    id: 'credit',
    title: '현재 사업자 대출 규모는 어느 정도인가요?',
    description: '정책자금은 기존 대출을 함께 보므로 대략적인 규모를 알려주세요.',
    options: [
      { value: 'none', label: '사업자 대출 없음' },
      { value: 'under50m', label: '5천만원 미만' },
      { value: '50m-100m', label: '5천만원 이상 ~ 1억원 미만' },
      { value: 'over100m', label: '1억원 이상' },
      { value: 'unknown', label: '잘 모르겠음' },
    ],
  },
  {
    id: 'field',
    title: '희망 상담 분야를 선택해 주세요',
    description: '가장 관심 있는 분야 하나를 선택해 주세요.',
    options: [
      { value: 'fund', label: '정책자금 컨설팅' },
      { value: 'growth', label: '1년 사업 성장 컨설팅' },
      { value: 'cert', label: '기업인증 지원' },
      { value: 'undecided', label: '아직 정하지 못했어요' },
    ],
  },
]

export type Answers = Partial<Record<QuestionId, string>>

export function labelFor(id: QuestionId, value?: string) {
  const q = QUESTIONS.find((x) => x.id === id)
  return q?.options.find((o) => o.value === value)?.label ?? '-'
}

export type DelinquencyStatus = 'clean' | 'resolved' | 'blocked' | 'unknown'

/**
 * 체납·연체 응답을 네 가지 상태로 나눕니다.
 * blocked: 체납 또는 연체가 남아 있어 정책자금 요건 충족이 어려운 경우
 */
export function delinquencyStatus(a: Answers): DelinquencyStatus {
  switch (a.delinquency) {
    case 'none':
      return 'clean'
    case 'resolved':
      return 'resolved'
    case 'tax':
    case 'loan':
    case 'both':
      return 'blocked'
    default:
      return 'unknown'
  }
}

export type Track = { org: string; program: string; why: string }
export type PrepStep = { title: string; body: string }

/**
 * 체납·연체 없음 또는 해소 응답에 대해 업력·매출·희망 분야로
 * 검토 우선순위를 나눈 자금 창구입니다. 실제 대상 여부는 공고별 요건으로 확인합니다.
 */
export function recommendedTracks(a: Answers): Track[] {
  const preparing = a.bizType === 'preparing'
  const early = a.period === 'under1'
  const over1b = a.revenue === 'over1b'
  const upperMid = a.revenue === '500m-1b'
  const tracks: Track[] = []

  // 소진공 자금은 사업자등록 후 신청할 수 있어 예비창업자는 제외합니다.
  if (!preparing && !over1b) {
    tracks.push({
      org: '소상공인시장진흥공단(소진공)',
      program: '일반경영안정자금 등 소상공인 정책자금',
      why: early
        ? '일반경영안정자금은 업력 제한 없이 신청할 수 있어, 사업 초기에도 확인할 수 있는 자금입니다.'
        : '업력과 연매출이 소상공인 기준에 들어오면 가장 먼저 확인하는 자금입니다.',
    })
  }

  tracks.push({
    org: '중소벤처기업진흥공단(중진공)',
    program: early || preparing ? '창업기반지원자금(업력 7년 미만)' : '시설 · 운전자금',
    why: preparing
      ? '예비창업자도 신청할 수 있는 자금으로, 창업 전 사업계획을 세울 때 함께 비교해 볼 수 있습니다.'
      : early
        ? '업력 7년 미만 창업기업을 위한 자금으로, 초기 자금 계획을 세울 때 함께 비교해 볼 수 있습니다.'
        : over1b || upperMid
          ? '매출 규모가 커지는 단계라면 소상공인 자금보다 중진공 자금의 요건이 더 잘 맞을 수 있습니다.'
          : '시설·설비 투자나 운전자금이 필요할 때 업력·매출 조건을 함께 확인합니다.',
  })

  const guaranteeTracks: Track[] = [
    {
      org: '기술보증기금(기보)',
      program: '기술보증',
      why: '특허·기술개발·프로그램 개발 등 기술성이 있으면 기술평가 기반 보증을 먼저 검토합니다.',
    },
    {
      org: '신용보증기금(신보)',
      program: preparing ? '예비창업가 육성보증' : '신용보증',
      why: preparing
        ? '창업 전 6개월 이내 예비창업자를 위한 보증으로, 사업자등록 전에도 확인할 수 있습니다.'
        : '담보가 부족할 때 보증서로 은행 자금을 연결하는 방법입니다.',
    },
  ]

  if (a.field === 'cert' || preparing) {
    tracks.push(...guaranteeTracks)
  } else {
    tracks.push({
      org: '기술보증기금(기보) · 신용보증기금(신보)',
      program: '기술보증 · 신용보증',
      why: '은행 대출만으로 부족할 때 보증서로 한도를 보완합니다. 기술·특허가 있으면 기보, 담보가 부족하면 신보 쪽을 먼저 봅니다.',
    })
  }

  return tracks
}

/** 자금 창구와 함께 확인해야 할 조건입니다. */
export function trackCaveats(a: Answers): string[] {
  const caveats: string[] = []

  if (a.bizType === 'preparing') {
    caveats.push('예비창업자는 소진공 자금을 신청할 수 없어, 사업자등록 전에는 중진공과 보증기관 쪽을 확인합니다.')
  } else {
    caveats.push(
      '소상공인(상시근로자 5인 미만, 제조업·건설업·운수업 등은 10인 미만)은 제조업·혁신성장 분야 등 예외가 아니면 중진공 융자 대상에서 제외됩니다. 이 경우 소진공 자금과 보증기관을 먼저 봅니다.',
    )
  }
  if (a.revenue === 'over1b') {
    caveats.push(
      '연매출 10억원 이상이면 업종에 따라 소상공인 기준을 넘을 수 있어, 소진공 자금은 공고별 매출 기준을 먼저 확인해야 합니다.',
    )
  }
  if (a.period === 'under1') {
    caveats.push('업력 1년 미만은 창업기반 자금 위주로 접수되며, 사업계획서 비중이 큽니다.')
  }
  if (a.credit === 'over100m') {
    caveats.push('기존 대출이 1억원 이상이면 총 부채와 상환 능력을 함께 보므로, 잔액·금리·월 상환액을 정리해 두세요.')
  }
  caveats.push('업종·업력·매출 조건과 접수 기간은 공고마다 다르므로, 신청 전 해당 공고 요건을 확인합니다.')

  return caveats
}

/** 체납·연체가 남아 있을 때, 재신청 전에 준비할 순서입니다. */
export function prepSteps(a: Answers): PrepStep[] {
  const steps: PrepStep[] = []

  if (a.delinquency === 'tax' || a.delinquency === 'both') {
    steps.push({
      title: '국세·지방세 체납 해소',
      body: '홈택스와 위택스에서 체납 내역을 확인해 완납하고, 국세·지방세 납세증명서를 발급받아 두세요. 분납이나 징수유예 중이라면 시행기관이 인정하는 서류가 있는지 공고 요건을 먼저 확인해야 합니다.',
    })
  }

  if (a.delinquency === 'loan' || a.delinquency === 'both') {
    steps.push({
      title: '금융기관 연체 해소',
      body: '연체 중인 대출을 모두 정리한 뒤, 연체 정보가 신용평가사(NICE·KCB)에 반영 해제되었는지 확인하세요. 해소 직후에는 반영까지 시간이 걸릴 수 있습니다.',
    })
  }

  steps.push({
    title: '매출·재무 자료 정리',
    body: '부가세 과세표준증명, 재무제표, 사업장 임대차계약서 등 매출과 사업 규모를 확인할 수 있는 자료를 모아 두세요.',
  })

  if (a.credit !== 'none') {
    steps.push({
      title: '기존 대출 현황 정리',
      body: '대출 잔액, 금리, 월 상환액을 표로 정리해 두면 해소 후 신청 가능한 한도와 상환 계획을 함께 계산할 수 있습니다.',
    })
  }

  steps.push({
    title: '다음 공고 일정에 맞춰 재신청',
    body: '해소가 끝나면 사전진단을 다시 받아 자금 방향을 확인하고, 접수 기간이 열린 공고에 맞춰 서류를 준비합니다.',
  })

  return steps
}

/** 결과 화면과 상담 신청 요약에서 쓰는 질문별 짧은 이름입니다. */
export const QUESTION_SHORT_LABELS: Record<QuestionId, string> = {
  bizType: '사업자 유형',
  period: '운영기간',
  revenue: '연매출 범위',
  delinquency: '체납 · 연체',
  credit: '기존 대출 규모',
  field: '희망 상담 분야',
}

/** 사전진단 응답을 화면 표시·전송에 함께 쓰는 { 이름, 답변 라벨 } 목록으로 만듭니다. */
export function answerSummaryRows(a: Answers) {
  return QUESTIONS.map((q) => ({ label: QUESTION_SHORT_LABELS[q.id], value: labelFor(q.id, a[q.id]) }))
}

/**
 * 상담에서 함께 살펴볼 내용입니다. 승인 가능성 평가가 아닌 참고 안내입니다.
 */
export function referenceNotes(a: Answers): string[] {
  const notes: string[] = []

  if (a.bizType === 'preparing') {
    notes.push('사업자등록 전이라면 예정 업종과 사업 계획이 공고 요건에 영향을 주므로, 창업할 업종을 먼저 정리해 두시면 상담이 구체적으로 진행됩니다.')
  } else if (a.period === 'under1') {
    notes.push('업력 1년 미만은 창업기반 자금 위주로 확인하게 되므로, 사업 개시일과 첫 매출 시점을 정리해 두세요.')
  } else if (a.period === 'over7') {
    notes.push('업력이 긴 경우 공고별 업력 조건과 최근 매출 흐름을 함께 확인합니다.')
  } else {
    notes.push('업력과 업종에 따라 확인할 공고 조건이 달라지므로, 상담에서 현재 기준에 맞는 항목을 함께 정리합니다.')
  }

  if (a.revenue === 'none') {
    notes.push('매출이 아직 없다면 사업계획과 향후 매출 계획을 구체화하는 것이 준비의 출발점이 될 수 있습니다.')
  } else {
    notes.push('부가세 과세표준증명 등 매출을 확인할 수 있는 자료를 미리 준비해 두시면 상담이 더 구체적으로 진행됩니다.')
  }

  if (a.credit === 'over100m') {
    notes.push('기존 대출이 1억원 이상이면 총 부채와 월 상환액을 정리해 오시면 한도와 상환 계획을 함께 계산할 수 있습니다.')
  } else if (a.credit === 'unknown') {
    notes.push('현재 대출 현황을 정확히 확인해 두시면 준비 방향을 정하는 데 도움이 됩니다.')
  } else if (a.credit !== 'none') {
    notes.push('기존 대출 현황을 정리해 두시면 상담 시 자금 준비 계획을 함께 세우기 수월합니다.')
  }

  if (a.field === 'growth') {
    notes.push('1년 사업 성장 컨설팅은 분기별 점검을 통해 자금 준비와 매출 구조 개선을 함께 관리하는 방식으로 진행됩니다.')
  } else if (a.field === 'cert') {
    notes.push('기업인증은 종류별로 요건이 다르므로, 상담에서 사업 내용에 맞는 인증과 준비 우선순위를 함께 검토합니다.')
  } else if (a.field === 'undecided') {
    notes.push('상담 분야가 정해지지 않았다면 현황 상담 후 필요한 서비스를 안내받으실 수 있습니다.')
  } else {
    notes.push('정책자금은 접수 기간이 정해져 있어, 공고 일정에 맞춘 준비 순서를 함께 확인합니다.')
  }

  return notes
}
