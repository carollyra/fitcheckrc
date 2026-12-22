import { useCallback, useEffect, useRef, useState } from 'react'

export type EstadoCopia = 'parado' | 'copiado' | 'falhou'

/**
 * Copia um texto para a área de transferência e guarda o resultado por um instante,
 * para o controle mostrar a confirmação e depois voltar ao estado inicial.
 */
export function useCopiar(tempo = 1600) {
  const [estado, setEstado] = useState<EstadoCopia>('parado')
  const espera = useRef(0)

  useEffect(() => () => window.clearTimeout(espera.current), [])

  const copiar = useCallback(
    async (texto: string) => {
      let deuCerto = true
      try {
        await navigator.clipboard.writeText(texto)
      } catch {
        // Sem permissão ou fora de contexto seguro: o controle avisa em vez de falhar calado.
        deuCerto = false
      }
      setEstado(deuCerto ? 'copiado' : 'falhou')
      window.clearTimeout(espera.current)
      espera.current = window.setTimeout(() => setEstado('parado'), tempo)
      return deuCerto
    },
    [tempo],
  )

  return { estado, copiar }
}

/** Troca letras e números por pontos, deixando os últimos à mostra para a pessoa reconhecer o valor. */
export function mascarar(texto: string, visiveis = 2) {
  const caracteres = [...texto]
  let restantes = caracteres.filter((caractere) => /[\p{L}\p{N}]/u.test(caractere)).length
  return caracteres.map((caractere) => (/[\p{L}\p{N}]/u.test(caractere) && restantes-- > visiveis ? '•' : caractere)).join('')
}
