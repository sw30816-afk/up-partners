import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = 'left',
}: {
  eyebrow: string
  title: string
  description?: string
  id?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-3', align === 'center' && 'mx-auto items-center text-center')}>
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2 id={id} className="text-balance text-2xl leading-snug font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="text-pretty text-base leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  )
}
