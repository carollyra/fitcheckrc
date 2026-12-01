import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useModoDemo } from '../state/useModoDemo'

type LinkAppProps = {
  to: string
  /** Estado da navegação (ex.: de onde a pessoa veio). */
  state?: unknown
  children: ReactNode
  className?: string
  'aria-label'?: string
}

/** Link interno que, no modo demonstração, vira um elemento estático. */
export function LinkApp({ to, state, children, className, 'aria-label': ariaLabel }: LinkAppProps) {
  const demo = useModoDemo()

  if (demo) {
    return (
      <span className={className} aria-label={ariaLabel} role={ariaLabel ? 'img' : undefined}>
        {children}
      </span>
    )
  }

  return (
    <Link to={to} state={state} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  )
}
