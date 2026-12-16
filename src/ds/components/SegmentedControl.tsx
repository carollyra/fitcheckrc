import { motion, useReducedMotion } from 'framer-motion'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'

export type SegmentedControlSize = 'sm' | 'md' | 'lg'
export type SegmentedControlOption = {
  value: string
  label: string
  icon?: Glifo
  /** Mostra só o ícone; o `label` vira o nome acessível. */
  iconOnly?: boolean
  disabled?: boolean
}

const tamanhos: Record<SegmentedControlSize, { trilho: string; item: string; quadrado: string; icone: 14 | 16 | 20 }> = {
  sm: { trilho: 'h-32', item: 'gap-6 px-12 text-ds-footnote', quadrado: 'w-28', icone: 14 },
  md: { trilho: 'h-40', item: 'gap-6 px-16 text-ds-subheadline', quadrado: 'w-36', icone: 16 },
  lg: { trilho: 'h-48', item: 'gap-8 px-20 text-ds-callout', quadrado: 'w-44', icone: 20 },
}

export type SegmentedControlProps = {
  options: SegmentedControlOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  size?: SegmentedControlSize
  /** Ocupa a largura do contêiner, com os itens em partes iguais. */
  fullWidth?: boolean
  disabled?: boolean
  /** Nome do grupo para leitores de tela. */
  'aria-label'?: string
  'aria-labelledby'?: string
  id?: string
  className?: string
}

/**
 * Escolha única entre poucas opções, como modos de visualização. É um radiogroup:
 * Tab entra no item marcado e as setas trocam a escolha.
 */
export function SegmentedControl({
  options,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  fullWidth = false,
  disabled = false,
  id: idExterno,
  className,
  ...resto
}: SegmentedControlProps) {
  const reduzir = useReducedMotion()
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const itens = useRef<Array<HTMLButtonElement | null>>([])
  const [interno, setInterno] = useState(defaultValue ?? options.find((opcao) => !opcao.disabled)?.value)
  const atual = value ?? interno
  const medida = tamanhos[size]

  const bloqueado = (opcao: SegmentedControlOption) => disabled || Boolean(opcao.disabled)
  const marcado = options.findIndex((opcao) => opcao.value === atual)
  // Sem item marcado, o primeiro habilitado recebe o Tab.
  const paradaDoTab = marcado >= 0 && !bloqueado(options[marcado]) ? marcado : options.findIndex((opcao) => !bloqueado(opcao))

  const escolher = (opcao: SegmentedControlOption) => {
    if (bloqueado(opcao) || opcao.value === atual) return
    setInterno(opcao.value)
    onValueChange?.(opcao.value)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLButtonElement>, indice: number) => {
    const livres = options.map((opcao, i) => (bloqueado(opcao) ? -1 : i)).filter((i) => i >= 0)
    const aqui = livres.indexOf(indice)
    const destino = {
      ArrowRight: livres[(aqui + 1) % livres.length],
      ArrowDown: livres[(aqui + 1) % livres.length],
      ArrowLeft: livres[(aqui - 1 + livres.length) % livres.length],
      ArrowUp: livres[(aqui - 1 + livres.length) % livres.length],
      Home: livres[0],
      End: livres[livres.length - 1],
    }[evento.key]
    if (destino === undefined) return
    evento.preventDefault()
    itens.current[destino]?.focus()
    escolher(options[destino])
  }

  return (
    <div
      id={id}
      role="radiogroup"
      aria-disabled={disabled || undefined}
      className={cn(
        'relative isolate items-stretch rounded-ds-full bg-ds-bg-muted p-2',
        fullWidth ? 'flex w-full' : 'inline-flex max-w-full',
        medida.trilho,
        className,
      )}
      {...resto}
    >
      {options.map((opcao, indice) => {
        const ativo = indice === marcado
        const parado = bloqueado(opcao)
        return (
          <button
            key={opcao.value}
            ref={(no) => {
              itens.current[indice] = no
            }}
            type="button"
            role="radio"
            aria-checked={ativo}
            aria-label={opcao.iconOnly ? opcao.label : undefined}
            aria-disabled={parado || undefined}
            tabIndex={indice === paradaDoTab ? 0 : -1}
            onClick={() => escolher(opcao)}
            onKeyDown={(evento) => aoTeclar(evento, indice)}
            className={cn(
              'ds-foco group/item relative flex min-w-0 items-center justify-center rounded-ds-full font-medium whitespace-nowrap select-none',
              'transition-colors duration-200 ease-ds',
              fullWidth && 'flex-1',
              opcao.iconOnly ? medida.quadrado : medida.item,
              parado
                ? 'cursor-not-allowed text-ds-fg-disabled'
                : ativo
                  ? 'cursor-default text-ds-fg'
                  : 'cursor-pointer text-ds-fg-muted hover:text-ds-fg',
            )}
          >
            {ativo && (
              <motion.span
                layoutId={`${id}-indicador`}
                aria-hidden="true"
                transition={reduzir ? { duration: 0 } : molaSuave}
                className={cn(
                  'absolute inset-0 -z-10 rounded-ds-full border border-ds-border bg-ds-surface-raised',
                  !parado && 'shadow-ds-1',
                )}
              />
            )}
            {opcao.icon && (
              <Icon
                icon={opcao.icon}
                size={medida.icone}
                className={cn(
                  'transition-transform duration-200 ease-ds motion-reduce:transform-none',
                  !parado && !ativo && 'group-hover/item:-translate-y-px group-active/item:scale-90',
                )}
              />
            )}
            {!opcao.iconOnly && <span className="truncate">{opcao.label}</span>}
          </button>
        )
      })}
    </div>
  )
}
