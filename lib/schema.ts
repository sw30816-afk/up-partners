import { FAQS } from './faq'

export const SITE_URL = 'https://www.uppartners.co.kr' 
export const SITE_NAME = '업파트너스'
export const SITE_DESCRIPTION =
  '지금 당장 자금이 필요하든 조건을 먼저 만들어 가야 하든, 현재 매출·업력·신용 상태에 맞춰 지금 가능한 자금과 1년 사업 성장 컨설팅 순서를 함께 설계합니다.'

/** Company-level structured data. Rendered once from the root layout. */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: 'UP PARTNERS',
  url: SITE_URL,
  description:
    '사업자의 매출·업력·신용 상태에 맞춰 정책자금 컨설팅과 1년 사업 성장 컨설팅을 제공하는 민간 경영·정책자금 컨설팅 업체입니다.',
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
  sameAs: [
    'https://pf.kakao.com/_UuumX',
    'https://www.instagram.com/up_partners_/',
    'https://blog.naver.com/uprightpilates',
    'https://blog.naver.com/up__partners',
    'https://litt.ly/uppartners',
  ],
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
