import { useRef, type ReactNode } from 'react'
import { useScaleToFit } from '../../hooks/useScaleToFit'
import { ModoDemoContext } from '../../state/modo-demo-context'

const LARGURA_TELA = 1440

/**
 * Moldura de janela com uma tela do app em escala real (1440 × 900),
 * reduzida para caber. A tela é um container próprio (@container), então
 * mostra sempre o layout de desktop, e roda no modo demonstração.
 */
export function TelaEmEscala({ children }: { children: ReactNode }) {
  const telaRef = useRef<HTMLDivElement>(null)
  const escala = useScaleToFit(telaRef, LARGURA_TELA)

  return (
    <div className="relative aspect-mockup w-full overflow-hidden rounded-2xl bg-neutral-0/40 ring-1 ring-neutral-0/70 ring-inset">
      <div
        ref={telaRef}
        className="absolute top-1/16 left-1/20 aspect-app w-9/10 overflow-hidden rounded-lg bg-neutral-0 shadow-lg"
      >
        <div
          className="@container h-app-height w-app origin-top-left"
          style={{ transform: `scale(${escala})` }}
        >
          <ModoDemoContext.Provider value>{children}</ModoDemoContext.Provider>
        </div>
      </div>
    </div>
  )
}
