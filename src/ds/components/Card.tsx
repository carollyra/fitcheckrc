import { motion, useMotionValue, useReducedMotion } from 'framer-motion'
import type { KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { molaBrincalhona } from '../tokens/motion'

export type CardVariant = 'simples' | 'interativo' | 'destaque'
export type CardPadding = 'sm' | 'md' | 'lg'

const preenchimentos: Record<CardPadding, string> = {
  sm: 'gap-12 p-16',
  md: 'gap-16 p-24',
  lg: 'gap-20 p-32',
}

const superficie = 'relative flex flex-col rounded-ds-lg bg-ds-surface text-left text-ds-fg'

/** Lado do brilho que segue o mouse no cartão interativo, em px. */
const BRILHO = 280

const CORES_DESTAQUE =
  'conic-gradient(var(--ds-indigo-500), var(--ds-ceu), var(--ds-menta), var(--ds-pessego), var(--ds-indigo-400), var(--ds-ceu), var(--ds-indigo-500))'

export type CardProps = {
  variant?: CardVariant
  /** Preenchimento interno: 16, 24 ou 32px. */
  padding?: CardPadding
  /** Pesponto tracejado por dentro da borda. */
  costurado?: boolean
  /** Só no `interativo`: com `href` o cartão inteiro vira um link. */
  href?: string
  target?: string
  rel?: string
  /** Só no `interativo`: sem `href` o cartão inteiro se comporta como botão. */
  onClick?: () => void
  /** Só no `interativo`: bloqueia o clique e apaga o cartão, que continua alcançável pelo teclado. */
  disabled?: boolean
  'aria-label'?: string
  /** Só no `interativo` sem `href`: marca o cartão como escolhido. */
  'aria-pressed'?: boolean
  className?: string
  children?: ReactNode
}

/**
 * Superfície que agrupa um assunto. O `interativo` é clicável por inteiro: como pode conter títulos,
 * usa `<a>` quando há `href` e, sem ele, um elemento com `role="button"` e teclado próprio.
 */
export function Card({
  variant = 'simples',
  padding = 'md',
  costurado = false,
  href,
  target,
  rel,
  onClick,
  disabled = false,
  className,
  children,
  ...resto
}: CardProps) {
  if (variant === 'interativo') {
    return (
      <CartaoInterativo
        padding={padding}
        costurado={costurado}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        disabled={disabled}
        className={className}
        {...resto}
      >
        {children}
      </CartaoInterativo>
    )
  }

  if (variant === 'destaque') {
    return (
      <CartaoDestaque padding={padding} costurado={costurado} className={className} {...resto}>
        {children}
      </CartaoDestaque>
    )
  }

  return (
    <div
      className={cn(superficie, 'border border-ds-border', preenchimentos[padding], costurado && 'ds-pesponto', className)}
      {...resto}
    >
      {children}
    </div>
  )
}

type ParteProps = Omit<CardProps, 'variant'> & { padding: CardPadding; costurado: boolean }

function CartaoInterativo({ padding, costurado, href, target, rel, onClick, disabled, className, children, ...resto }: ParteProps) {
  const reduzir = useReducedMotion()
  const brilhoX = useMotionValue(0)
  const brilhoY = useMotionValue(0)
  const parado = Boolean(disabled)

  const seguir = (evento: PointerEvent<HTMLElement>) => {
    const caixa = evento.currentTarget.getBoundingClientRect()
    brilhoX.set(evento.clientX - caixa.left - BRILHO / 2)
    brilhoY.set(evento.clientY - caixa.top - BRILHO / 2)
  }

  const classes = cn(
    superficie,
    'ds-foco group/cartao isolate border border-ds-border transition-colors duration-200 ease-ds',
    parado ? 'cursor-not-allowed text-ds-fg-disabled' : 'cursor-pointer hover:border-ds-border-strong active:bg-ds-bg-subtle',
    preenchimentos[padding],
    costurado && 'ds-pesponto',
    className,
  )

  const miolo = (
    <>
      {/* A sombra do hover mora numa camada própria para animar só opacidade. */}
      {!parado && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 rounded-ds-lg opacity-0 shadow-ds-3 transition-opacity duration-200 ease-ds group-hover/cartao:opacity-100"
        />
      )}
      {!parado && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-ds-lg">
          <motion.span
            className="absolute top-0 left-0 block rounded-ds-full opacity-0 transition-opacity duration-300 ease-ds group-hover/cartao:opacity-100"
            style={{
              x: brilhoX,
              y: brilhoY,
              width: BRILHO,
              height: BRILHO,
              background: 'radial-gradient(circle, color-mix(in srgb, var(--ds-brand) 16%, transparent), transparent 68%)',
            }}
          />
        </span>
      )}
      {children}
    </>
  )

  const gestos = {
    whileHover: parado || reduzir ? undefined : { y: -4 },
    whileTap: parado || reduzir ? undefined : { y: 0, scale: 0.98 },
    transition: molaBrincalhona,
    onPointerMove: parado ? undefined : seguir,
  }

  if (href !== undefined) {
    return (
      <motion.a
        href={parado ? undefined : href}
        target={target}
        rel={rel}
        role={parado ? 'link' : undefined}
        aria-disabled={parado || undefined}
        tabIndex={parado ? 0 : undefined}
        onClick={onClick}
        className={classes}
        {...gestos}
        {...resto}
      >
        {miolo}
      </motion.a>
    )
  }

  const acionar = (evento: MouseEvent | KeyboardEvent) => {
    if (parado) {
      evento.preventDefault()
      return
    }
    onClick?.()
  }

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-disabled={parado || undefined}
      onClick={acionar}
      onKeyDown={(evento) => {
        if (evento.target !== evento.currentTarget) return
        if (evento.key === 'Enter' || evento.key === ' ') {
          evento.preventDefault()
          acionar(evento)
        }
      }}
      className={classes}
      {...gestos}
      {...resto}
    >
      {miolo}
    </motion.div>
  )
}

function CartaoDestaque({ padding, costurado, className, children, ...resto }: ParteProps) {
  const reduzir = useReducedMotion()

  return (
    <div className={cn('relative isolate rounded-ds-lg shadow-ds-2', className)} style={{ padding: 1.5 }} {...resto}>
      {/* O disco é maior que a diagonal do cartão (150cqmax) e gira por trás; só a beirada de 1.5px aparece. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-ds-lg"
        style={{ containerType: 'size' }}
      >
        <motion.span
          className="absolute top-1/2 left-1/2 block rounded-ds-full"
          style={{ width: '150cqmax', height: '150cqmax', x: '-50%', y: '-50%', background: CORES_DESTAQUE }}
          animate={reduzir ? undefined : { rotate: 360 }}
          transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
        />
      </span>
      <div
        className={cn(superficie, 'h-full', preenchimentos[padding], costurado && 'ds-pesponto')}
        style={{ borderRadius: 'calc(var(--radius-ds-lg) - 1.5px)' }}
      >
        {children}
      </div>
    </div>
  )
}

export type CardHeaderProps = {
  title: ReactNode
  description?: ReactNode
  /** Nível do título, de 2 a 6. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
  /** Conteúdo à direita do título, como um selo ou um ícone. */
  children?: ReactNode
  className?: string
}

export function CardHeader({ title, description, headingLevel = 3, children, className }: CardHeaderProps) {
  const Titulo = `h${headingLevel}` as const

  return (
    <div className={cn('flex items-start justify-between gap-12', className)}>
      <div className="flex min-w-0 flex-col gap-4">
        <Titulo className="text-ds-headline">{title}</Titulo>
        {description && <p className="text-ds-subheadline text-ds-fg-muted">{description}</p>}
      </div>
      {children && <div className="shrink-0">{children}</div>}
    </div>
  )
}

export function CardBody({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('text-ds-subheadline text-ds-fg-secondary', className)}>{children}</div>
}

export type CardFooterProps = {
  /** Separa o rodapé do corpo com uma linha de costura. */
  costura?: boolean
  className?: string
  children: ReactNode
}

export function CardFooter({ costura = false, className, children }: CardFooterProps) {
  return (
    <div className={cn('mt-auto flex flex-col gap-12', className)}>
      {costura && <div aria-hidden="true" className="ds-costura" />}
      <div className="flex flex-wrap items-center gap-8">{children}</div>
    </div>
  )
}
