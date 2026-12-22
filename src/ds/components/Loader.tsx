import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Spinner, type SpinnerSize } from './Spinner'

export type LoaderSize = 'sm' | 'md' | 'lg' | 'xl'

const tamanhos: Record<LoaderSize, { arco: SpinnerSize; texto: string; vao: string }> = {
  sm: { arco: 16, texto: 'text-ds-pequeno', vao: 'gap-6' },
  md: { arco: 24, texto: 'text-ds-legenda', vao: 'gap-8' },
  lg: { arco: 32, texto: 'text-ds-legenda', vao: 'gap-10' },
  xl: { arco: 40, texto: 'text-ds-corpo', vao: 'gap-12' },
}

export type LoaderProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  size?: LoaderSize
  /** Texto do carregamento. Sem `showLabel`, fica só para leitores de tela. */
  label?: ReactNode
  /** Mostra o rótulo ao lado do arco (ou embaixo, no overlay). */
  showLabel?: boolean
  /** Cobre a área do pai posicionado mais próximo (`relative`) com um véu e centraliza o indicador. */
  overlay?: boolean
}

/**
 * Indicador de carregamento com anúncio: é uma região viva (`role="status"`), então o leitor de tela
 * lê o rótulo quando ele entra na tela. A cor vem do texto em volta (`currentColor`).
 */
export function Loader({ size = 'md', label = 'Carregando', showLabel = false, overlay = false, className, ...resto }: LoaderProps) {
  const medida = tamanhos[size]

  const indicador = (
    <>
      <Spinner size={medida.arco} />
      <span className={showLabel ? cn(medida.texto, 'font-medium') : 'sr-only'}>{label}</span>
    </>
  )

  if (overlay) {
    return (
      <div
        role="status"
        className={cn(
          'absolute inset-0 z-(--ds-z-raised) flex flex-col items-center justify-center rounded-[inherit] bg-ds-glass p-16 text-center text-ds-strong',
          medida.vao,
          className,
        )}
        {...resto}
      >
        {indicador}
      </div>
    )
  }

  return (
    <div role="status" className={cn('inline-flex items-center', medida.vao, className)} {...resto}>
      {indicador}
    </div>
  )
}
