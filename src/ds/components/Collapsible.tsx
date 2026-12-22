import { ArrowDown2 } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import { createContext, useContext, useId, useState, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'
import { Icon } from './Icon'

type Contexto = { aberto: boolean; alternar: () => void; disabled: boolean; idGatilho: string; idConteudo: string }

const ContextoCollapsible = createContext<Contexto | null>(null)

function useCollapsible(parte: string) {
  const contexto = useContext(ContextoCollapsible)
  if (!contexto) throw new Error(`${parte} precisa estar dentro de Collapsible.Root.`)
  return contexto
}

export type CollapsibleRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Estado controlado. Use junto com `onOpenChange`. */
  open?: boolean
  /** Estado inicial quando não é controlado. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Bloqueia o gatilho, que continua alcançável pelo teclado. */
  disabled?: boolean
  children: ReactNode
}

function Root({ open, defaultOpen = false, onOpenChange, disabled = false, className, children, ...resto }: CollapsibleRootProps) {
  const id = useId()
  const [interno, setInterno] = useState(defaultOpen)
  const aberto = open ?? interno

  const alternar = () => {
    if (disabled) return
    if (open === undefined) setInterno(!aberto)
    onOpenChange?.(!aberto)
  }

  return (
    <ContextoCollapsible value={{ aberto, alternar, disabled, idGatilho: `${id}-gatilho`, idConteudo: `${id}-conteudo` }}>
      <div data-state={aberto ? 'aberto' : 'fechado'} className={cn('flex min-w-0 flex-col font-ds-sans', className)} {...resto}>
        {children}
      </div>
    </ContextoCollapsible>
  )
}

export type CollapsibleTriggerProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'disabled'> & {
  /** Ocupa a largura toda, com o texto à esquerda e a seta à direita. Para listas de perguntas. */
  fullWidth?: boolean
  /** Esconde a seta, para um gatilho com desenho próprio. */
  hideIcon?: boolean
  ref?: Ref<HTMLButtonElement>
}

function Trigger({ fullWidth = false, hideIcon = false, className, children, onClick, ...resto }: CollapsibleTriggerProps) {
  const { aberto, alternar, disabled, idGatilho, idConteudo } = useCollapsible('Collapsible.Trigger')

  return (
    <button
      type="button"
      id={idGatilho}
      aria-expanded={aberto}
      aria-controls={idConteudo}
      aria-disabled={disabled || undefined}
      onClick={(evento) => {
        onClick?.(evento)
        if (!evento.defaultPrevented) alternar()
      }}
      className={cn(
        'ds-foco group/gatilho items-center rounded-ds-xs text-left font-medium transition-colors duration-200 ease-ds',
        fullWidth ? 'flex min-h-48 w-full justify-between gap-16 py-12 text-ds-corpo' : 'inline-flex min-h-24 gap-6 self-start text-ds-legenda',
        disabled
          ? 'cursor-not-allowed text-ds-placeholder'
          : fullWidth
            ? 'cursor-pointer text-ds-strong'
            : 'cursor-pointer text-ds-link underline-offset-4 hover:underline',
        className,
      )}
      {...resto}
    >
      <span className="min-w-0">{children}</span>
      {!hideIcon && (
        <span
          className={cn(
            'flex shrink-0 items-center justify-center rounded-ds-xs transition-colors duration-200 ease-ds',
            fullWidth && 'size-28',
            fullWidth && !disabled && 'text-ds-subtle group-hover/gatilho:bg-ds-hover group-hover/gatilho:text-ds-strong group-active/gatilho:bg-ds-pressed',
          )}
        >
          <Icon
            icon={ArrowDown2}
            size={fullWidth ? 16 : 14}
            className={cn('transition-transform duration-300 ease-ds motion-reduce:transition-none', aberto && 'rotate-180')}
          />
        </span>
      )}
    </button>
  )
}

export type CollapsibleContentProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  children: ReactNode
}

function Content({ className, children, ...resto }: CollapsibleContentProps) {
  const { aberto, idConteudo } = useCollapsible('Collapsible.Content')
  const reduzir = useReducedMotion()

  return (
    <motion.div
      id={idConteudo}
      initial={false}
      animate={aberto ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
      transition={reduzir ? { duration: 0 } : molaSuave}
      className="overflow-hidden"
    >
      <div className={cn('pt-8 text-ds-legenda text-ds-default', className)} {...resto}>
        {children}
      </div>
    </motion.div>
  )
}

/**
 * Um trecho de conteúdo que abre e fecha embaixo do próprio gatilho. Para várias seções que
 * se fecham umas às outras, com navegação por setas, use Accordion.
 */
export const Collapsible = { Root, Trigger, Content }
