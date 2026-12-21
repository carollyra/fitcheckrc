import type { MouseEventHandler } from 'react'
import { Link as LinkDeRota } from 'react-router'
import { cn } from '../../lib/cn'

export type MarcaSize = 'sm' | 'md' | 'lg'

const tamanhos: Record<MarcaSize, { simbolo: number; texto: string; vao: string }> = {
  sm: { simbolo: 18, texto: 'text-ds-subheadline', vao: 'gap-6' },
  md: { simbolo: 22, texto: 'text-ds-headline', vao: 'gap-8' },
  lg: { simbolo: 28, texto: 'text-ds-title3', vao: 'gap-10' },
}

export type MarcaProps = {
  size?: MarcaSize
  /** Só o símbolo, sem o nome. O nome continua sendo lido por leitores de tela. */
  symbolOnly?: boolean
  /** Nome escrito ao lado do símbolo. */
  label?: string
  /** Endereço comum: a marca vira uma âncora. */
  href?: string
  /** Rota interna: a marca vira um link do react-router. */
  to?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  className?: string
}

/** Símbolo: o visto de "serve na vaga" num bloco sólido, que inverte com o tema. */
function Simbolo({ lado }: { lado: number }) {
  return (
    <svg aria-hidden="true" width={lado} height={lado} viewBox="0 0 24 24" fill="none" className="shrink-0">
      <rect width="24" height="24" rx="7" fill="var(--ds-fg)" />
      <path d="M7.25 12.25l3.25 3.25 6.25-7" stroke="var(--ds-bg)" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Marca do Fitcheck: símbolo e nome. Com `href` ou `to` vira link, com foco visível. */
export function Marca({ size = 'md', symbolOnly = false, label = 'Fitcheck', href, to, onClick, className }: MarcaProps) {
  const medida = tamanhos[size]
  const classes = cn('inline-flex shrink-0 items-center font-ds-sans font-semibold text-ds-fg', medida.vao, medida.texto, className)
  const conteudo = (
    <>
      <Simbolo lado={medida.simbolo} />
      <span className={cn(symbolOnly && 'sr-only')}>{label}</span>
    </>
  )

  if (to !== undefined) {
    return (
      <LinkDeRota to={to} onClick={onClick} className={cn('ds-foco rounded-ds-xs', classes)}>
        {conteudo}
      </LinkDeRota>
    )
  }
  if (href !== undefined) {
    return (
      <a href={href} onClick={onClick} className={cn('ds-foco rounded-ds-xs', classes)}>
        {conteudo}
      </a>
    )
  }
  return <span className={classes}>{conteudo}</span>
}
