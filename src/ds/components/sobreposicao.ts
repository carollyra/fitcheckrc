import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'

const FOCAVEIS =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Marca de tudo o que flutua acima da página (popover, toast): o foco pode ir para lá sem ser puxado de volta. */
export const CAMADA = 'data-ds-camada'

/** Elementos que recebem foco dentro de um contêiner, na ordem do documento. */
export function focaveis(raiz: HTMLElement): HTMLElement[] {
  return Array.from(raiz.querySelectorAll<HTMLElement>(FOCAVEIS)).filter(
    (elemento) => !elemento.closest('[inert]') && elemento.getClientRects().length > 0,
  )
}

/* Pilha das sobreposições abertas: só a de cima responde ao Esc e prende o foco. */
const pilha: symbol[] = []

function useNaPilha(ativo: boolean) {
  const [chave] = useState(() => Symbol('camada'))
  useEffect(() => {
    if (!ativo) return
    pilha.push(chave)
    return () => {
      const posicao = pilha.indexOf(chave)
      if (posicao >= 0) pilha.splice(posicao, 1)
    }
  }, [ativo, chave])
  return () => pilha[pilha.length - 1] === chave
}

/** Fecha com Esc, respeitando a ordem de abertura quando há mais de uma sobreposição. */
export function useEsc(ativo: boolean, aoFechar: () => void) {
  const noTopo = useNaPilha(ativo)
  const fechar = useRef(aoFechar)
  const topo = useRef(noTopo)
  useEffect(() => {
    fechar.current = aoFechar
    topo.current = noTopo
  })

  useEffect(() => {
    if (!ativo) return
    const tecla = (evento: KeyboardEvent) => {
      if (evento.key !== 'Escape' || !topo.current()) return
      evento.stopPropagation()
      fechar.current()
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [ativo])
}

const pilhaFoco: symbol[] = []

/**
 * Prende o foco dentro do contêiner enquanto ativo e o devolve a quem o tinha quando desativa.
 * Ao abrir, foca o elemento com `data-autofocus` ou, na falta dele, o próprio contêiner.
 */
export function usePrenderFoco(contenedor: RefObject<HTMLElement | null>, ativo: boolean) {
  const [chave] = useState(() => Symbol('foco'))
  useEffect(() => {
    if (!ativo) return
    const raiz = contenedor.current
    if (!raiz) return
    const anterior = document.activeElement as HTMLElement | null
    const inicial = raiz.querySelector<HTMLElement>('[data-autofocus]') ?? raiz
    inicial.focus({ preventScroll: true })
    pilhaFoco.push(chave)

    const tecla = (evento: KeyboardEvent) => {
      /* Com um diálogo aberto por cima de outro, só o de cima prende o foco. */
      if (evento.key !== 'Tab' || pilhaFoco[pilhaFoco.length - 1] !== chave) return
      const atual = document.activeElement as HTMLElement | null
      if (atual?.closest(`[${CAMADA}]`)) return
      const lista = focaveis(raiz)
      if (lista.length === 0) {
        evento.preventDefault()
        raiz.focus()
        return
      }
      const primeiro = lista[0]
      const ultimo = lista[lista.length - 1]
      const fora = !atual || !raiz.contains(atual)
      if (evento.shiftKey && (fora || atual === primeiro || atual === raiz)) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && (fora || atual === ultimo)) {
        evento.preventDefault()
        primeiro.focus()
      }
    }
    document.addEventListener('keydown', tecla)
    return () => {
      document.removeEventListener('keydown', tecla)
      const posicao = pilhaFoco.indexOf(chave)
      if (posicao >= 0) pilhaFoco.splice(posicao, 1)
      if (anterior?.isConnected) anterior.focus({ preventScroll: true })
    }
  }, [ativo, contenedor, chave])
}

let travas = 0
let estiloAnterior: { overflow: string; paddingRight: string } | null = null

/** Trava a rolagem do fundo, compensando a largura da barra para a página não pular. */
export function useTravarRolagem(ativo: boolean) {
  useLayoutEffect(() => {
    if (!ativo) return
    const corpo = document.body
    if (travas === 0) {
      const barra = window.innerWidth - document.documentElement.clientWidth
      estiloAnterior = { overflow: corpo.style.overflow, paddingRight: corpo.style.paddingRight }
      corpo.style.overflow = 'hidden'
      if (barra > 0) corpo.style.paddingRight = `${barra}px`
    }
    travas += 1
    return () => {
      travas -= 1
      if (travas === 0 && estiloAnterior) {
        corpo.style.overflow = estiloAnterior.overflow
        corpo.style.paddingRight = estiloAnterior.paddingRight
        estiloAnterior = null
      }
    }
  }, [ativo])
}

/** Junta as garantias de um diálogo modal: foco preso e devolvido, Esc e fundo travado. */
export function useDialogoModal(aberto: boolean, aoFechar: () => void, fechaComEsc = true) {
  const painel = useRef<HTMLDivElement>(null)
  useTravarRolagem(aberto)
  usePrenderFoco(painel, aberto)
  useEsc(aberto && fechaComEsc, aoFechar)
  return painel
}

/** Estado aberto/fechado que funciona controlado (`open`) ou por conta própria (`defaultOpen`). */
export function useAberto(open: boolean | undefined, defaultOpen: boolean, onOpenChange?: (aberto: boolean) => void) {
  const [interno, setInterno] = useState(defaultOpen)
  const aviso = useRef(onOpenChange)
  useEffect(() => {
    aviso.current = onOpenChange
  })
  const controlado = open !== undefined
  const definir = useCallback(
    (novo: boolean) => {
      if (!controlado) setInterno(novo)
      aviso.current?.(novo)
    },
    [controlado],
  )
  return [open ?? interno, definir] as const
}

/**
 * Nó próprio no fim do body para o portal de um diálogo. Existe desde a montagem e vai para o fim do body
 * a cada abertura: assim o diálogo fica acima dos que abriram antes dele e abaixo dos menus, listas e
 * diálogos que nascem de dentro dele, mesmo quando todos dividem a mesma camada de z-index.
 */
export function useRaizDeCamada(aberto: boolean) {
  const [raiz] = useState(() => {
    if (typeof document === 'undefined') return null
    const no = document.createElement('div')
    no.className = 'ds contents'
    return no
  })
  const [eraAberto, setEraAberto] = useState(false)
  if (eraAberto !== aberto) {
    setEraAberto(aberto)
    /* Precisa acontecer antes de o conteúdo montar: os portais de dentro entram no body logo depois deste. */
    if (aberto && raiz) document.body.appendChild(raiz)
  }
  useLayoutEffect(() => {
    if (!raiz) return
    if (!raiz.isConnected) document.body.appendChild(raiz)
    return () => raiz.remove()
  }, [raiz])
  return raiz
}

/** Acompanha uma media query da janela. */
export function useMidia(consulta: string) {
  const [bate, setBate] = useState(() => typeof window !== 'undefined' && window.matchMedia(consulta).matches)
  useEffect(() => {
    const midia = window.matchMedia(consulta)
    const ouvir = () => setBate(midia.matches)
    midia.addEventListener('change', ouvir)
    return () => midia.removeEventListener('change', ouvir)
  }, [consulta])
  return bate
}

export type Lado = 'top' | 'bottom' | 'left' | 'right'
export type Alinhamento = 'start' | 'center' | 'end'
export type Posicao = Lado | `${Lado}-start` | `${Lado}-end`

type Caixa = { top: number; left: number; width: number; height: number }

const OPOSTO: Record<Lado, Lado> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }
const limitar = (valor: number, minimo: number, maximo: number) => Math.min(Math.max(valor, minimo), Math.max(minimo, maximo))

/**
 * Calcula onde um flutuante fica em relação à âncora (coordenadas da janela). Se não couber do lado
 * pedido e couber do oposto, vira; no outro eixo, desliza para não passar da margem da tela.
 */
export function posicionar(
  ancora: Caixa,
  flutuante: { width: number; height: number },
  posicao: Posicao,
  { distancia = 8, margem = 8 }: { distancia?: number; margem?: number } = {},
) {
  const [ladoPedido, alinhamento = 'center'] = posicao.split('-') as [Lado, Alinhamento | undefined]
  const tela = { width: document.documentElement.clientWidth, height: window.innerHeight }

  const espaco: Record<Lado, number> = {
    top: ancora.top,
    bottom: tela.height - (ancora.top + ancora.height),
    left: ancora.left,
    right: tela.width - (ancora.left + ancora.width),
  }
  const vertical = ladoPedido === 'top' || ladoPedido === 'bottom'
  const necessario = (vertical ? flutuante.height : flutuante.width) + distancia + margem
  const lado = espaco[ladoPedido] < necessario && espaco[OPOSTO[ladoPedido]] > espaco[ladoPedido] ? OPOSTO[ladoPedido] : ladoPedido

  const aoLongo = (inicio: number, tamanhoAncora: number, tamanho: number) =>
    alinhamento === 'start' ? inicio : alinhamento === 'end' ? inicio + tamanhoAncora - tamanho : inicio + (tamanhoAncora - tamanho) / 2

  let top: number
  let left: number
  if (vertical) {
    top = lado === 'top' ? ancora.top - flutuante.height - distancia : ancora.top + ancora.height + distancia
    left = limitar(aoLongo(ancora.left, ancora.width, flutuante.width), margem, tela.width - flutuante.width - margem)
  } else {
    left = lado === 'left' ? ancora.left - flutuante.width - distancia : ancora.left + ancora.width + distancia
    top = limitar(aoLongo(ancora.top, ancora.height, flutuante.height), margem, tela.height - flutuante.height - margem)
  }

  /* Ponta da seta: centro da âncora, sem encostar nos cantos arredondados. */
  const seta = vertical
    ? limitar(ancora.left + ancora.width / 2 - left, 16, flutuante.width - 16)
    : limitar(ancora.top + ancora.height / 2 - top, 16, flutuante.height - 16)

  return { top: Math.round(top), left: Math.round(left), lado, seta: Math.round(seta) }
}
