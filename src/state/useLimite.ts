import { useContext } from 'react'
import { LimiteContext } from './limite-context'

export function useLimite() {
  const context = useContext(LimiteContext)
  if (!context) throw new Error('useLimite precisa estar dentro de <LimiteProvider>')
  return context
}
