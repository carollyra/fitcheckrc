import { useContext } from 'react'
import { VagaContext } from './vaga-context'

export function useVaga() {
  const context = useContext(VagaContext)
  if (!context) throw new Error('useVaga precisa estar dentro de <VagaProvider>')
  return context
}
