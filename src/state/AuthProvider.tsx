import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { AuthContext, type Usuario } from './auth-context'

const STORAGE_KEY = 'fitcheck:usuario'
const PROVEDORES = ['email', 'google', 'apple', 'linkedin']

function lerUsuario(): Usuario | null {
  try {
    const salvo = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<Usuario> | null
    if (salvo && PROVEDORES.includes(salvo.provedor ?? '')) {
      return {
        provedor: salvo.provedor as Usuario['provedor'],
        email: salvo.email ?? null,
        ...(typeof salvo.nome === 'string' ? { nome: salvo.nome } : null),
      }
    }
  } catch {
    // Valor ilegível ou armazenamento bloqueado: segue sem sessão.
  }
  return null
}

/** Sessão simulada: guarda quem entrou no estado e no localStorage. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState(lerUsuario)

  const entrar = useCallback((proximo: Usuario) => {
    setUsuario(proximo)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(proximo))
    } catch {
      // Sem armazenamento: a sessão vale só enquanto a página estiver aberta.
    }
  }, [])

  const sair = useCallback(() => {
    setUsuario(null)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Nada a limpar.
    }
  }, [])

  const value = useMemo(() => ({ usuario, entrar, sair }), [usuario, entrar, sair])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
