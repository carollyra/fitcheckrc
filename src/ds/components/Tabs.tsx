import { motion, useReducedMotion } from 'framer-motion'
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'

export type TabsVariant = 'underline' | 'pill'
export type TabsSize = 'sm' | 'md' | 'lg'

export type TabItem = {
  value: string
  label: string
  icon?: Glifo
  /** Contador ao lado do rótulo. */
  count?: number
  disabled?: boolean
  /** Conteúdo do painel. Sem ele, o painel fica por conta de quem usa. */
  content?: ReactNode
}

const tamanhos: Record<TabsSize, { underline: string; pill: string; icone: 14 | 16 | 20 }> = {
  sm: { underline: 'h-32 gap-6 px-4 text-ds-footnote', pill: 'h-28 gap-6 px-12 text-ds-footnote', icone: 14 },
  md: { underline: 'h-40 gap-8 px-4 text-ds-subheadline', pill: 'h-32 gap-6 px-14 text-ds-subheadline', icone: 16 },
  lg: { underline: 'h-48 gap-8 px-4 text-ds-callout', pill: 'h-40 gap-8 px-20 text-ds-callout', icone: 20 },
}

export type TabsProps = {
  items: TabItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  variant?: TabsVariant
  size?: TabsSize
  /** As abas dividem a largura disponível por igual. */
  fullWidth?: boolean
  /** Nome do grupo de abas para leitores de tela. */
  label: string
  className?: string
}

/**
 * Abas com ativação automática: as setas movem o foco e já trocam o painel.
 * O indicador desliza de uma aba para a outra com a mola suave.
 */
export function Tabs({ items, value, defaultValue, onValueChange, variant = 'underline', size = 'md', fullWidth = false, label, className }: TabsProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const lista = useRef<HTMLDivElement>(null)
  const [interno, setInterno] = useState(defaultValue ?? items.find((item) => !item.disabled)?.value)
  const atual = value ?? interno
  const medida = tamanhos[size]
  const ativa = items.find((item) => item.value === atual)

  const escolher = (novo: string) => {
    if (value === undefined) setInterno(novo)
    if (novo !== atual) onValueChange?.(novo)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLDivElement>) => {
    const livres = items.filter((item) => !item.disabled)
    const posicao = livres.findIndex((item) => item.value === atual)
    const destino = {
      ArrowRight: livres[(posicao + 1) % livres.length],
      ArrowLeft: livres[(posicao - 1 + livres.length) % livres.length],
      Home: livres[0],
      End: livres[livres.length - 1],
    }[evento.key]
    if (!destino) return
    evento.preventDefault()
    escolher(destino.value)
    lista.current?.querySelector<HTMLElement>(`[data-valor="${CSS.escape(destino.value)}"]`)?.focus()
  }

  const transicao = reduzir ? { duration: 0 } : molaSuave

  return (
    <div className={cn('flex min-w-0 flex-col gap-16 font-ds-sans', className)}>
      {/* A folga de 4px deixa o anel de foco aparecer inteiro dentro da área que rola. */}
      <div className={cn('-m-4 overflow-x-auto p-4', !fullWidth && variant === 'pill' && 'self-start', 'max-w-full')}>
        <div
          ref={lista}
          role="tablist"
          aria-label={label}
          aria-orientation="horizontal"
          onKeyDown={aoTeclar}
          className={cn(
            'relative flex',
            variant === 'underline' ? 'gap-20 border-b border-ds-border' : 'w-fit gap-2 rounded-ds-full bg-ds-bg-muted p-4',
            fullWidth && 'w-full',
          )}
        >
          {items.map((item) => {
            const selecionada = item.value === atual
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                id={`${id}-aba-${item.value}`}
                data-valor={item.value}
                aria-selected={selecionada}
                aria-controls={item.content !== undefined ? `${id}-painel-${item.value}` : undefined}
                aria-disabled={item.disabled || undefined}
                tabIndex={selecionada ? 0 : -1}
                onClick={() => !item.disabled && escolher(item.value)}
                className={cn(
                  'ds-foco group/aba relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap transition-colors duration-200 ease-ds select-none',
                  'aria-disabled:cursor-not-allowed aria-disabled:text-ds-fg-disabled',
                  variant === 'underline' ? cn('rounded-ds-xs', medida.underline) : cn('rounded-ds-full', medida.pill),
                  selecionada ? 'text-ds-fg' : 'text-ds-fg-muted hover:text-ds-fg aria-disabled:hover:text-ds-fg-disabled',
                  fullWidth && 'flex-1',
                )}
              >
                {selecionada && variant === 'pill' && (
                  <motion.span
                    layoutId={`${id}-indicador`}
                    transition={transicao}
                    className="absolute inset-0 rounded-ds-full bg-ds-surface-raised shadow-ds-1"
                  />
                )}
                <span style={{ gap: 'inherit' }} className="relative inline-flex items-center">
                  {item.icon && <Icon icon={item.icon} size={medida.icone} />}
                  {item.label}
                  {item.count !== undefined && (
                    <span
                      className={cn(
                        'rounded-ds-xs px-6 font-ds-mono text-ds-caption2 font-medium transition-colors duration-200 ease-ds',
                        selecionada ? 'bg-ds-brand-subtle text-ds-brand-fg' : 'bg-ds-bg-muted text-ds-fg-muted',
                        variant === 'pill' && !selecionada && 'bg-ds-border',
                        item.disabled && 'text-ds-fg-disabled',
                      )}
                    >
                      {item.count}
                    </span>
                  )}
                </span>
                {selecionada && variant === 'underline' && (
                  <motion.span
                    layoutId={`${id}-indicador`}
                    transition={transicao}
                    className="absolute inset-x-0 -bottom-px h-2 rounded-ds-full bg-ds-fg"
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {ativa?.content !== undefined && (
        <div
          role="tabpanel"
          id={`${id}-painel-${ativa.value}`}
          aria-labelledby={`${id}-aba-${ativa.value}`}
          tabIndex={0}
          className="ds-foco rounded-ds-sm text-ds-subheadline text-ds-fg-secondary"
        >
          {ativa.content}
        </div>
      )}
    </div>
  )
}
