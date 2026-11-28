import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { vagaAnalisada } from '../data/analise'
import { VagaContext } from './vaga-context'

const STORAGE_KEY = 'fitcheck:vaga'

function readStoredVaga() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

/** Guarda o texto da vaga entre as telas (e sobrevive a um refresh na mesma aba). */
export function VagaProvider({ children }: { children: ReactNode }) {
  const [vaga, setVagaState] = useState(readStoredVaga)

  const setVaga = useCallback((next: string) => {
    setVagaState(next)
    try {
      sessionStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Sem armazenamento disponível: o estado em memória continua valendo.
    }
  }, [])

  // A identificação de cargo e empresa ainda é simulada com os dados de exemplo.
  const value = useMemo(
    () => ({ vaga, setVaga, cargo: vagaAnalisada.cargo, empresa: vagaAnalisada.empresa }),
    [vaga, setVaga],
  )

  return <VagaContext.Provider value={value}>{children}</VagaContext.Provider>
}
