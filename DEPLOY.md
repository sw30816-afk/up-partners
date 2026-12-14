# 업파트너스 사이트 수정본 (2026-12-11, 2026-12-14 문구 수정)

## 2026-12-14 수정 내용

- 사업자 상태를 전제하던 문턱 표현을 사이트 전체에서 제거했습니다(layout 본문·OG·트위터 제목, schema 설명, llms.txt, hero, 사전진단 질문·결과, FAQ).
- 메인·메타 제목: `사업자 맞춤 정책자금 · 성장 컨설팅 | 업파트너스`
- 메인 설명: "지금 당장 자금이 필요하든 조건을 먼저 만들어 가야 하든, 현재 매출·업력·신용 상태에 맞춰 지금 가능한 자금과 1년 사업 성장 컨설팅 순서를 함께 설계합니다."
- 사전진단 결과에서 체납·연체가 남아 있어도 문을 닫지 않고, 1년 사업 성장 컨설팅·금융권 연계 솔루션으로 신용·재무 정비부터 시작하는 안내와 상담 신청으로 이어지게 했습니다.
- FAQ에서 사업자 기준을 묻던 질문을 "신용점수가 낮거나 당장 조건이 애매해도 상담할 수 있나요?"로 교체했습니다.
- `lib/schema.ts`의 `sameAs`에 인스타그램, 네이버 블로그 2곳, 리틀리를 추가했습니다.
- 네이버·구글 소유확인 메타태그와 `www.uppartners.co.kr` 표준 URL은 그대로 유지했습니다.

이 폴더는 기존 up-partners.vercel.app 사이트(v0 프로젝트)의 코드에 SEO·문구·진단 로직 수정을 반영한 버전입니다. 디자인과 사진(ceo-park.png, ceo-shin.png, consulting-desk.png)은 그대로 두었습니다.

## 반영한 것

**기술 SEO**
- `app/robots.ts` → `/robots.txt` 자동 생성 (`/privacy` 제외, sitemap 주소 포함)
- `app/sitemap.ts` → `/sitemap.xml` 자동 생성 (`/`, `/diagnosis`)
- `app/layout.tsx` → metadataBase, canonical, 네이버·카카오 공유용 OG/Twitter 태그, JSON-LD(ProfessionalService, WebSite)
- `app/page.tsx` → 홈에만 FAQPage 구조화 데이터(화면에 보이는 FAQ와 동일한 내용)
- `app/privacy/page.tsx` → `noindex, nofollow`
- `public/og-image.png` → 1200×630 공유 미리보기 이미지(새로 생성)

**메인 문구·CTA**
- H1 띄어쓰기 수정: "정책자금, 신청 전에 가능성부터 확인하세요."
- 첫 화면·메타 제목을 "사업자 맞춤 정책자금 · 성장 컨설팅"으로 통일(조건 문턱 표현 제거)
- 히어로 CTA를 `/diagnosis` 하나로 정리(서비스 범위 보기는 텍스트 링크로 축소)
- 안내 문구(고지)는 한 줄로 축약, 푸터 고지사항은 유지

**진단(/diagnosis)**
- 6문항으로 확장: 체납·연체 질문 추가, 기존 "신용 상황"은 "기존 대출 규모"로 정리
- 결과 분기
  - 체납·연체 없음 → 소진공 / 중진공 / 기보·신보 중 지금 검토할 창구를 업력·매출·희망 분야로 안내
  - 체납·연체 있음 → 1년 사업 성장 컨설팅·금융권 연계 솔루션으로 신용·재무 정비부터 시작 안내 + 준비 순서(납세증명서, 연체 해소 확인, 매출 자료 등)
  - 과거 이력 해소 / 미확인 → 확인할 곳 안내 후 같은 자금 창구 안내
- 상담 신청 화면에 "진단 결과 + 연락처 한 번에 복사" 버튼 추가(문자·메일 앱이 안 열릴 때 대비)

**서비스 범위 (가격 노출 없음)**
- 홈페이지·메타데이터·JSON-LD·`llms.txt`에서 모든 금액 표기를 제거했습니다.
- 섹션은 이름을 "서비스 범위 안내"(#pricing)로 두고, 각 과정에 포함되는 내용과 진행 방식만 보여줍니다.
- 비용은 "1차 상담에서 사업 조건을 확인한 뒤 범위별 개별 안내, 계약 전 서면 고지"로 통일했습니다.
- 기업인증 심사·등록 수수료는 컨설팅 비용에 포함되지 않는다는 점은 그대로 명시했습니다.
- 나중에 가격을 다시 노출하려면 `components/site/pricing.tsx`의 카드에 금액 항목을, `lib/faq.ts`의 요금 답변에 금액을, `lib/schema.ts`의 회사 구조화 데이터에 가격 범위를, `public/llms.txt`에 금액을 되살리면 됩니다.

## 배포 방법

1. **GitHub + Vercel (권장)**
   - GitHub에 새 저장소(`up-partners`)를 만들고 이 폴더를 올립니다.
   - Vercel에서 `Add New → Project → Import`로 그 저장소를 선택하면 자동 배포됩니다.
2. **로컬에서 바로 배포**
   ```
   pnpm install
   pnpm build
   npx vercel --prod
   ```

## 배포 후 30초 확인

- `https://up-partners.vercel.app/robots.txt` → `Sitemap: https://up-partners.vercel.app/sitemap.xml` 포함
- `https://up-partners.vercel.app/sitemap.xml` → `/`, `/diagnosis` 두 개
- 홈 페이지 소스에서 `rel="canonical"`, `og:image`, `application/ld+json` 확인
- 구글 서치콘솔·네이버 서치어드바이저에 `sitemap.xml` 제출

## 사장님이 정해 주실 것

- **공유 이미지**: `public/og-image.png`를 새로 만들었습니다. 다른 사진으로 바꾸려면 같은 이름으로 파일만 교체하면 됩니다.
