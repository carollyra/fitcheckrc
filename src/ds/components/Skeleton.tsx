import type { CSSProperties } from 'react'
import { cn } from '../../lib/cn'

export type SkeletonVariant = 'text' | 'circle' | 'block'

export type SkeletonProps = {
  variant?: SkeletonVariant
  /** Quantidade de linhas na variante `text`. A última fica mais curta. */
  lines?: number
  /** Largura em px ou qualquer valor CSS. No círculo, vale como diâmetro. */
  width?: number | string
  /** Altura em px ou qualquer valor CSS. */
  height?: number | string
  className?: string
}

const brilho = 'ds-esqueleto motion-reduce:animate-none'

/**
 * Marcador de conteúdo carregando. É decorativo (`aria-hidden`): quem anuncia o carregamento
 * é o contêiner, com `aria-busy="true"`.
 */
export function Skeleton({ variant = 'text', lines = 1, width, height, className }: SkeletonProps) {
  if (variant === 'circle') {
    const lado = width ?? 40
    return <span aria-hidden="true" style={{ width: lado, height: lado }} className={cn('block shrink-0 rounded-ds-full', brilho, className)} />
  }

  if (variant === 'block') {
    const estilo: CSSProperties = { width: width ?? '100%', height: height ?? 96 }
    return <span aria-hidden="true" style={estilo} className={cn('block rounded-ds-sm', brilho, className)} />
  }

  return (
    <span aria-hidden="true" style={{ width: width ?? '100%' }} className={cn('flex flex-col gap-10', className)}>
      {Array.from({ length: Math.max(1, lines) }, (_, indice) => (
        <span
          key={indice}
          style={{ height: height ?? 12, width: lines > 1 && indice === lines - 1 ? '60%' : '100%' }}
          className={cn('block rounded-ds-xs', brilho)}
        />
      ))}
    </span>
  )
}
