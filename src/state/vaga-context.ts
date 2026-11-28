import { createContext } from 'react'

export type VagaContextValue = {
  vaga: string
  setVaga: (vaga: string) => void
}

export const VagaContext = createContext<VagaContextValue | null>(null)
