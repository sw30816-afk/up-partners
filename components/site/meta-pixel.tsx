'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { META_PIXEL_ID, fbqTrack } from '@/lib/meta-pixel'

/**
 * Meta Pixel 공식 스니펫. 픽셀을 초기화하고 첫 PageView를 보냅니다.
 * next/script의 afterInteractive 전략으로 페이지 본문 렌더를 막지 않고 실행됩니다.
 */
const PIXEL_SNIPPET = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`

/**
 * 모든 페이지에 한 번만 렌더링합니다(app/layout.tsx).
 * - 픽셀 로드와 첫 PageView
 * - 클라이언트 화면 이동(Next.js 라우팅)마다 PageView
 * - 자바스크립트가 꺼진 브라우저용 noscript 이미지
 */
export function MetaPixel() {
  const pathname = usePathname()
  const lastPathname = useRef<string | null>(null)

  useEffect(() => {
    // 첫 진입은 스니펫이 이미 PageView를 보냈으므로 건너뛰고, 화면 이동만 추가로 집계합니다.
    if (lastPathname.current === null) {
      lastPathname.current = pathname
      return
    }
    if (lastPathname.current === pathname) return
    lastPathname.current = pathname
    fbqTrack('PageView')
  }, [pathname])

  return (
    <>
      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: PIXEL_SNIPPET }}
      />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          alt=""
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  )
}
