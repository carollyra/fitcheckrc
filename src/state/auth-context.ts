import { createContext } from 'react'

export type Provedor = 'email' | 'google' | 'apple' | 'linkedin'
export type Plano = 'gratis' | 'pro'

export type Usuario = {
  provedor: Provedor
  email: string | null
  nome?: string
  plano: Plano
  /** Data (ISO) em que a assinatura Pro começou. */
  proDesde?: string
}

/** Dados de quem acabou de entrar: toda conta começa no plano Grátis. */
export type NovoUsuario = Omit<Usuario, 'plano' | 'proDesde'>

export type AuthContextValue = {
  usuario: Usuario | null
  entrar: (usuario: NovoUsuario) => void
  atualizar: (mudancas: Partial<Omit<Usuario, 'provedor'>>) => void
  sair: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
