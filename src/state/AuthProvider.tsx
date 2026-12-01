import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { AnaliseSalva } from '../data/historico'
import { AuthContext, type NovoUsuario, type Usuario } from './auth-context'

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
        plano: salvo.plano === 'pro' ? 'pro' : 'gratis',
        ...(typeof salvo.proDesde === 'string' ? { proDesde: salvo.proDesde } : null),
        analises: Array.isArray(salvo.analises) ? salvo.analises.filter(ehAnalise) : [],
      }
    }
  } catch {
    // Valor ilegível ou armazenamento bloqueado: segue sem sessão.
  }
  return null
}

function ehAnalise(item: unknown): item is AnaliseSalva {
  const a = item as Partial<AnaliseSalva> | null
  return !!a && typeof a.id === 'string' && typeof a.cargo === 'string' && typeof a.empresa === 'string' && typeof a.nota === 'number'
}

function salvar(usuario: Usuario | null) {
  try {
    if (usuario) localStorage.setItem(STORAGE_KEY, JSON.stringify(usuario))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Sem armazenamento: a sessão vale só enquanto a página estiver aberta.
  }
}

/** Sessão simulada: guarda quem entrou (e o plano) no estado e no localStorage. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState(lerUsuario)

  const entrar = useCallback((novo: NovoUsuario) => {
    const proximo: Usuario = { ...novo, plano: 'gratis', analises: novo.analises ?? [] }
    setUsuario(proximo)
    salvar(proximo)
  }, [])

  const atualizar = useCallback((mudancas: Partial<Omit<Usuario, 'provedor'>>) => {
    setUsuario((atual) => {
      if (!atual) return atual
      const proximo = { ...atual, ...mudancas }
      salvar(proximo)
      return proximo
    })
  }, [])

  const sair = useCallback(() => {
    setUsuario(null)
    salvar(null)
  }, [])

  const value = useMemo(() => ({ usuario, entrar, atualizar, sair }), [usuario, entrar, atualizar, sair])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
