import { createContext } from 'react'

export const LIMITE_DIARIO = 3

export type LimiteContextValue = {
  /** Análises feitas hoje (zera à meia-noite). */
  usadas: number
  limite: number
  /** Conta uma análise. Devolve `false` quando o limite do dia já foi atingido. */
  registrarAnalise: () => boolean
}

export const LimiteContext = createContext<LimiteContextValue | null>(null)
