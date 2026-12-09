import { useEffect, useState } from 'react'

const INTERVALO_MS = 50

/**
 * Efeito "scramble": quando `ativo`, depois de `atrasoMs`, os dígitos de `final` trocam por
 * números aleatórios por `duracaoMs` e depois assentam no valor final.
 */
export function useEmbaralhar(final: string, ativo: boolean, atrasoMs = 0, duracaoMs = 500) {
  const [texto, setTexto] = useState(final)

  useEffect(() => {
    if (!ativo) return
    let intervalo = 0
    const espera = window.setTimeout(() => {
      const inicio = performance.now()
      intervalo = window.setInterval(() => {
        if (performance.now() - inicio >= duracaoMs) {
          window.clearInterval(intervalo)
          setTexto(final)
          return
        }
        setTexto(final.replace(/\d/g, () => String(Math.floor(Math.random() * 10))))
      }, INTERVALO_MS)
    }, atrasoMs)
    return () => {
      window.clearTimeout(espera)
      window.clearInterval(intervalo)
      setTexto(final)
    }
  }, [final, ativo, atrasoMs, duracaoMs])

  return texto
}
