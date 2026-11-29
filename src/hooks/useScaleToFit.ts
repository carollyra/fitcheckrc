import { useLayoutEffect, useState, type RefObject } from 'react'

/** Escala para que um conteúdo de `larguraBase` caiba na largura do elemento. */
export function useScaleToFit(ref: RefObject<HTMLElement | null>, larguraBase: number, inicial = 0.75) {
  const [escala, setEscala] = useState(inicial)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const atualizar = () => setEscala(el.clientWidth / larguraBase)
    atualizar()
    const observer = new ResizeObserver(atualizar)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, larguraBase])

  return escala
}
