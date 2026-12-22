import { useId, type CSSProperties } from 'react'
import { cn } from '../../lib/cn'

export type SkeletonLineSize = 'sm' | 'md' | 'lg'

/* Altura da barra e o vão entre linhas, pensados para o texto que ela substitui. */
const tamanhos: Record<SkeletonLineSize, { altura: number; vao: string }> = {
  sm: { altura: 10, vao: 'gap-8' },
  md: { altura: 12, vao: 'gap-10' },
  lg: { altura: 16, vao: 'gap-12' },
}

export type SkeletonLineProps = {
  /** Quantidade de linhas. */
  lines?: number
  /** Largura de cada linha, na ordem. Número é px; texto é qualquer valor CSS. Vale mais que `width` e `random`. */
  widths?: Array<number | string>
  /** Largura de todas as linhas (ou da última, quando há mais de uma e não há `widths`). */
  width?: number | string
  /** Sorteia larguras entre `minWidth` e `maxWidth`. O sorteio é estável: não muda entre renderizações. */
  random?: boolean
  /** Semente do sorteio. Use a mesma para repetir o mesmo desenho em outro lugar. */
  seed?: string | number
  /** Menor largura sorteada, em %. */
  minWidth?: number
  /** Maior largura sorteada, em %. */
  maxWidth?: number
  /** Altura da barra: 10, 12 ou 16px. */
  size?: SkeletonLineSize
  /** `false` desliga o brilho. Ele também para sozinho com a preferência por menos movimento. */
  animated?: boolean
  className?: string
  style?: CSSProperties
}

/** Transforma a semente em um número inteiro (FNV-1a). */
function semear(texto: string) {
  let valor = 2166136261
  for (let indice = 0; indice < texto.length; indice += 1) {
    valor ^= texto.charCodeAt(indice)
    valor = Math.imul(valor, 16777619)
  }
  return valor >>> 0
}

/** Gerador determinístico (mulberry32): a mesma semente devolve sempre a mesma sequência entre 0 e 1. */
function sequencia(semente: number) {
  let estado = semente
  return () => {
    estado = (estado + 0x6d2b79f5) | 0
    let valor = Math.imul(estado ^ (estado >>> 15), 1 | estado)
    valor = (valor + Math.imul(valor ^ (valor >>> 7), 61 | valor)) ^ valor
    return ((valor ^ (valor >>> 14)) >>> 0) / 4294967296
  }
}

const emCss = (valor: number | string) => (typeof valor === 'number' ? `${valor}px` : valor)

/**
 * Linhas de texto carregando. É decorativo (`aria-hidden`): quem anuncia o carregamento é o
 * contêiner, com `aria-busy="true"`.
 */
export function SkeletonLine({
  lines = 1,
  widths,
  width,
  random = false,
  seed,
  minWidth = 45,
  maxWidth = 100,
  size = 'md',
  animated = true,
  className,
  style,
}: SkeletonLineProps) {
  const idGerado = useId()
  const total = Math.max(1, Math.floor(lines))
  const medida = tamanhos[size]
  const sorteio = random ? sequencia(semear(String(seed ?? idGerado))) : null
  const menor = Math.min(minWidth, maxWidth)
  const maior = Math.max(minWidth, maxWidth)

  const larguras = Array.from({ length: total }, (_, indice) => {
    const sorteada = sorteio ? `${Math.round(menor + sorteio() * (maior - menor))}%` : null
    if (widths && widths[indice] !== undefined) return emCss(widths[indice])
    if (sorteada) return sorteada
    if (total === 1) return emCss(width ?? '100%')
    return indice === total - 1 ? emCss(width ?? '60%') : '100%'
  })

  return (
    <span aria-hidden="true" className={cn('flex w-full flex-col', medida.vao, className)} style={style}>
      {larguras.map((largura, indice) => (
        <span
          key={indice}
          data-skeleton-linha
          style={{ width: largura, height: medida.altura }}
          className={cn('block max-w-full rounded-ds-xs', animated ? 'ds-esqueleto motion-reduce:animate-none' : 'bg-ds-recessed')}
        />
      ))}
    </span>
  )
}
