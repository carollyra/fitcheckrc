import { createContext } from 'react'

export const LIMITE_DIARIO = 3

export type LimiteContextValue = {
  /** Análises feitas hoje (zera à meia-noite). */
  usadas: number
  limite: number
  /** Plano Pro: o limite diário não vale. */
  ilimitado: boolean
  /** Conta uma análise. Devolve `false` quando o limite do dia já foi atingido. */
  registrarAnalise: () => boolean
  /** Apaga a contagem (ao excluir a conta). */
  zerar: () => void
}

export const LimiteContext = createContext<LimiteContextValue | null>(null)
