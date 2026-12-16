import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Tema = 'light' | 'dark'

type ContextoTema = { tema: Tema; definirTema: (tema: Tema) => void; alternarTema: () => void }

const Contexto = createContext<ContextoTema | null>(null)
const CHAVE = 'ds-tema'

function temaInicial(): Tema {
  const salvo = window.localStorage.getItem(CHAVE)
  if (salvo === 'light' || salvo === 'dark') return salvo
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * Liga o tema do design system na página inteira (atributo data-ds-theme no <html>), para que
 * modais, toasts e tudo o que é desenhado fora da árvore também troque de cor. Ao sair, desfaz.
 */
export function TemaProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>(temaInicial)

  useEffect(() => {
    document.documentElement.dataset.dsTheme = tema
    return () => {
      delete document.documentElement.dataset.dsTheme
    }
  }, [tema])

  const definirTema = useCallback((novo: Tema) => {
    window.localStorage.setItem(CHAVE, novo)
    setTema(novo)
  }, [])

  const valor = useMemo(
    () => ({ tema, definirTema, alternarTema: () => definirTema(tema === 'dark' ? 'light' : 'dark') }),
    [tema, definirTema],
  )

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useTema() {
  const contexto = useContext(Contexto)
  if (!contexto) throw new Error('useTema precisa de um TemaProvider acima na árvore.')
  return contexto
}
