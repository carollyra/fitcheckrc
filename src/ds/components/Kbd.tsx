import { Fragment, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type KbdSize = 'sm' | 'md' | 'lg'

const tamanhos: Record<KbdSize, string> = {
  sm: 'h-20 min-w-20 px-4 text-ds-caption2',
  md: 'h-24 min-w-24 px-6 text-ds-caption1',
  lg: 'h-28 min-w-28 px-8 text-ds-footnote',
}

const tecla =
  'inline-flex items-center justify-center rounded-ds-xs border border-b-2 border-ds-border-strong bg-ds-bg-subtle font-ds-sans font-medium whitespace-nowrap text-ds-fg-secondary'

export type KbdProps = {
  size?: KbdSize
  /** Combinação de teclas, uma por item: `['⌘', 'K']`. */
  keys?: string[]
  /** O que vai entre as teclas da combinação, por exemplo "+". */
  separator?: ReactNode
  className?: string
  children?: ReactNode
}

/** Tecla de atalho. Com `keys`, desenha a combinação inteira dentro de um único `<kbd>`. */
export function Kbd({ size = 'md', keys, separator, className, children }: KbdProps) {
  if (!keys) return <kbd className={cn(tecla, tamanhos[size], className)}>{children}</kbd>

  return (
    <kbd className={cn('inline-flex items-center gap-4 font-ds-sans', className)}>
      {keys.map((nome, indice) => (
        <Fragment key={`${nome}-${indice}`}>
          {indice > 0 && separator && (
            <span aria-hidden="true" className="text-ds-caption1 text-ds-fg-subtle">
              {separator}
            </span>
          )}
          <kbd className={cn(tecla, tamanhos[size])}>{nome}</kbd>
        </Fragment>
      ))}
    </kbd>
  )
}
