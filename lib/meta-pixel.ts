/**
 * Meta Pixel(픽셀 ID 1830913901591354) 이벤트 전송 도우미.
 * 브라우저에서만 동작하며, 서버 렌더링 중에는 아무 것도 하지 않습니다.
 * 이름·연락처 같은 개인정보는 이벤트 파라미터로 절대 보내지 않습니다.
 */

export const META_PIXEL_ID = '1830913901591354'

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void
      queue?: unknown[]
      loaded?: boolean
      version?: string
    }
    _fbq?: unknown
  }
}

export type PixelEventName =
  | 'PageView'
  | 'ViewContent'
  | 'Lead'
  | 'CompleteRegistration'
  | 'Contact'
  | 'SubmitApplication'

export type PixelParams = Record<string, string | number | boolean>

/** 픽셀 라이브러리가 아직 준비되지 않았으면 false를 돌려주고 아무 것도 보내지 않습니다. */
export function fbqTrack(event: PixelEventName, params?: PixelParams): boolean {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return false
  if (params) window.fbq('track', event, params)
  else window.fbq('track', event)
  return true
}

const ONCE_PREFIX = 'upp:pixel:'

/**
 * 같은 브라우저 세션에서 같은 사건이 두 번 집계되지 않도록 한 번만 보냅니다.
 * (버튼 두 번 누르기, Strict Mode의 effect 중복 실행, 진단 재시작 등을 막습니다.)
 */
export function fbqTrackOnce(key: string, event: PixelEventName, params?: PixelParams): boolean {
  if (typeof window === 'undefined') return false
  const storageKey = ONCE_PREFIX + key
  try {
    if (window.sessionStorage.getItem(storageKey) === '1') return false
  } catch {
    // 저장소 접근이 막힌 브라우저에서도 발송 자체는 계속합니다.
  }
  if (!fbqTrack(event, params)) return false
  try {
    window.sessionStorage.setItem(storageKey, '1')
  } catch {
    /* 무시 */
  }
  return true
}
