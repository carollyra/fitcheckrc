import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { cn } from '../../lib/cn'
import { molaBrincalhona, pressionar } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'

export type ToggleGroupSize = 'sm' | 'md' | 'lg'
export type ToggleGroupOption = {
  value: string
  label: string
  icon?: Glifo
  /** Mostra só o ícone; o `label` vira o nome acessível. */
  iconOnly?: boolean
  disabled?: boolean
}

const tamanhos: Record<ToggleGroupSize, { grupo: string; caixa: string; quadrado: string; icone: 14 | 16 | 20 }> = {
  sm: { grupo: 'gap-4', caixa: 'h-32 gap-6 px-12 text-ds-footnote', quadrado: 'size-32', icone: 14 },
  md: { grupo: 'gap-6', caixa: 'h-40 gap-8 px-16 text-ds-subheadline', quadrado: 'size-40', icone: 16 },
  lg: { grupo: 'gap-8', caixa: 'h-48 gap-8 px-20 text-ds-callout', quadrado: 'size-48', icone: 20 },
}

type Comum = {
  options: ToggleGroupOption[]
  size?: ToggleGroupSize
  disabled?: boolean
  /** Nome do grupo para leitores de tela. */
  'aria-label'?: string
  'aria-labelledby'?: string
  id?: string
  className?: string
}

type Unico = Comum & {
  /** `single` deixa no máximo um item ligado (e permite desligar todos); `multiple` liga vários. */
  type?: 'single'
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
}

type Varios = Comum & {
  type: 'multiple'
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

export type ToggleGroupProps = Unico | Varios

const paraLista = (valor: string | string[] | null | undefined) => (valor == null ? [] : Array.isArray(valor) ? valor : [valor])

/**
 * Botões que ligam e desligam, como filtros e formatação. Diferente do SegmentedControl,
 * aqui nada precisa estar ligado, e em `multiple` vários podem estar.
 */
export function ToggleGroup(props: ToggleGroupProps) {
  const { options, size = 'md', disabled = false, className, type: _tipo, value: _valor, defaultValue, onValueChange: _aoMudar, ...resto } = props
  const reduzir = useReducedMotion()
  const [interno, setInterno] = useState(() => paraLista(defaultValue))
  const ligados = props.value !== undefined ? paraLista(props.value) : interno
  const medida = tamanhos[size]

  const alternar = (valor: string) => {
    const estava = ligados.includes(valor)
    if (props.type === 'multiple') {
      const novos = estava ? ligados.filter((item) => item !== valor) : [...ligados, valor]
      setInterno(novos)
      props.onValueChange?.(novos)
    } else {
      setInterno(estava ? [] : [valor])
      props.onValueChange?.(estava ? null : valor)
    }
  }

  return (
    <div role="group" className={cn('inline-flex max-w-full flex-wrap', medida.grupo, className)} {...resto}>
      {options.map((opcao) => {
        const ligado = ligados.includes(opcao.value)
        const parado = disabled || Boolean(opcao.disabled)
        return (
          <motion.button
            key={opcao.value}
            type="button"
            aria-pressed={ligado}
            aria-label={opcao.iconOnly ? opcao.label : undefined}
            aria-disabled={parado || undefined}
            whileTap={parado || reduzir ? undefined : pressionar}
            transition={molaBrincalhona}
            onClick={() => !parado && alternar(opcao.value)}
            className={cn(
              'ds-foco inline-flex shrink-0 items-center justify-center rounded-ds-sm border font-medium whitespace-nowrap select-none',
              'transition-colors duration-200 ease-ds',
              opcao.iconOnly ? medida.quadrado : medida.caixa,
              parado
                ? cn('cursor-not-allowed text-ds-fg-disabled', ligado ? 'border-ds-border bg-ds-bg-muted' : 'border-ds-border bg-ds-surface')
                : ligado
                  ? 'cursor-pointer border-ds-brand bg-ds-brand-subtle text-ds-brand-fg hover:bg-ds-brand-subtle-hover'
                  : 'cursor-pointer border-ds-border-strong bg-ds-surface text-ds-fg-secondary hover:bg-ds-bg-muted hover:text-ds-fg active:bg-ds-border',
            )}
          >
            {opcao.icon && (
              <motion.span
                initial={false}
                animate={{ rotate: ligado && !reduzir ? [0, -12, 0] : 0 }}
                transition={molaBrincalhona}
                className="flex"
              >
                <Icon icon={opcao.icon} size={medida.icone} variant={ligado ? 'Bold' : 'Linear'} />
              </motion.span>
            )}
            {!opcao.iconOnly && opcao.label}
          </motion.button>
        )
      })}
    </div>
  )
}
