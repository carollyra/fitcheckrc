import { cn } from '../../lib/cn'

export type SpinnerSize = 14 | 16 | 20 | 24 | 32 | 40

type SpinnerProps = { size?: SpinnerSize; className?: string }

/**
 * Arco girando, na cor do texto. É só o desenho, sem anúncio: dentro de botões e campos quem avisa
 * é o controle (`aria-busy`). Para um carregamento com rótulo e região viva, use Loader.
 * Com a preferência por menos movimento, o giro vira um pulso de opacidade.
 */
export function Spinner({ size = 16, className }: SpinnerProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={cn('shrink-0 animate-ds-giro motion-reduce:animate-ds-pulso', className)}
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
