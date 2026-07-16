import { cn } from '@/lib/utils'

type LoadingStateProps = {
  label?: string
  className?: string
}

function PulseBlock({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-[1.4rem] bg-[rgba(24,49,26,0.08)]', className)} />
}

export function PageLoadingState({ label = 'Loading page', className }: LoadingStateProps) {
  return (
    <div className={cn('mx-auto w-full max-w-[var(--editable-container)] px-4 py-12 sm:px-6 lg:px-8', className)} aria-live="polite" aria-busy="true">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">{label}</p>
      <PulseBlock className="mt-5 h-14 w-3/4 max-w-4xl rounded-full" />
      <PulseBlock className="mt-4 h-5 w-2/3 max-w-2xl rounded-full" />
      <div className="mt-8 columns-1 gap-5 md:columns-2 xl:columns-4">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="mb-5 break-inside-avoid rounded-[2rem] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-4">
            <PulseBlock className={`w-full ${item % 3 === 0 ? 'h-72' : 'h-56'}`} />
            <PulseBlock className="mt-4 h-5 w-4/5 rounded-full" />
            <PulseBlock className="mt-3 h-4 w-3/5 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function CardGridLoadingState({ count = 6, className }: LoadingStateProps & { count?: number }) {
  return (
    <div className={cn('grid gap-5 sm:grid-cols-2 lg:grid-cols-3', className)} aria-live="polite" aria-busy="true">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="rounded-[2rem] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-4">
          <PulseBlock className="h-52 w-full" />
          <PulseBlock className="mt-4 h-5 w-5/6 rounded-full" />
          <PulseBlock className="mt-3 h-4 w-2/3 rounded-full" />
          <PulseBlock className="mt-6 h-11 w-32 rounded-full" />
        </div>
      ))}
    </div>
  )
}

export function DetailLoadingState({ label = 'Loading detail', className }: LoadingStateProps) {
  return (
    <div className={cn('mx-auto grid w-full max-w-[var(--editable-container)] gap-8 px-4 py-12 lg:grid-cols-[1fr_0.9fr]', className)} aria-live="polite" aria-busy="true">
      <PulseBlock className="h-[28rem] w-full rounded-[2rem]" />
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">{label}</p>
        <PulseBlock className="mt-5 h-14 w-4/5 rounded-full" />
        <PulseBlock className="mt-5 h-4 w-full rounded-full" />
        <PulseBlock className="mt-3 h-4 w-5/6 rounded-full" />
        <PulseBlock className="mt-3 h-4 w-2/3 rounded-full" />
      </div>
    </div>
  )
}
