import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

/** Anima um número de 0 até `alvo`. Com movimento reduzido, entrega o valor final direto. */
export function useCountUp(alvo: number, duracaoMs = 900) {
  const reduzirMovimento = usePrefersReducedMotion()
  const [valor, setValor] = useState(0)

  useEffect(() => {
    if (reduzirMovimento) return
    let frame = 0
    const inicio = performance.now()
    const passo = (agora: number) => {
      const t = Math.min(1, (agora - inicio) / duracaoMs)
      setValor(alvo * easeOutCubic(t))
      if (t < 1) frame = requestAnimationFrame(passo)
    }
    frame = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(frame)
  }, [alvo, duracaoMs, reduzirMovimento])

  return reduzirMovimento ? alvo : valor
}
