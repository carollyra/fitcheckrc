import { TickCircle } from 'iconsax-react'
import { createContext, useContext, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from './Icon'

export type FlowOrientation = 'horizontal' | 'vertical'
export type FlowNodeStatus = 'pending' | 'active' | 'done'

const Orientacao = createContext<FlowOrientation>('horizontal')

/* Marca de cada peça no DOM. As ligações são calculadas a partir destas marcas, não da árvore do React. */
const PECA = 'data-flow'
const ESTADO = 'data-flow-estado'

type Ligacao = { d: string; feita: boolean }
type Pontas = { entradas: HTMLElement[]; saidas: HTMLElement[] }

/** Peças do fluxo que são filhas diretas de `raiz` na estrutura, mesmo com elementos comuns no meio. */
function filhas(raiz: HTMLElement): HTMLElement[] {
  return Array.from(raiz.querySelectorAll<HTMLElement>(`[${PECA}]`)).filter((peca) => peca.parentElement?.closest(`[${PECA}]`) === raiz)
}

/**
 * Percorre a estrutura e devolve por onde se entra e por onde se sai de cada peça, anotando os pares ligados.
 * Sequência (raiz e lista): cada item liga no seguinte. Paralelo: todos os ramos entram e saem juntos.
 */
function percorrer(peca: HTMLElement, pares: Array<[HTMLElement, HTMLElement]>): Pontas {
  const tipo = peca.getAttribute(PECA)
  if (tipo === 'no') return { entradas: [peca], saidas: [peca] }

  const partes = filhas(peca).map((filha) => percorrer(filha, pares))
  if (partes.length === 0) return { entradas: [], saidas: [] }

  if (tipo === 'paralelo') {
    return { entradas: partes.flatMap((parte) => parte.entradas), saidas: partes.flatMap((parte) => parte.saidas) }
  }
  for (let i = 0; i < partes.length - 1; i += 1) {
    for (const origem of partes[i].saidas) for (const destino of partes[i + 1].entradas) pares.push([origem, destino])
  }
  return { entradas: partes[0].entradas, saidas: partes[partes.length - 1].saidas }
}

/** Curva suave entre a saída de um nó e a entrada do outro, em coordenadas da área do diagrama. */
function tracar(origem: DOMRect, destino: DOMRect, area: DOMRect, orientacao: FlowOrientation): string {
  const n = (valor: number) => Math.round(valor * 10) / 10
  if (orientacao === 'horizontal') {
    const x1 = origem.right - area.left
    const y1 = origem.top + origem.height / 2 - area.top
    /* A ponta para 2px antes do nó, para a seta não encostar na borda. */
    const x2 = destino.left - area.left - 2
    const y2 = destino.top + destino.height / 2 - area.top
    const meio = (x1 + x2) / 2
    return `M${n(x1)} ${n(y1)} C${n(meio)} ${n(y1)} ${n(meio)} ${n(y2)} ${n(x2)} ${n(y2)}`
  }
  const x1 = origem.left + origem.width / 2 - area.left
  const y1 = origem.bottom - area.top
  const x2 = destino.left + destino.width / 2 - area.left
  const y2 = destino.top - area.top - 2
  const meio = (y1 + y2) / 2
  return `M${n(x1)} ${n(y1)} C${n(x1)} ${n(meio)} ${n(x2)} ${n(meio)} ${n(x2)} ${n(y2)}`
}

export type FlowRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'aria-label'> & {
  /** Direção do fluxo: da esquerda para a direita ou de cima para baixo. */
  orientation?: FlowOrientation
  /** Nome do diagrama para leitores de tela. */
  label: string
  ref?: Ref<HTMLDivElement>
}

/**
 * Diagrama de etapas ligadas por linhas. As ligações são desenhadas num SVG por trás dos nós
 * e recalculadas sempre que o diagrama ou algum nó muda de tamanho.
 */
function Root({ orientation = 'horizontal', label, className, children, ref, ...resto }: FlowRootProps) {
  const id = useId()
  const rolagem = useRef<HTMLDivElement | null>(null)
  const area = useRef<HTMLDivElement>(null)
  const observador = useRef<ResizeObserver | null>(null)
  const [ligacoes, setLigacoes] = useState<Ligacao[]>([])
  const [rola, setRola] = useState(false)
  const medir = useRef(() => {})

  useLayoutEffect(() => {
    medir.current = () => {
      const raiz = area.current
      if (!raiz) return
      const pares: Array<[HTMLElement, HTMLElement]> = []
      percorrer(raiz, pares)
      const caixa = raiz.getBoundingClientRect()
      const novas = pares.map(([origem, destino]) => {
        const chegada = destino.getAttribute(ESTADO)
        return {
          d: tracar(origem.getBoundingClientRect(), destino.getBoundingClientRect(), caixa, orientation),
          feita: origem.getAttribute(ESTADO) === 'done' && (chegada === 'done' || chegada === 'active'),
        }
      })
      /* Só troca o estado quando algo mudou: este efeito roda a cada renderização. */
      setLigacoes((antigas) => (JSON.stringify(antigas) === JSON.stringify(novas) ? antigas : novas))
      const caixaDeRolagem = rolagem.current
      if (caixaDeRolagem) setRola(caixaDeRolagem.scrollWidth > caixaDeRolagem.clientWidth + 1)
    }
  }, [orientation])

  useLayoutEffect(() => {
    const novo = new ResizeObserver(() => medir.current())
    observador.current = novo
    if (rolagem.current) novo.observe(rolagem.current)
    /* A fonte da página pode chegar depois da primeira medida. */
    void document.fonts?.ready.then(() => medir.current())
    return () => {
      novo.disconnect()
      observador.current = null
    }
  }, [])

  /* Sem dependências de propósito: nós podem entrar, sair ou mudar de estado em qualquer renderização. */
  useLayoutEffect(() => {
    const raiz = area.current
    if (!raiz) return
    medir.current()
    const atual = observador.current
    if (!atual) return
    atual.observe(raiz)
    for (const peca of raiz.querySelectorAll(`[${PECA}="no"]`)) atual.observe(peca)
  })

  const ligar = (no: HTMLDivElement | null) => {
    rolagem.current = no
    if (typeof ref === 'function') ref(no)
    else if (ref) ref.current = no
  }

  return (
    <Orientacao.Provider value={orientation}>
      {/* A folga de 4px deixa o anel de foco dos nós inteiro dentro da área que rola. */}
      <div
        ref={ligar}
        role="group"
        aria-label={label}
        tabIndex={rola ? 0 : undefined}
        className={cn('ds-foco max-w-full min-w-0 overflow-x-auto rounded-ds-sm p-4 font-ds-sans', className)}
        {...resto}
      >
        <div
          ref={area}
          role="list"
          {...{ [PECA]: 'raiz' }}
          className={cn('relative mx-auto flex w-max', orientation === 'horizontal' ? 'flex-row items-center gap-40' : 'flex-col items-center gap-32')}
        >
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none">
            <defs>
              <marker id={`${id}-seta`} markerWidth="7" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0 0.5 7 4 0 7.5z" className="fill-ds-inactive" />
              </marker>
              <marker id={`${id}-seta-feita`} markerWidth="7" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0 0.5 7 4 0 7.5z" className="fill-ds-strong" />
              </marker>
            </defs>
            {ligacoes.map((ligacao, indice) => (
              <path
                key={indice}
                d={ligacao.d}
                strokeWidth={1.5}
                strokeLinecap="round"
                markerEnd={`url(#${id}-seta${ligacao.feita ? '-feita' : ''})`}
                className={cn('transition-colors duration-300 ease-ds', ligacao.feita ? 'stroke-ds-strong' : 'stroke-ds-inactive')}
              />
            ))}
          </svg>
          {children}
        </div>
      </div>
    </Orientacao.Provider>
  )
}

const estados: Record<FlowNodeStatus, { caixa: string; lido: string }> = {
  pending: { caixa: 'border-ds-hairline bg-ds-base text-ds-subtle', lido: 'pendente' },
  active: { caixa: 'border-ds-brand bg-ds-brand-tint text-ds-link', lido: 'etapa atual' },
  done: { caixa: 'border-ds-sucesso-borda bg-ds-sucesso-tint text-ds-sucesso-texto', lido: 'concluída' },
}

export type FlowNodeProps = HTMLAttributes<HTMLDivElement> & {
  /** Estado da etapa. Sem ele, o nó é neutro. A etapa `active` recebe `aria-current="step"`. */
  status?: FlowNodeStatus
  /** Tira a moldura padrão: o conteúdo passa a ser o nó inteiro (um cartão, um anel de nota, um botão). */
  bare?: boolean
  ref?: Ref<HTMLDivElement>
}

/** Um nó do fluxo. As ligações saem e chegam pelo meio das bordas dele. */
function Node({ status, bare = false, className, children, ref, ...resto }: FlowNodeProps) {
  return (
    <div
      ref={ref}
      role="listitem"
      aria-current={status === 'active' ? 'step' : undefined}
      {...{ [PECA]: 'no', [ESTADO]: status }}
      className={cn(
        'relative flex min-w-0 shrink-0 items-center justify-center',
        !bare && 'min-h-40 gap-6 rounded-ds-md border px-14 py-8 text-center text-ds-legenda font-medium transition-colors duration-300 ease-ds',
        !bare && (status ? estados[status].caixa : 'border-ds-line bg-ds-base text-ds-strong'),
        className,
      )}
      {...resto}
    >
      {!bare && status === 'done' && <Icon icon={TickCircle} size={16} variant="Bold" />}
      {!bare && status === 'active' && <span aria-hidden="true" className="size-6 shrink-0 rounded-ds-full bg-current" />}
      {children}
      {status && <span className="sr-only">, {estados[status].lido}</span>}
    </div>
  )
}

export type FlowParallelProps = Omit<HTMLAttributes<HTMLDivElement>, 'aria-label'> & {
  /** Nome do conjunto de ramos para leitores de tela. */
  label?: string
  children: ReactNode
  ref?: Ref<HTMLDivElement>
}

/** Ramos que acontecem ao mesmo tempo: o nó anterior liga em todos, e todos ligam no nó seguinte. */
function Parallel({ label = 'Em paralelo', className, children, ref, ...resto }: FlowParallelProps) {
  const orientacao = useContext(Orientacao)
  return (
    <div ref={ref} role="listitem" {...{ [PECA]: 'paralelo' }} className="flex shrink-0" {...resto}>
      <div role="list" aria-label={label} className={cn('flex items-stretch gap-12', orientacao === 'horizontal' ? 'flex-col' : 'flex-row', className)}>
        {children}
      </div>
    </div>
  )
}

export type FlowListProps = Omit<HTMLAttributes<HTMLDivElement>, 'aria-label'> & {
  /** Nome da sequência para leitores de tela. */
  label?: string
  children: ReactNode
  ref?: Ref<HTMLDivElement>
}

/** Sequência de nós dentro de um ramo paralelo: um ramo com mais de uma etapa. */
function List({ label = 'Sequência', className, children, ref, ...resto }: FlowListProps) {
  const orientacao = useContext(Orientacao)
  return (
    <div ref={ref} role="listitem" {...{ [PECA]: 'lista' }} className="flex shrink-0" {...resto}>
      <div
        role="list"
        aria-label={label}
        className={cn('flex flex-1 items-center justify-between', orientacao === 'horizontal' ? 'flex-row gap-40' : 'flex-col gap-32', className)}
      >
        {children}
      </div>
    </div>
  )
}

/** Diagrama de fluxo: `Flow.Root` com `Flow.Node` em sequência, `Flow.Parallel` para ramos e `Flow.List` para ramos com várias etapas. */
export const Flow = { Root, Node, Parallel, List }
