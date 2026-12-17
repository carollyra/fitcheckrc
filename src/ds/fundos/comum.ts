import { useSyncExternalStore, type CSSProperties } from 'react'

export type FundoIntensity = 'sutil' | 'media'
export type FundoFade = 'none' | 'bottom' | 'radial'

export type FundoComumProps = {
  /** Peso do desenho. `sutil` some atrás de texto; `media` aguenta ficar sozinho numa área vazia. */
  intensity?: FundoIntensity
  /** Máscara que dissolve o fundo: para baixo ou do centro para as bordas. */
  fade?: FundoFade
  className?: string
}

/** Todo fundo ocupa o contêiner (que precisa de `relative`), fica atrás do conteúdo e não recebe o ponteiro. */
export const camadaDeFundo = 'pointer-events-none absolute inset-0 overflow-hidden'

const mascaras: Record<FundoFade, string | undefined> = {
  none: undefined,
  bottom: 'linear-gradient(to bottom, #000 25%, transparent 96%)',
  radial: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 20%, transparent 100%)',
}

export const mascara = (fade: FundoFade): CSSProperties | undefined => {
  const imagem = mascaras[fade]
  return imagem ? { maskImage: imagem, WebkitMaskImage: imagem } : undefined
}

const semHoverConsulta = '(hover: none)'
const assinarSemHover = (avisar: () => void) => {
  const consulta = window.matchMedia(semHoverConsulta)
  consulta.addEventListener('change', avisar)
  return () => consulta.removeEventListener('change', avisar)
}
const lerSemHover = () => window.matchMedia(semHoverConsulta).matches

/** Verdadeiro em telas de toque, onde nada deve depender de hover. */
export const useSemHover = () => useSyncExternalStore(assinarSemHover, lerSemHover, () => false)
