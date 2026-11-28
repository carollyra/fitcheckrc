import { cn } from '../lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex w-logo shrink-0 items-baseline whitespace-nowrap font-display text-logo font-semibold tracking-logo text-neutral-900',
        className,
      )}
    >
      <span aria-hidden="true" className="text-primary-500">
        ✦&nbsp;
      </span>
      Fitcheck
    </span>
  )
}
