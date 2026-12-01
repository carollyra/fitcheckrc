import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

/**
 * Número que corre até `alvo`: parte de `de` (0) e, quando o alvo muda, sai do valor
 * mostrado na hora. Com movimento reduzido, entrega o valor final direto.
 */
export function useCountUp(alvo: number, duracaoMs = 900, de = 0) {
  const reduzirMovimento = usePrefersReducedMotion()
  const [valor, setValor] = useState(de)
  const atualRef = useRef(de)

  useEffect(() => {
    if (reduzirMovimento) {
      atualRef.current = alvo
      return
    }
    const partida = atualRef.current
    if (partida === alvo) return
    let frame = 0
    const inicio = performance.now()
    const passo = (agora: number) => {
      const t = Math.min(1, (agora - inicio) / duracaoMs)
      atualRef.current = partida + (alvo - partida) * easeOutCubic(t)
      setValor(atualRef.current)
      if (t < 1) frame = requestAnimationFrame(passo)
    }
    frame = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(frame)
  }, [alvo, duracaoMs, reduzirMovimento])

  return reduzirMovimento ? alvo : valor
}
