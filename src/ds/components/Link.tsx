import { ArrowRight, ExportSquare } from 'iconsax-react'
import type { AnchorHTMLAttributes, ReactNode, Ref } from 'react'
import { Link as LinkDeRota } from 'react-router'
import { cn } from '../../lib/cn'
import { Icon } from './Icon'

export type LinkVariant = 'inline' | 'standalone' | 'muted'
export type LinkSize = 'sm' | 'md' | 'lg'

const base =
  'ds-foco group/link rounded-ds-xs transition-colors duration-200 ease-ds aria-disabled:cursor-not-allowed aria-disabled:text-ds-placeholder aria-disabled:no-underline'

const variantes: Record<LinkVariant, string> = {
  inline:
    'text-ds-link underline decoration-ds-link/40 decoration-1 underline-offset-4 hover:decoration-ds-link active:text-ds-brand-hover',
  standalone: 'inline-flex items-center gap-4 font-medium text-ds-link hover:text-ds-brand-hover active:text-ds-brand-hover',
  muted: 'text-ds-subtle underline-offset-4 hover:text-ds-strong hover:underline active:text-ds-default',
}

const tamanhos: Record<LinkSize, { texto: string; icone: 14 | 16 }> = {
  sm: { texto: 'text-ds-legenda', icone: 14 },
  md: { texto: 'text-ds-legenda', icone: 14 },
  lg: { texto: 'text-ds-corpo', icone: 16 },
}

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** Endereço comum: renderiza uma âncora. */
  href?: string
  /** Rota interna: renderiza o `Link` do react-router. */
  to?: string
  variant?: LinkVariant
  /** Sem tamanho, o link `inline` herda o do texto em volta; os outros usam `md`. */
  size?: LinkSize
  /** Abre em nova aba, com ícone, rel de segurança e aviso para leitores de tela. */
  external?: boolean
  /** Tira o destino e marca `aria-disabled`. O link continua no caminho do Tab. */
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

  /* Link desabilitado não tem destino: fica como texto com o papel de link, anunciado como indisponível e ainda no caminho do Tab. */
  if (disabled) {
    const semAcao = { ...resto }
    delete semAcao.onClick
    delete semAcao.target
    delete semAcao.rel
    return (
      <a role="link" aria-disabled="true" tabIndex={0} className={classes} {...semAcao}>
        {conteudo}
      </a>
    )
  }

  /* Nova aba: o rel de segurança entra sempre, junto com o que quem usa tiver passado. */
  const { rel, target, ...atributos } = resto
  const novaAba = external || target === '_blank'
  const destino = {
    target: external ? '_blank' : target,
    rel: novaAba ? Array.from(new Set(['noopener', 'noreferrer', ...(rel?.split(' ') ?? [])])).join(' ') : rel,
  }

  if (to !== undefined) {
    return (
      <LinkDeRota to={to} className={classes} {...destino} {...atributos}>
        {conteudo}
      </LinkDeRota>
    )
  }

  return (
    <a href={href} className={classes} {...destino} {...atributos}>
      {conteudo}
    </a>
  )
}
