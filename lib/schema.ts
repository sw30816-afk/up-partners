import { FAQS } from './faq'

export const SITE_URL = 'https://www.uppartners.co.kr' 'https://uppartners.co.kr'
export const SITE_NAME = '업파트너스'
export const SITE_DESCRIPTION =
  '국세·지방세 체납과 금융 연체가 없는 정상 사업자를 위한 정책자금 컨설팅. 매출·업력·기존 대출 현황을 확인하고 지금 검토할 수 있는 자금 방향과 준비 순서를 안내합니다.'

/** Company-level structured data. Rendered once from the root layout. */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: 'UP PARTNERS',
  url: SITE_URL,
  description:
    '정상 사업자를 위한 정책자금 컨설팅과 1년 사업 성장 컨설팅을 제공하는 민간 경영·정책자금 컨설팅 업체입니다.',
  telephone: '+82-10-3988-3321',
  email: 'smc3321@gmail.com',
  image: `${SITE_URL}/images/consulting-desk.png`,
  logo: `${SITE_URL}/icon-light-32x32.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '한들로 74, 7층',
    addressLocality: '검단구',
    addressRegion: '인천광역시',
    addressCountry: 'KR',
  },
  areaServed: { '@type': 'Country', name: '대한민국' },
  serviceType: ['정책자금 컨설팅', '사업 성장 컨설팅', '기업인증 지원'],
  knowsLanguage: 'ko',
  sameAs: ['https://pf.kakao.com/_UuumX'],
}

/** Site-level data for search engines. Rendered once from the root layout. */
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'ko-KR',
  publisher: { '@id': `${SITE_URL}/#organization` },
}

/**
 * FAQPage data. Built from the FAQ list that is actually rendered on the home
 * page so the structured data always matches visible content.
 */
export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}
