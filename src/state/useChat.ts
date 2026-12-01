import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react'
import { statusInicial, type IdMudanca, type IdSugestao, type ModoFolha, type StatusSugestao } from '../data/curriculo'
import { responder } from '../data/respostas'

/** `nova`: chegou durante a conversa (entra com animação). */
export type Mensagem =
  | { id: number; autor: 'usuario'; texto: string; nova?: boolean }
  | { id: number; autor: 'fitcheck'; texto: string; atalhos?: string[]; nova?: boolean }
  | { id: number; autor: 'fitcheck'; sugestoes: true; nova?: boolean }

type Estado = {
  mensagens: Mensagem[]
  status: Record<IdSugestao, StatusSugestao>
  /** Mudanças feitas pela conversa (fora da lista de sugestões). */
  conversa: IdMudanca[]
  digitando: boolean
  modo: ModoFolha
  /** Texto curto para leitores de tela sobre a última ação nas sugestões. */
  aviso: string
}

type Acao =
  | { tipo: 'enviar'; texto: string }
  | { tipo: 'responder'; texto: string; atalhos?: string[]; aplicar?: IdMudanca }
  | { tipo: 'aplicar'; id: IdSugestao; titulo: string }
  | { tipo: 'descartar'; id: IdSugestao; titulo: string }
  | { tipo: 'desfazer'; id: IdSugestao; titulo: string }
  | { tipo: 'modo'; modo: ModoFolha }

let proximoId = 100
const novoId = () => ++proximoId

const ehSugestao = (id: IdMudanca): id is IdSugestao => id !== 'resumoCurto'

function estadoInicial({ cargo, nota, nova }: { cargo: string; nota: number; nova: boolean }): Estado {
  if (nova) {
    return {
      mensagens: [{ id: 1, autor: 'fitcheck', texto: 'Cole a descrição da vaga e anexe seu currículo para eu analisar.' }],
      status: { figma: 'padrao', resumo: 'padrao', experiencia: 'padrao' },
      conversa: [],
      digitando: false,
      modo: 'editado',
      aviso: '',
    }
  }
  return {
    mensagens: [
      {
        id: 1,
        autor: 'fitcheck',
        texto: `Analisei seu currículo para a vaga de ${cargo}. Sua nota é ${nota}. Separei 3 ajustes que podem subir essa nota.`,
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
    // O resumo já foi encurtado na conversa de exemplo acima.
    conversa: ['resumoCurto'],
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
        status: acao.aplicar && ehSugestao(acao.aplicar) ? { ...estado.status, [acao.aplicar]: 'aplicado' } : estado.status,
        conversa:
          acao.aplicar && !ehSugestao(acao.aplicar) && !estado.conversa.includes(acao.aplicar)
            ? [...estado.conversa, acao.aplicar]
            : estado.conversa,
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
        aviso:
          estado.status[acao.id] === 'aplicado'
            ? `Mudança desfeita: ${acao.titulo}. Ela saiu da versão editada.`
            : `Sugestão restaurada: ${acao.titulo}.`,
      }
    case 'modo':
      return { ...estado, modo: acao.modo }
  }
}

const ATRASO_RESPOSTA_MS = 900

/** `nova`: começa só com o pedido da vaga e do currículo, sem a conversa de exemplo. */
export function useChat(cargo: string, nota: number, nova = false) {
  const [estado, dispatch] = useReducer(reducer, { cargo, nota, nova }, estadoInicial)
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
      new Set<IdMudanca>([
        ...(Object.entries(estado.status) as Array<[IdSugestao, StatusSugestao]>)
          .filter(([, status]) => status === 'aplicado')
          .map(([id]) => id),
        ...estado.conversa,
      ]),
    [estado.status, estado.conversa],
  )

  return { ...estado, aplicadas, enviar, dispatch }
}
