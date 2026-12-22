import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import type { MouseEvent, ReactNode, Ref } from 'react'
import { cn } from '../../lib/cn'
import { molaBrincalhona, pressionar } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'
import { Spinner } from './Spinner'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'destructive' | 'link' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'ds-foco group/botao relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap select-none ' +
  'transition-colors duration-200 ease-ds aria-disabled:cursor-not-allowed'

const variantes: Record<ButtonVariant, string> = {
  primary:
    'rounded-ds-sm bg-ds-brand text-ds-on-brand hover:bg-ds-brand-hover active:bg-ds-brand-hover aria-disabled:bg-ds-recessed aria-disabled:text-ds-placeholder',
  secondary:
    'rounded-ds-sm bg-ds-strong text-ds-inverse hover:bg-ds-default active:bg-ds-subtle aria-disabled:bg-ds-recessed aria-disabled:text-ds-placeholder',
  tertiary:
    'rounded-ds-sm border border-ds-line bg-ds-base text-ds-strong hover:bg-ds-recessed active:bg-ds-hairline aria-disabled:border-ds-hairline aria-disabled:bg-ds-base aria-disabled:text-ds-placeholder',
  ghost:
    'rounded-ds-sm text-ds-strong hover:bg-ds-hover active:bg-ds-pressed aria-disabled:bg-transparent aria-disabled:text-ds-placeholder',
  destructive:
    'rounded-ds-sm bg-ds-erro text-ds-sobre-midia hover:bg-ds-brand-hover active:bg-ds-brand-hover aria-disabled:bg-ds-recessed aria-disabled:text-ds-placeholder',
  /* Para cima de foto, vídeo ou bloco de cor. */
  light:
    'rounded-ds-sm bg-ds-sobre-midia text-ds-sobre-midia-texto hover:bg-ds-sobre-midia-hover active:bg-ds-sobre-midia-hover aria-disabled:bg-ds-sobre-midia/60 aria-disabled:text-ds-sobre-midia-texto/60',
  link:
    'rounded-ds-xs text-ds-link underline-offset-4 hover:underline aria-disabled:text-ds-placeholder aria-disabled:no-underline',
}

const tamanhos: Record<ButtonSize, { caixa: string; quadrado: string; link: string; icone: 14 | 16 | 20 }> = {
  sm: { caixa: 'h-36 gap-6 px-14 text-ds-legenda', quadrado: 'size-36', link: 'gap-4 text-ds-legenda', icone: 14 },
  md: { caixa: 'h-[43px] gap-8 px-[18px] text-ds-legenda', quadrado: 'size-[43px]', link: 'gap-6 text-ds-legenda', icone: 16 },
  lg: { caixa: 'h-52 gap-8 px-[26px] text-ds-corpo font-medium', quadrado: 'size-52', link: 'gap-6 text-ds-corpo', icone: 20 },
}

export type ButtonProps = Omit<HTMLMotionProps<'button'>, 'children' | 'ref'> & {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Ícone antes do texto. */
  leftIcon?: Glifo
  /** Ícone depois do texto; desliza um pouco no hover. */
  rightIcon?: Glifo
  /** Só o ícone, em botão quadrado. Exige `aria-label`. */
  iconOnly?: Glifo
  /** Mostra o indicador de carregamento e bloqueia o clique, mantendo a largura. */
  loading?: boolean
  fullWidth?: boolean
  /** Com `href`, o botão é renderizado como link (`<a>`), com a mesma aparência. */
  href?: string
  target?: string
  rel?: string
  children?: ReactNode
  ref?: Ref<HTMLButtonElement>
}

/**
 * Botão do design system. Desabilitado e carregando usam `aria-disabled` em vez de `disabled`,
 * para o botão continuar alcançável pelo teclado e anunciado por leitores de tela.
 * Com `href` vira um link de verdade; desabilitado, o link perde o destino e mantém o foco.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  iconOnly,
  loading = false,
  disabled = false,
  fullWidth = false,
  className,
  children,
  onClick,
  type = 'button',
  href,
  target,
  rel,
  ref,
  ...resto
}: ButtonProps) {
  const reduzir = useReducedMotion()
  const parado = disabled || loading
  const medida = tamanhos[size]

  const classes = cn(
    base,
    variantes[variant],
    variant === 'link' ? medida.link : iconOnly ? medida.quadrado : medida.caixa,
    fullWidth && 'w-full',
    className,
  )
  const conteudo = (
    <>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner size={medida.icone === 14 ? 14 : 16} />
          </span>
        )}
        <span style={{ gap: 'inherit' }} className={cn('inline-flex items-center', loading && 'invisible')}>
          {iconOnly ? (
            <Icon icon={iconOnly} size={medida.icone} />
          ) : (
            <>
              {leftIcon && <Icon icon={leftIcon} size={medida.icone} />}
              {children}
              {rightIcon && (
                <Icon
                  icon={rightIcon}
                  size={medida.icone}
                  className="transition-transform duration-200 ease-ds group-hover/botao:translate-x-2 motion-reduce:transform-none"
                />
              )}
            </>
          )}
        </span>
    </>
  )
  const toque = parado || reduzir ? undefined : pressionar

  if (href !== undefined) {
    const { onDrag: _d, onDragStart: _ds, onDragEnd: _de, onAnimationStart: _a, ...atributos } = resto as Record<string, unknown>
    void _d, _ds, _de, _a
    return (
      <motion.a
        {...(atributos as object)}
        ref={ref as unknown as Ref<HTMLAnchorElement>}
        href={parado ? undefined : href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        role={parado ? 'link' : undefined}
        tabIndex={parado ? 0 : undefined}
        aria-disabled={parado || undefined}
        aria-busy={loading || undefined}
        whileTap={toque}
        transition={molaBrincalhona}
        onClick={parado ? (evento: MouseEvent) => evento.preventDefault() : (onClick as unknown as (evento: MouseEvent<HTMLAnchorElement>) => void)}
        className={classes}
      >
        {conteudo}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-disabled={parado || undefined}
      aria-busy={loading || undefined}
      whileTap={toque}
      transition={molaBrincalhona}
      onClick={parado ? (evento) => evento.preventDefault() : onClick}
      className={classes}
      {...resto}
    >
      {conteudo}
    </motion.button>
  )
}
