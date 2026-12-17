import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import { useState } from 'react'
import { cn } from '../../lib/cn'
import { Button } from './Button'

export type PaginationSize = 'sm' | 'md' | 'lg'

const tamanhos: Record<PaginationSize, { caixa: string; texto: string }> = {
  sm: { caixa: 'h-32 min-w-32', texto: 'text-ds-footnote' },
  md: { caixa: 'h-40 min-w-40', texto: 'text-ds-subheadline' },
  lg: { caixa: 'h-48 min-w-48', texto: 'text-ds-callout' },
}

export type PaginationProps = {
  /** Total de páginas. */
  count: number
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  /** Quantas páginas aparecem de cada lado da atual. */
  siblings?: number
  size?: PaginationSize
  /** Só anterior, "3 de 12" e próxima. Em telas estreitas a versão completa já se comporta assim. */
  compact?: boolean
  disabled?: boolean
  /** Nome da navegação para leitores de tela. */
  label?: string
  className?: string
}

/** Lista de páginas com reticências onde há salto: 1 … 4 5 6 … 12. */
function intervalo(total: number, atual: number, vizinhas: number): Array<number | 'inicio' | 'fim'> {
  /* Primeira, última, a atual com as vizinhas e as duas reticências. */
  const fixos = vizinhas * 2 + 5
  if (total <= fixos) return Array.from({ length: total }, (_, i) => i + 1)

  const esquerda = Math.max(atual - vizinhas, 1)
  const direita = Math.min(atual + vizinhas, total)
  const saltoInicio = esquerda > 3
  const saltoFim = direita < total - 2
  const sequencia = (de: number, ate: number) => Array.from({ length: ate - de + 1 }, (_, i) => de + i)

  if (!saltoInicio) return [...sequencia(1, fixos - 2), 'fim', total]
  if (!saltoFim) return [1, 'inicio', ...sequencia(total - (fixos - 3), total)]
  return [1, 'inicio', ...sequencia(esquerda, direita), 'fim', total]
}

/** Paginação: anterior, números e próxima. A página atual leva `aria-current="page"`. */
export function Pagination({
  count,
  page,
  defaultPage = 1,
  onPageChange,
  siblings = 1,
  size = 'md',
  compact = false,
  disabled = false,
  label = 'Paginação',
  className,
}: PaginationProps) {
  const [interna, setInterna] = useState(defaultPage)
  const total = Math.max(1, count)
  const atual = Math.min(Math.max(page ?? interna, 1), total)
  const medida = tamanhos[size]

  const ir = (nova: number) => {
    if (disabled || nova < 1 || nova > total || nova === atual) return
    if (page === undefined) setInterna(nova)
    onPageChange?.(nova)
  }

  const resumo = (
    <span aria-live="polite" className={cn('px-8 whitespace-nowrap text-ds-fg-secondary', medida.texto, disabled && 'text-ds-fg-disabled')}>
      <span className="sr-only">Página </span>
      <span className="font-ds-mono font-medium text-ds-fg">{atual}</span> de <span className="font-ds-mono">{total}</span>
    </span>
  )

  return (
    <nav aria-label={label} className={cn('flex items-center gap-4 font-ds-sans', className)}>
      <Button
        variant="ghost"
        size={size}
        iconOnly={ArrowLeft2}
        aria-label="Página anterior"
        disabled={disabled || atual === 1}
        onClick={() => ir(atual - 1)}
      />

      {compact ? (
        resumo
      ) : (
        <>
          <div className="sm:hidden">{resumo}</div>
          <ol role="list" className="hidden items-center gap-4 sm:flex">
            {intervalo(total, atual, siblings).map((item) =>
              typeof item === 'string' ? (
                <li key={item} aria-hidden="true" className={cn('flex items-end justify-center pb-8 text-ds-fg-subtle', medida.caixa, medida.texto)}>
                  …
                </li>
              ) : (
                <li key={item}>
                  <button
                    type="button"
                    aria-label={`Página ${item}`}
                    aria-current={item === atual ? 'page' : undefined}
                    aria-disabled={disabled || undefined}
                    onClick={() => ir(item)}
                    className={cn(
                      'ds-foco flex cursor-pointer items-center justify-center rounded-ds-full px-6 font-ds-mono font-medium transition-colors duration-200 ease-ds select-none',
                      'aria-disabled:cursor-not-allowed',
                      medida.caixa,
                      medida.texto,
                      item === atual
                        ? 'bg-ds-fg text-ds-fg-inverse aria-disabled:bg-ds-bg-muted aria-disabled:text-ds-fg-disabled'
                        : 'text-ds-fg-secondary hover:bg-ds-hover hover:text-ds-fg active:bg-ds-pressed aria-disabled:bg-transparent aria-disabled:text-ds-fg-disabled',
                    )}
                  >
                    {item}
                  </button>
                </li>
              ),
            )}
          </ol>
        </>
      )}

      <Button
        variant="ghost"
        size={size}
        iconOnly={ArrowRight2}
        aria-label="Próxima página"
        disabled={disabled || atual === total}
        onClick={() => ir(atual + 1)}
      />
    </nav>
  )
}
