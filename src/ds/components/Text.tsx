import { createElement, type CSSProperties, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'

/** A escala tipográfica do design system. `herdar` não aplica tamanho: serve para um trecho dentro de outro Text. */
export type TextVariant =
  | 'gigante'
  | 'hero'
  | 'secao'
  | 'subtitulo'
  | 'titulo-card'
  | 'texto-grande'
  | 'corpo'
  | 'legenda'
  | 'pequeno'
  | 'rotulo'
  | 'herdar'

export type TextTone = 'strong' | 'default' | 'subtle' | 'inactive' | 'link' | 'inverse' | 'info' | 'sucesso' | 'alerta' | 'erro' | 'herdar'
export type TextWeight = 'regular' | 'medium' | 'semibold'
export type TextElement =
  | 'p'
  | 'span'
  | 'div'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'strong'
  | 'em'
  | 'small'
  | 'label'
  | 'legend'
  | 'li'
  | 'dt'
  | 'dd'
  | 'figcaption'
  | 'blockquote'

const variantes: Record<TextVariant, string> = {
  gigante: 'text-ds-gigante',
  hero: 'text-ds-hero',
  secao: 'text-ds-secao',
  subtitulo: 'text-ds-subtitulo',
  'titulo-card': 'text-ds-titulo-card',
  'texto-grande': 'text-ds-texto-grande',
  corpo: 'text-ds-corpo',
  legenda: 'text-ds-legenda',
  pequeno: 'text-ds-pequeno',
  rotulo: 'ds-rotulo',
  herdar: '',
}

const tons: Record<TextTone, string> = {
  strong: 'text-ds-strong',
  default: 'text-ds-default',
  subtle: 'text-ds-subtle',
  inactive: 'text-ds-inactive',
  link: 'text-ds-link',
  inverse: 'text-ds-inverse',
  info: 'text-ds-info-texto',
  sucesso: 'text-ds-sucesso-texto',
  alerta: 'text-ds-alerta-texto',
  erro: 'text-ds-erro-texto',
  herdar: '',
}

const pesos: Record<TextWeight, string> = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
}

/* Tom de cada variante quando `tone` não é passado: títulos fortes, texto corrido no tom padrão. */
const tomPadrao: Record<TextVariant, TextTone> = {
  gigante: 'strong',
  hero: 'strong',
  secao: 'strong',
  subtitulo: 'strong',
  'titulo-card': 'strong',
  'texto-grande': 'default',
  corpo: 'default',
  legenda: 'default',
  pequeno: 'default',
  rotulo: 'subtle',
  herdar: 'herdar',
}

export type TextProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** Aparência: um degrau da escala tipográfica. Não muda o elemento HTML. */
  variant?: TextVariant
  /** Elemento HTML renderizado. Escolha pelo sentido do conteúdo, não pelo tamanho. */
  as?: TextElement
  tone?: TextTone
  /** Sem ele, vale o peso da própria variante. */
  weight?: TextWeight
  /** `true` corta em uma linha com reticências. Um número corta nessa quantidade de linhas. */
  truncate?: boolean | number
  /** Só com `as="label"`. */
  htmlFor?: string
  children?: ReactNode
  ref?: Ref<HTMLElement>
}

/**
 * Texto com a escala tipográfica do design system. A aparência (`variant`) e o elemento (`as`)
 * são escolhas separadas: um título de seção pode ser `h2` em uma página e `h3` em outra.
 */
export function Text({ variant = 'corpo', as = 'p', tone, weight, truncate = false, className, style, children, ...resto }: TextProps) {
  const linhas = typeof truncate === 'number' ? Math.max(1, Math.floor(truncate)) : truncate ? 1 : 0
  const cortar: CSSProperties | undefined =
    linhas > 1 ? { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: linhas, overflow: 'hidden' } : undefined

  return createElement(
    as,
    {
      className: cn(
        variantes[variant],
        tons[tone ?? tomPadrao[variant]],
        weight && pesos[weight],
        linhas === 1 && 'block max-w-full min-w-0 truncate',
        className,
      ),
      style: cortar ? { ...cortar, ...style } : style,
      ...resto,
    },
    children,
  )
}
