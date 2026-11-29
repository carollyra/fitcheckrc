import { useContext } from 'react'
import { ModoDemoContext } from './modo-demo-context'

export function useModoDemo() {
  return useContext(ModoDemoContext)
}
