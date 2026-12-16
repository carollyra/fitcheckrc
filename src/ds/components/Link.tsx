import { ArrowRight, ExportSquare } from 'iconsax-react'
import type { AnchorHTMLAttributes, ReactNode, Ref } from 'react'
import { Link as LinkDeRota } from 'react-router'
import { cn } from '../../lib/cn'
import { Icon } from './Icon'

export type LinkVariant = 'inline' | 'standalone' | 'muted'
export type LinkSize = 'sm' | 'md' | 'lg'

const base =
  'ds-foco group/link rounded-ds-xs transition-colors duration-200 ease-ds aria-disabled:cursor-not-allowed aria-disabled:text-ds-fg-disabled aria-disabled:no-underline'

const variantes: Record<LinkVariant, string> = {
  inline:
    'text-ds-brand-fg underline decoration-ds-brand-fg/40 decoration-1 underline-offset-4 hover:decoration-ds-brand-fg active:text-ds-brand-pressed',
  standalone: 'inline-flex items-center gap-4 font-medium text-ds-brand-fg hover:text-ds-brand-hover active:text-ds-brand-pressed',
  muted: 'text-ds-fg-muted underline-offset-4 hover:text-ds-fg hover:underline active:text-ds-fg-secondary',
}

const tamanhos: Record<LinkSize, { texto: string; icone: 14 | 16 }> = {
  sm: { texto: 'text-ds-footnote', icone: 14 },
  md: { texto: 'text-ds-subheadline', icone: 14 },
  lg: { texto: 'text-ds-body', icone: 16 },
}

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** Endereço comum: renderiza uma âncora. */
  href?: string
  /** Rota interna: renderiza o `Link` do react-router. */
  to?: string
  variant?: LinkVariant
  /** Sem tamanho, o link `inline` herda o do texto em volta; os outros usam `md`. */
  size?: LinkSize
  /** Abre em nova aba, com ícone e aviso para leitores de tela. */
  external?: boolean
  disabled?: boolean
  children: ReactNode
  ref?: Ref<HTMLAnchorElement>
}

/** Link de texto. Use `to` para rotas do app e `href` para o resto. */
export function Link({ href, to, variant = 'inline', size, external = false, disabled = false, className, children, ...resto }: LinkProps) {
  const medida = size ?? (variant === 'inline' ? undefined : 'md')
  const lado = medida ? tamanhos[medida].icone : 14
  const classes = cn(base, variantes[variant], medida && tamanhos[medida].texto, className)

  const conteudo = (
    <>
      {children}
      {external && (
        <>
          <Icon icon={ExportSquare} size={lado} className={cn(variant !== 'standalone' && 'ml-4 inline-block align-text-bottom')} />
          <span className="sr-only"> (abre em nova aba)</span>
        </>
      )}
      {variant === 'standalone' && !external && (
        <Icon
          icon={ArrowRight}
          size={lado}
          className={cn(
            'transition-transform duration-200 ease-ds motion-reduce:transform-none',
            !disabled && 'group-hover/link:translate-x-4',
          )}
        />
      )}
    </>
  )

  /* Link desabilitado não tem destino: fica como texto com o papel de link, anunciado como indisponível. */
  if (disabled) {
    return (
      <a role="link" aria-disabled="true" className={classes} {...resto}>
        {conteudo}
      </a>
    )
  }

  const nova = external ? { target: '_blank', rel: 'noopener noreferrer' } : undefined

  if (to !== undefined) {
    return (
      <LinkDeRota to={to} className={classes} {...nova} {...resto}>
        {conteudo}
      </LinkDeRota>
    )
  }

  return (
    <a href={href} className={classes} {...nova} {...resto}>
      {conteudo}
    </a>
  )
}
