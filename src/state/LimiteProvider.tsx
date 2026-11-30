import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { hojeLocal } from '../lib/tempo'
import { LIMITE_DIARIO, LimiteContext } from './limite-context'

const STORAGE_KEY = 'fitcheck:analises'

type Registro = { data: string; usadas: number }

function lerRegistro(): Registro {
  try {
    const salvo = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<Registro> | null
    if (salvo && typeof salvo.data === 'string' && Number.isInteger(salvo.usadas)) {
      return { data: salvo.data, usadas: Math.max(0, salvo.usadas as number) }
    }
  } catch {
    // Valor ilegível ou armazenamento bloqueado: começa do zero.
  }
  return { data: hojeLocal(), usadas: 0 }
}

function salvarRegistro(registro: Registro) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registro))
  } catch {
    // Sem armazenamento: a contagem vale só enquanto a página estiver aberta.
  }
}

/** Conta as análises do visitante por dia (3 grátis), guardando a data junto. */
export function LimiteProvider({ children }: { children: ReactNode }) {
  const [registro, setRegistro] = useState(lerRegistro)
  const usadas = registro.data === hojeLocal() ? registro.usadas : 0

  const registrarAnalise = useCallback(() => {
    const atual = lerRegistro()
    const hoje = hojeLocal()
    const usadasHoje = atual.data === hoje ? atual.usadas : 0
    if (usadasHoje >= LIMITE_DIARIO) {
      setRegistro({ data: hoje, usadas: usadasHoje })
      return false
    }
    const proximo = { data: hoje, usadas: usadasHoje + 1 }
    salvarRegistro(proximo)
    setRegistro(proximo)
    return true
  }, [])

  const value = useMemo(
    () => ({ usadas, limite: LIMITE_DIARIO, registrarAnalise }),
    [usadas, registrarAnalise],
  )

  return <LimiteContext.Provider value={value}>{children}</LimiteContext.Provider>
}
