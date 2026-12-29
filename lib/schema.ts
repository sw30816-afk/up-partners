import { FAQS } from './faq'

export const SITE_URL = 'https://www.uppartners.co.kr' 
export const SITE_NAME = '업파트너스'
export const SITE_DESCRIPTION =
  '전국 온라인으로 진행하는 업파트너스 정책자금·기업인증 컨설팅. 소상공인 정책자금 가이드 30만 원, 중소기업 60만 원, 벤처인증·연구소설립 100만 원~(부가세 별도) 정찰제로 맞춤 자금 매칭표·서류 체크리스트·사업계획서 방향성 검토·온라인·전화 대응을 제공합니다.'

/** Company-level structured data. Rendered once from the root layout. */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: 'UP PARTNERS',
  url: SITE_URL,
  description:
    '전국 온라인으로 정책자금·기업인증 컨설팅을 제공하는 민간 경영·정책자금 컨설팅 업체입니다. 소상공인 정책자금 가이드 30만 원, 중소기업 정책자금 가이드 60만 원, 벤처인증·연구소설립 컨설팅 100만 원~(부가세 별도) 정찰제로 진행합니다.',
  priceRange: '30만 원~100만 원+ (부가세 별도)',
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
  serviceType: ['정책자금 컨설팅', '중소기업 정책자금 컨설팅', '벤처인증·연구소설립 컨설팅', '기업인증 지원', '사업 성장 컨설팅'],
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
