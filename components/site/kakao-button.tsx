import { MessageCircle } from 'lucide-react'
import { KAKAO_CHAT_URL } from '@/lib/contact'
import { cn } from '@/lib/utils'

export function KakaoButton({
  className,
  label = '카카오톡 상담',
  onClick,
}: {
  className?: string
  label?: string
  onClick?: () => void
}) {
  return (
    <a
      href={KAKAO_CHAT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg bg-kakao px-6 py-4 text-base font-semibold text-kakao-foreground transition-opacity hover:opacity-90',
        className,
      )}
    >
      <MessageCircle className="size-5 fill-current" aria-hidden="true" />
      {label}
      <span className="sr-only">(새 창에서 카카오톡 채널 열림)</span>
    </a>
  )
}

export function KakaoFloatingButton() {
  return (
    <a
      href={KAKAO_CHAT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-kakao px-5 py-3.5 text-sm font-bold text-kakao-foreground shadow-lg ring-1 ring-kakao-foreground/10 transition-transform hover:-translate-y-0.5 md:right-6 md:bottom-6"
    >
      <MessageCircle className="size-5 fill-current" aria-hidden="true" />
      카카오톡 상담
      <span className="sr-only">(새 창에서 카카오톡 채널 열림)</span>
    </a>
  )
}
