import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react'
import { resultadoAnalise } from '../data/analise'
import { statusInicial, type IdMudanca, type ModoFolha, type StatusSugestao } from '../data/curriculo'
import { responder } from '../data/respostas'

/** `nova`: chegou durante a conversa (entra com animação). */
export type Mensagem =
  | { id: number; autor: 'usuario'; texto: string; nova?: boolean }
  | { id: number; autor: 'fitcheck'; texto: string; atalhos?: string[]; nova?: boolean }
  | { id: number; autor: 'fitcheck'; sugestoes: true; nova?: boolean }

type Estado = {
  mensagens: Mensagem[]
  status: Record<IdMudanca, StatusSugestao>
  digitando: boolean
  modo: ModoFolha
  /** Texto curto para leitores de tela sobre a última ação nas sugestões. */
  aviso: string
}

type Acao =
  | { tipo: 'enviar'; texto: string }
  | { tipo: 'responder'; texto: string; atalhos?: string[]; aplicar?: IdMudanca }
  | { tipo: 'aplicar'; id: IdMudanca; titulo: string }
  | { tipo: 'descartar'; id: IdMudanca; titulo: string }
  | { tipo: 'desfazer'; id: IdMudanca; titulo: string }
  | { tipo: 'modo'; modo: ModoFolha }

let proximoId = 100
const novoId = () => ++proximoId

function estadoInicial(cargo: string): Estado {
  return {
    mensagens: [
      {
        id: 1,
        autor: 'fitcheck',
        texto: `Analisei seu currículo para a vaga de ${cargo}. Sua nota é ${resultadoAnalise.nota}. Separei 3 ajustes que podem subir essa nota.`,
      },
      { id: 2, autor: 'fitcheck', sugestoes: true },
      { id: 3, autor: 'usuario', texto: 'Pode deixar o resumo mais curto?' },
      {
        id: 4,
        autor: 'fitcheck',
        texto: 'Encurtei para 2 linhas, mantendo os números. A mudança já está no currículo ao lado.',
      },
    ],
    status: statusInicial,
    digitando: false,
    modo: 'editado',
    aviso: '',
  }
}

function reducer(estado: Estado, acao: Acao): Estado {
  switch (acao.tipo) {
    case 'enviar':
      return {
        ...estado,
        digitando: true,
        mensagens: [...estado.mensagens, { id: novoId(), autor: 'usuario', texto: acao.texto, nova: true }],
      }
    case 'responder': {
      const mensagem: Mensagem = {
        id: novoId(),
        autor: 'fitcheck',
        texto: acao.texto,
        atalhos: acao.atalhos,
        nova: true,
      }
      return {
        ...estado,
        digitando: false,
        mensagens: [...estado.mensagens, mensagem],
        status: acao.aplicar ? { ...estado.status, [acao.aplicar]: 'aplicado' } : estado.status,
        modo: acao.aplicar ? 'editado' : estado.modo,
      }
    }
    case 'aplicar':
      return {
        ...estado,
        status: { ...estado.status, [acao.id]: 'aplicado' },
        modo: 'editado',
        aviso: `Sugestão aplicada: ${acao.titulo}. A mudança está destacada no currículo.`,
      }
    case 'descartar':
      return {
        ...estado,
        status: { ...estado.status, [acao.id]: 'descartado' },
        aviso: `Sugestão descartada: ${acao.titulo}.`,
      }
    case 'desfazer':
      return {
        ...estado,
        status: { ...estado.status, [acao.id]: 'padrao' },
        aviso: `Sugestão restaurada: ${acao.titulo}.`,
      }
    case 'modo':
      return { ...estado, modo: acao.modo }
  }
}

const ATRASO_RESPOSTA_MS = 900

export function useChat(cargo: string) {
  const [estado, dispatch] = useReducer(reducer, cargo, estadoInicial)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const pendentes = timers.current
    return () => pendentes.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const enviar = useCallback(
    (texto: string) => {
      const limpo = texto.trim()
      if (!limpo || estado.digitando) return
      dispatch({ tipo: 'enviar', texto: limpo })
      const resposta = responder(limpo)
      timers.current.push(
        window.setTimeout(() => dispatch({ tipo: 'responder', ...resposta }), ATRASO_RESPOSTA_MS),
      )
    },
    [estado.digitando],
  )

  const aplicadas = useMemo(
    () =>
      new Set(
        (Object.entries(estado.status) as Array<[IdMudanca, StatusSugestao]>)
          .filter(([, status]) => status === 'aplicado')
          .map(([id]) => id),
      ),
    [estado.status],
  )

  return { ...estado, aplicadas, enviar, dispatch }
}
