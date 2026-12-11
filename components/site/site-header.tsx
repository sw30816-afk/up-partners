'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from './logo'

const NAV_ITEMS = [
  { href: '/#policy-fund', label: '정책자금 컨설팅' },
  { href: '/#finance', label: '금융 상담' },
  { href: '/#growth', label: '사업 성장 컨설팅' },
  { href: '/#certification', label: '기업인증 지원' },
  { href: '/#team', label: '대표 소개' },
  { href: '/#process', label: '진행절차' },
  { href: '/#pricing', label: '진행 범위' },
  { href: '/#faq', label: 'FAQ' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="UP PARTNERS 홈으로" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="주요 메뉴" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/diagnosis"
            className="hidden rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
          >
            무료 사전진단
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg text-foreground hover:bg-secondary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="모바일 메뉴" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 pb-2">
              <Link
                href="/diagnosis"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-lg bg-primary py-3 text-base font-semibold text-primary-foreground"
              >
                무료 사전진단 시작
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
