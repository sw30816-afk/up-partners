'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: ReactNode
  className?: string
  /** 등장을 조금 늦추고 싶을 때의 지연(ms) */
  delay?: number
}

/**
 * 스크롤로 화면에 들어올 때 부드럽게 떠오르는 래퍼입니다.
 *
 * - 첫 페인트(SSR) 결과는 항상 보이는 상태라 자바스크립트가 없거나 느려도 콘텐츠가 가려지지 않습니다.
 * - 마운트 시점에 이미 화면 안에 보이는 요소는 그대로 두고(깜박임 방지),
 *   화면 밖에 있는 요소만 숨긴 뒤 IntersectionObserver로 나타냅니다.
 * - prefers-reduced-motion: reduce 사용자는 모션 없이 바로 표시됩니다.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof window === 'undefined') return
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // 이미 화면에 보이는 부분은 건드리지 않습니다.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) return

    setHidden(true)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHidden(false)
            observer.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn('reveal', hidden && 'reveal-enter', className)}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  )
}
