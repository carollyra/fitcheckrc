import type { MouseEventHandler } from 'react'
import { Link as LinkDeRota } from 'react-router'
import { cn } from '../../lib/cn'

export type MarcaSize = 'sm' | 'md' | 'lg'

const tamanhos: Record<MarcaSize, { simbolo: number; texto: string; vao: string }> = {
  sm: { simbolo: 18, texto: 'text-ds-legenda', vao: 'gap-6' },
  md: { simbolo: 22, texto: 'text-ds-corpo font-semibold', vao: 'gap-8' },
  lg: { simbolo: 28, texto: 'text-ds-texto-grande font-semibold', vao: 'gap-10' },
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

/** Símbolo: o visto de "serve na vaga" num bloco vinho. */
function Simbolo({ lado }: { lado: number }) {
  return (
    <svg aria-hidden="true" width={lado} height={lado} viewBox="0 0 22 22" fill="none" className="shrink-0">
      <rect width="22" height="22" rx="6" fill="var(--ds-brand)" />
      <path d="M5.31 10.32l5.48 5.48 6.9-6.89" stroke="#fff" strokeWidth="2.5" />
    </svg>
  )
}

/** Marca do Fitcheck: símbolo e nome. Com `href` ou `to` vira link, com foco visível. */
export function Marca({ size = 'md', symbolOnly = false, label = 'Fitcheck', href, to, onClick, className }: MarcaProps) {
  const medida = tamanhos[size]
  const classes = cn('inline-flex shrink-0 items-center font-ds-sans font-semibold tracking-normal text-ds-strong', medida.vao, medida.texto, className)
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
