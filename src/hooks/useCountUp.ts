import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

/** Anima um número de `de` (0) até `alvo`. Com movimento reduzido, entrega o valor final direto. */
export function useCountUp(alvo: number, duracaoMs = 900, de = 0) {
  const reduzirMovimento = usePrefersReducedMotion()
  const [valor, setValor] = useState(de)
  const parado = reduzirMovimento || de === alvo

  useEffect(() => {
    if (parado) return
    let frame = 0
    const inicio = performance.now()
    const passo = (agora: number) => {
      const t = Math.min(1, (agora - inicio) / duracaoMs)
      setValor(de + (alvo - de) * easeOutCubic(t))
      if (t < 1) frame = requestAnimationFrame(passo)
    }
    frame = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(frame)
  }, [alvo, de, duracaoMs, parado])

  return parado ? alvo : valor
}
