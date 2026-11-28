import { createContext } from 'react'

export type VagaContextValue = {
  vaga: string
  setVaga: (vaga: string) => void
  /** Cargo e empresa identificados na vaga analisada. */
  cargo: string
  empresa: string
}

export const VagaContext = createContext<VagaContextValue | null>(null)
