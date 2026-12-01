import { useRef, type ReactNode } from 'react'
import { useScaleToFit } from '../../hooks/useScaleToFit'
import { ModoDemoContext } from '../../state/modo-demo-context'

const LARGURA_TELA = 1440

/**
 * Moldura 16:10 com uma tela do app em tamanho real (1440 × 900), reduzida
 * para caber exatamente na largura da moldura. A tela é um container próprio
 * (@container), então mostra sempre o layout de desktop, e roda no modo demonstração.
 */
export function TelaEmEscala({ children }: { children: ReactNode }) {
  const molduraRef = useRef<HTMLDivElement>(null)
  const escala = useScaleToFit(molduraRef, LARGURA_TELA)

  return (
    <div
      ref={molduraRef}
      className="relative aspect-app w-full overflow-hidden rounded-lg border border-neutral-0/60 bg-neutral-0"
    >
      <div
        className="@container absolute top-0 left-0 h-app-height w-app origin-top-left"
        style={{ transform: `scale(${escala})` }}
      >
        <ModoDemoContext.Provider value>{children}</ModoDemoContext.Provider>
      </div>
    </div>
  )
}
