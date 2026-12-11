import { cn } from '@/lib/utils'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={cn(
          'flex size-8 items-end justify-center gap-0.5 rounded-md pb-1.5',
          inverted ? 'bg-primary' : 'bg-navy',
        )}
      >
        <span className="h-2 w-1 rounded-sm bg-primary-foreground/60" />
        <span className="h-3 w-1 rounded-sm bg-primary-foreground/80" />
        <span className="h-4 w-1 rounded-sm bg-primary-foreground" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-base font-extrabold tracking-tight',
            inverted ? 'text-navy-foreground' : 'text-foreground',
          )}
        >
          UP PARTNERS
        </span>
        <span
          className={cn(
            'mt-1 text-[11px] font-medium tracking-wide',
            inverted ? 'text-navy-foreground/60' : 'text-muted-foreground',
          )}
        >
          업파트너스
        </span>
      </span>
    </span>
  )
}
