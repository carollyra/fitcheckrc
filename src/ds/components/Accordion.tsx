import { ArrowDown2 } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import { createContext, useContext, useId, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'
import { Icon } from './Icon'

export type AccordionVariant = 'linha' | 'card'
export type AccordionSize = 'sm' | 'md' | 'lg'
/** `costura` é o nome antigo de `tracejado` e continua aceito. */
export type AccordionDivider = 'linha' | 'tracejado' | 'costura'

type Medida = { gatilho: string; titulo: string; painel: string; caixa: string; icone: 14 | 16 | 20 }

const tamanhos: Record<AccordionSize, Medida> = {
  sm: { gatilho: 'min-h-40 gap-12 py-10', titulo: 'text-ds-subheadline', painel: 'pb-12 text-ds-footnote', caixa: 'size-24', icone: 14 },
  md: { gatilho: 'min-h-48 gap-16 py-12', titulo: 'text-ds-callout', painel: 'pb-16 text-ds-subheadline', caixa: 'size-28', icone: 16 },
  lg: { gatilho: 'min-h-56 gap-16 py-16', titulo: 'text-ds-headline', painel: 'pb-20 text-ds-callout', caixa: 'size-32', icone: 20 },
}

const recuos: Record<AccordionSize, string> = { sm: 'px-12', md: 'px-16', lg: 'px-20' }

type Contexto = {
  abertos: string[]
  alternar: (valor: string) => void
  variant: AccordionVariant
  size: AccordionSize
  divider: AccordionDivider
  headingLevel: 2 | 3 | 4 | 5 | 6
}

const ContextoAccordion = createContext<Contexto | null>(null)

type Comum = {
  variant?: AccordionVariant
  size?: AccordionSize
  /** Só na variante `linha`: troca a linha contínua entre os itens por um divisor tracejado. */
  divider?: AccordionDivider
  /** Nível do título de cada item, de 2 a 6. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
  className?: string
  children: ReactNode
}

type Unico = {
  /** `single` mantém no máximo um item aberto; `multiple` deixa abrir vários. */
  type?: 'single'
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (valor: string | null) => void
}

type Varios = {
  type: 'multiple'
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (valor: string[]) => void
}

export type AccordionProps = Comum & (Unico | Varios)

const emLista = (valor: string | string[] | null | undefined) => (valor == null ? [] : Array.isArray(valor) ? valor : [valor])

/** Lista de seções que abrem e fecham. Setas, Home e End movem o foco entre os títulos. */
export function Accordion(props: AccordionProps) {
  const { variant = 'linha', size = 'md', divider = 'linha', headingLevel = 3, className, children } = props
  const [interno, setInterno] = useState(() => emLista(props.defaultValue))
  const abertos = props.value !== undefined ? emLista(props.value) : interno

  const alternar = (valor: string) => {
    if (props.type === 'multiple') {
      const proximo = abertos.includes(valor) ? abertos.filter((item) => item !== valor) : [...abertos, valor]
      setInterno(proximo)
      props.onValueChange?.(proximo)
      return
    }
    const proximo = abertos.includes(valor) ? null : valor
    setInterno(emLista(proximo))
    props.onValueChange?.(proximo)
  }

  const navegar = (evento: KeyboardEvent<HTMLDivElement>) => {
    const alvo = evento.target as HTMLElement
    if (!alvo.matches('[data-accordion-gatilho]')) return
    const gatilhos = Array.from(evento.currentTarget.querySelectorAll<HTMLElement>('[data-accordion-gatilho]')).filter(
      (gatilho) => gatilho.closest('[data-accordion-raiz]') === evento.currentTarget,
    )
    const atual = gatilhos.indexOf(alvo)
    const destino = {
      ArrowDown: (atual + 1) % gatilhos.length,
      ArrowUp: (atual - 1 + gatilhos.length) % gatilhos.length,
      Home: 0,
      End: gatilhos.length - 1,
    }[evento.key]
    if (destino === undefined) return
    evento.preventDefault()
    gatilhos[destino]?.focus()
  }

  return (
    <ContextoAccordion value={{ abertos, alternar, variant, size, divider, headingLevel }}>
      <div
        data-accordion-raiz
        onKeyDown={navegar}
        className={cn('flex w-full flex-col', variant === 'card' && 'gap-8', className)}
      >
        {children}
      </div>
    </ContextoAccordion>
  )
}

export type AccordionItemProps = {
  /** Identificador do item dentro do acordeão. */
  value: string
  title: ReactNode
  disabled?: boolean
  className?: string
  children: ReactNode
}

export function AccordionItem({ value, title, disabled = false, className, children }: AccordionItemProps) {
  const contexto = useContext(ContextoAccordion)
  if (!contexto) throw new Error('AccordionItem precisa estar dentro de um Accordion.')

  const { abertos, alternar, variant, size, divider, headingLevel } = contexto
  const reduzir = useReducedMotion()
  const id = useId()
  const aberto = abertos.includes(value)
  const medida = tamanhos[size]
  const Titulo = `h${headingLevel}` as const
  const emCartao = variant === 'card'

  return (
    <div
      className={cn(
        'group/item relative',
        emCartao
          ? 'rounded-ds-md border border-ds-border bg-ds-surface transition-colors duration-200 ease-ds hover:border-ds-border-strong'
          : divider === 'linha' && 'border-b border-ds-border last:border-b-0',
        emCartao && aberto && 'border-ds-border-strong',
        className,
      )}
    >
      <Titulo>
        <button
          type="button"
          id={`${id}-gatilho`}
          data-accordion-gatilho
          aria-expanded={aberto}
          aria-controls={`${id}-painel`}
          aria-disabled={disabled || undefined}
          onClick={() => !disabled && alternar(value)}
          className={cn(
            'ds-foco group/gatilho flex w-full items-center justify-between text-left font-medium transition-colors duration-200 ease-ds',
            medida.gatilho,
            medida.titulo,
            emCartao ? cn('rounded-ds-md', recuos[size]) : 'rounded-ds-xs',
            disabled ? 'cursor-not-allowed text-ds-fg-disabled' : 'cursor-pointer text-ds-fg',
          )}
        >
          <span className="min-w-0">{title}</span>
          {/* O hover acende só a caixa da seta: o título não muda de cor. */}
          <span
            data-accordion-seta
            className={cn(
              'flex shrink-0 items-center justify-center rounded-ds-xs transition-colors duration-200 ease-ds',
              medida.caixa,
              disabled
                ? 'text-ds-fg-disabled'
                : 'text-ds-fg-subtle group-hover/gatilho:bg-ds-hover group-hover/gatilho:text-ds-fg group-active/gatilho:bg-ds-pressed',
              aberto && !disabled && 'text-ds-fg',
            )}
          >
            <Icon
              icon={ArrowDown2}
              size={medida.icone}
              className={cn('transition-transform duration-300 ease-ds motion-reduce:transition-none', aberto && 'rotate-180')}
            />
          </span>
        </button>
      </Titulo>
      <motion.div
        id={`${id}-painel`}
        role="region"
        aria-labelledby={`${id}-gatilho`}
        initial={false}
        animate={
          aberto
            ? { height: 'auto', opacity: 1, visibility: 'visible' }
            : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }
        }
        transition={reduzir ? { duration: 0 } : molaSuave}
        className="overflow-hidden"
      >
        <div className={cn('text-ds-fg-secondary', medida.painel, emCartao && recuos[size])}>{children}</div>
      </motion.div>
      {!emCartao && divider !== 'linha' && <div aria-hidden="true" className="ds-costura group-last/item:hidden" />}
    </div>
  )
}
