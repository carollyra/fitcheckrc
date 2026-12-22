import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'

export type TabsVariant = 'underline' | 'pill'
export type TabsSize = 'sm' | 'md' | 'lg'
export type TabsOrientation = 'horizontal' | 'vertical'
export type TabsActivation = 'automatic' | 'manual'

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
  sm: { underline: 'h-32 gap-6 px-4 text-ds-legenda', pill: 'h-28 gap-6 px-12 text-ds-legenda', icone: 14 },
  md: { underline: 'h-40 gap-8 px-4 text-ds-legenda', pill: 'h-32 gap-6 px-14 text-ds-legenda', icone: 16 },
  lg: { underline: 'h-48 gap-8 px-4 text-ds-corpo', pill: 'h-40 gap-8 px-20 text-ds-corpo', icone: 20 },
}

export type TabsProps = {
  items: TabItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  variant?: TabsVariant
  /** `sm` é o tamanho das barras de filtro, dentro de cabeçalhos e cartões. */
  size?: TabsSize
  /** Na vertical, as abas ficam empilhadas ao lado do painel e as setas para cima e para baixo andam entre elas. */
  orientation?: TabsOrientation
  /** `automatic` troca o painel junto com o foco; `manual` espera Enter ou Espaço, para painéis pesados. */
  activation?: TabsActivation
  /** As abas dividem a largura disponível por igual. */
  fullWidth?: boolean
  /** Nome do grupo de abas para leitores de tela. */
  label: string
  className?: string
}

/**
 * Abas no padrão WAI-ARIA: as setas andam entre as abas, Home e End vão às pontas.
 * O indicador desliza de uma aba para a outra com a mola suave; com menos movimento, só troca de lugar.
 */
export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  variant = 'underline',
  size = 'md',
  orientation = 'horizontal',
  activation = 'automatic',
  fullWidth = false,
  label,
  className,
}: TabsProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const lista = useRef<HTMLDivElement>(null)
  const [interno, setInterno] = useState(defaultValue ?? items.find((item) => !item.disabled)?.value)
  const atual = value ?? interno
  const medida = tamanhos[size]
  const ativa = items.find((item) => item.value === atual)
  const vertical = orientation === 'vertical'

  /* Em telas estreitas a lista rola de lado: a aba escolhida é trazida para dentro da área visível. */
  useEffect(() => {
    const rolavel = lista.current?.parentElement
    const aba = atual === undefined ? null : lista.current?.querySelector<HTMLElement>(`[data-valor="${CSS.escape(atual)}"]`)
    if (!rolavel || !aba || rolavel.scrollWidth <= rolavel.clientWidth) return
    const area = rolavel.getBoundingClientRect()
    const caixa = aba.getBoundingClientRect()
    if (caixa.left >= area.left + 4 && caixa.right <= area.right - 4) return
    const destino = rolavel.scrollLeft + (caixa.left - area.left) - (area.width - caixa.width) / 2
    rolavel.scrollTo({ left: destino, behavior: reduzir ? 'auto' : 'smooth' })
  }, [atual, reduzir])

  const escolher = (novo: string) => {
    if (value === undefined) setInterno(novo)
    if (novo !== atual) onValueChange?.(novo)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLDivElement>) => {
    const livres = items.filter((item) => !item.disabled)
    if (livres.length === 0) return
    /* Parte da aba com foco, que na ativação manual pode não ser a selecionada. */
    const focada = (evento.target as HTMLElement).closest<HTMLElement>('[role="tab"]')?.dataset.valor ?? atual
    const achada = livres.findIndex((item) => item.value === focada)
    const posicao = achada >= 0 ? achada : livres.findIndex((item) => item.value === atual)
    const proxima = livres[(posicao + 1) % livres.length]
    const anterior = livres[(posicao - 1 + livres.length) % livres.length]
    const teclas: Record<string, TabItem | undefined> = vertical
      ? { ArrowDown: proxima, ArrowUp: anterior, Home: livres[0], End: livres[livres.length - 1] }
      : { ArrowRight: proxima, ArrowLeft: anterior, Home: livres[0], End: livres[livres.length - 1] }
    const destino = teclas[evento.key]
    if (!destino) return
    evento.preventDefault()
    if (activation === 'automatic') escolher(destino.value)
    lista.current?.querySelector<HTMLElement>(`[data-valor="${CSS.escape(destino.value)}"]`)?.focus()
  }

  const transicao = reduzir ? { duration: 0 } : molaSuave

  return (
    <div className={cn('flex min-w-0 font-ds-sans', vertical ? 'flex-row items-start gap-24' : 'flex-col gap-16', className)}>
      {/* A folga de 4px deixa o anel de foco aparecer inteiro dentro da área que rola. */}
      <div
        className={cn(
          '-m-4 p-4',
          vertical ? 'shrink-0' : 'max-w-full overflow-x-auto [scrollbar-width:none]',
          !vertical && !fullWidth && variant === 'pill' && 'self-start',
        )}
      >
        <div
          ref={lista}
          role="tablist"
          aria-label={label}
          aria-orientation={orientation}
          onKeyDown={aoTeclar}
          className={cn(
            'relative flex',
            vertical ? 'flex-col' : 'flex-row',
            variant === 'underline'
              ? vertical
                ? 'gap-2 border-l border-ds-hairline'
                : 'gap-20 border-b border-ds-hairline'
              : cn('w-fit gap-2 bg-ds-recessed p-4', vertical ? 'rounded-ds-md' : 'rounded-ds-full'),
            fullWidth && !vertical && 'w-full',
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
                  'aria-disabled:cursor-not-allowed aria-disabled:text-ds-placeholder',
                  variant === 'underline' ? cn('rounded-ds-xs', medida.underline) : cn(vertical ? 'rounded-ds-sm' : 'rounded-ds-full', medida.pill),
                  vertical && 'justify-start',
                  vertical && variant === 'underline' && 'px-14',
                  selecionada ? 'text-ds-strong' : 'text-ds-subtle hover:text-ds-strong aria-disabled:hover:text-ds-placeholder',
                  fullWidth && !vertical && 'flex-1',
                )}
              >
                {selecionada && variant === 'pill' && (
                  <motion.span
                    layoutId={`${id}-indicador`}
                    transition={transicao}
                    className={cn('absolute inset-0 bg-ds-elevated shadow-ds-1', vertical ? 'rounded-ds-sm' : 'rounded-ds-full')}
                  />
                )}
                <span style={{ gap: 'inherit' }} className="relative inline-flex items-center">
                  {item.icon && <Icon icon={item.icon} size={medida.icone} />}
                  {item.label}
                  {item.count !== undefined && (
                    <span
                      className={cn(
                        'rounded-ds-xs px-6 text-ds-pequeno font-medium transition-colors duration-200 ease-ds',
                        selecionada ? 'bg-ds-brand-tint text-ds-link' : 'bg-ds-recessed text-ds-subtle',
                        variant === 'pill' && !selecionada && 'bg-ds-hairline',
                        item.disabled && 'text-ds-placeholder',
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
                    className={cn('absolute rounded-ds-full bg-ds-strong', vertical ? 'inset-y-4 -left-px w-2' : 'inset-x-0 -bottom-px h-2')}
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
          className={cn('ds-foco rounded-ds-sm text-ds-legenda text-ds-default', vertical && 'min-w-0 flex-1')}
        >
          {ativa.content}
        </div>
      )}
    </div>
  )
}
