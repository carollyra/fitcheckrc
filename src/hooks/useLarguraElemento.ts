import { useLayoutEffect, useState, type RefObject } from 'react'

/** Largura atual de um elemento (acompanha redimensionamentos). */
export function useLarguraElemento(ref: RefObject<HTMLElement | null>) {
  const [largura, setLargura] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const atualizar = () => setLargura(el.clientWidth)
    atualizar()
    const observer = new ResizeObserver(atualizar)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return largura
}
