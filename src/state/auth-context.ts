import { createContext } from 'react'

export type Provedor = 'email' | 'google' | 'apple' | 'linkedin'

export type Usuario = {
  provedor: Provedor
  /** Só existe quando a pessoa entra pelo e-mail. */
  email: string | null
  nome?: string
}

export type AuthContextValue = {
  usuario: Usuario | null
  entrar: (usuario: Usuario) => void
  sair: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
