import { AnimatePresence, motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { useEffect, useLayoutEffect, useRef, type Ref } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { duracao, molaSuave, transicao } from '../tokens/motion'
import type { ControlSize } from './Field'
import { CAMADA, posicionar, type Posicao } from './sobreposicao'

const MARGEM = 8
const ALTURA_MINIMA = 120

/** Texto em minúsculas e sem acento, para comparar o que a pessoa digita com os rótulos. */
export const semAcento = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/** Liga o mesmo nó a uma ref interna e à ref de quem usa o componente. */
export function ligarRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (no: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(no)
      else if (ref) ref.current = no
    }
  }
}

export type FlutuanteProps = Omit<HTMLMotionProps<'div'>, 'ref'> & {
  open: boolean
  /** Elemento ao qual o painel fica preso. */
  anchor: HTMLElement | null
  /** Lado e alinhamento. Vira para o lado oposto quando falta espaço. */
  placement?: Posicao
  /** Deixa o painel com a largura da âncora. */
  matchWidth?: boolean
  /** Altura máxima do painel em px. Encolhe sozinha quando a janela é menor. */
  maxHeight?: number
  /** Distância até a âncora em px. */
  offset?: number
  /** Chamado no clique fora do painel e da âncora. Painéis abertos de dentro deste contam como dentro. */
  onClickOutside?: () => void
  ref?: Ref<HTMLDivElement>
}

/**
 * Painel flutuante das listas, menus e calendários: portal no body, posição presa à âncora,
 * altura limitada ao espaço livre e clique fora. O posicionamento é aplicado direto no DOM,
 * então rolar a página ou filtrar a lista não redesenha o componente que o usa.
 */
export function Flutuante({
  open,
  anchor,
  placement = 'bottom-start',
  matchWidth = false,
  maxHeight,
  offset = 6,
  onClickOutside,
  className,
  children,
  ref,
  ...resto
}: FlutuanteProps) {
  const reduzir = useReducedMotion()
  const raiz = useRef<HTMLDivElement>(null)
  const painel = useRef<HTMLDivElement | null>(null)
  const cliqueDentro = useRef(false)
  const aoClicarFora = useRef(onClickOutside)

  useEffect(() => {
    aoClicarFora.current = onClickOutside
  })

  useLayoutEffect(() => {
    if (!open || !anchor) return
    const medir = (evento?: Event) => {
      const base = raiz.current
      const caixa = painel.current
      if (!base || !caixa) return
      // Rolar a própria lista não muda o lugar do painel.
      if (evento?.type === 'scroll' && evento.target instanceof Node && caixa.contains(evento.target)) return

      const ancora = anchor.getBoundingClientRect()
      const rolavel = caixa.querySelector<HTMLElement>('[data-rolagem]') ?? caixa
      const rolado = rolavel.scrollTop
      if (matchWidth) base.style.width = `${ancora.width}px`
      caixa.style.maxHeight = maxHeight ? `${maxHeight}px` : ''

      let altura = caixa.offsetHeight
      const tamanho = { width: caixa.offsetWidth, height: altura }
      let lugar = posicionar(ancora, tamanho, placement, { distancia: offset, margem: MARGEM })
      // Sem espaço em nenhum dos lados (telas estreitas), o painel vai para baixo da âncora em vez de sair da tela.
      const largura = document.documentElement.clientWidth
      if ((lugar.lado === 'left' || lugar.lado === 'right') && (lugar.left < MARGEM || lugar.left + tamanho.width > largura - MARGEM)) {
        lugar = posicionar(ancora, tamanho, placement.endsWith('-end') ? 'bottom-end' : 'bottom-start', { distancia: offset, margem: MARGEM })
      }
      if (lugar.lado === 'top' || lugar.lado === 'bottom') {
        const livre = (lugar.lado === 'bottom' ? window.innerHeight - ancora.bottom : ancora.top) - offset - MARGEM
        if (altura > livre) {
          altura = Math.max(ALTURA_MINIMA, livre)
          caixa.style.maxHeight = `${altura}px`
        }
        base.style.top = `${Math.round(lugar.lado === 'bottom' ? ancora.bottom + offset : ancora.top - offset - altura)}px`
      } else {
        base.style.top = `${lugar.top}px`
      }
      base.style.left = `${lugar.left}px`
      rolavel.scrollTop = rolado

      // Aberto de dentro de um modal ou de outro painel, fica na camada dele.
      const pai = anchor.closest<HTMLElement>('[data-ds-flutuante]')
      base.style.zIndex = pai ? pai.style.zIndex : anchor.closest('[aria-modal="true"]') ? 'var(--ds-z-modal)' : 'var(--ds-z-dropdown)'
      base.dataset.lado = lugar.lado
      base.style.visibility = 'visible'
    }
    medir()
    const observador = new ResizeObserver(() => medir())
    if (painel.current) observador.observe(painel.current)
    observador.observe(anchor)
    window.addEventListener('resize', medir)
    window.addEventListener('scroll', medir, { capture: true, passive: true })
    return () => {
      observador.disconnect()
      window.removeEventListener('resize', medir)
      window.removeEventListener('scroll', medir, { capture: true })
    }
  }, [open, anchor, placement, matchWidth, maxHeight, offset])

  useEffect(() => {
    if (!open) return
    const aoApontar = (evento: PointerEvent) => {
      const foiDentro = cliqueDentro.current
      cliqueDentro.current = false
      if (foiDentro || (evento.target instanceof Node && anchor?.contains(evento.target))) return
      aoClicarFora.current?.()
    }
    document.addEventListener('pointerdown', aoApontar)
    return () => document.removeEventListener('pointerdown', aoApontar)
  }, [open, anchor])

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          ref={raiz}
          data-ds-flutuante=""
          {...{ [CAMADA]: '' }}
          // O evento do React atravessa portais: um painel aberto de dentro deste também marca o clique como interno.
          onPointerDownCapture={() => (cliqueDentro.current = true)}
          style={{ visibility: 'hidden' }}
          className="ds fixed top-0 left-0 w-max max-w-[calc(100vw-16px)] bg-transparent"
        >
          <motion.div
            ref={ligarRefs(painel, ref)}
            initial={reduzir ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, transition: transicao(duracao.instante) }}
            transition={reduzir ? transicao(duracao.instante) : molaSuave}
            className={cn('w-full rounded-ds-md border border-ds-hairline bg-ds-elevated text-ds-strong shadow-ds-3 outline-none', className)}
            {...resto}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

/** Marca de opção escolhida, desenhada no traço ao aparecer. */
export function Visto({ className }: { className?: string }) {
  const reduzir = useReducedMotion()
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className={cn('shrink-0 text-ds-link', className)}>
      <motion.path
        d="M3.5 8.5l3 3 6-7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduzir ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={transicao(duracao.media)}
      />
    </svg>
  )
}

/** Rótulo de grupo dentro de uma lista ou menu. */
export const rotuloDeGrupo = 'px-10 pt-8 pb-4 text-ds-pequeno font-medium text-ds-subtle select-none'

/**
 * Medidas dos campos com lista em cada tamanho: a caixa sem a altura (`caixa`), a altura fixa de uma linha
 * (`altura`), a altura mínima de quando os chips quebram linha (`folga`) e a linha de cada opção.
 */
export const medidasDaLista: Record<ControlSize, { caixa: string; altura: string; folga: string; opcao: string; icone: 14 | 16 | 20 }> = {
  xs: { caixa: 'gap-6 rounded-ds-xs px-8 text-ds-pequeno', altura: 'h-28', folga: 'min-h-28 py-px', opcao: 'min-h-28 gap-6 px-8 py-4 text-ds-pequeno', icone: 14 },
  sm: { caixa: 'gap-6 rounded-ds-sm px-10 text-ds-legenda', altura: 'h-32', folga: 'min-h-32 py-[3px]', opcao: 'min-h-32 gap-8 px-8 py-6 text-ds-legenda', icone: 14 },
  base: { caixa: 'gap-8 rounded-ds-sm px-12 text-ds-legenda', altura: 'h-40', folga: 'min-h-40 py-[7px]', opcao: 'min-h-36 gap-8 px-10 py-8 text-ds-legenda', icone: 16 },
  lg: { caixa: 'gap-10 rounded-ds-md px-16 text-ds-corpo', altura: 'h-48', folga: 'min-h-48 py-[9px]', opcao: 'min-h-44 gap-10 px-12 py-10 text-ds-corpo', icone: 20 },
}

/** Aparência do botão que faz as vezes de campo (Select, Combobox com busca interna, DatePickerField). */
export const botaoDeCampo = (estado: { disabled: boolean; invalido: boolean; aberto: boolean }) =>
  cn(
    'flex w-full cursor-pointer items-center border text-left outline-4 outline-transparent transition-colors duration-200 ease-ds',
    estado.disabled
      ? 'cursor-not-allowed border-ds-hairline bg-ds-recessed text-ds-placeholder'
      : estado.invalido
        ? 'border-ds-erro bg-ds-base text-ds-strong focus-visible:outline-ds-erro/20'
        : 'border-ds-line bg-ds-base text-ds-strong hover:border-ds-subtle focus-visible:border-ds-focus focus-visible:outline-ds-focus/20',
    estado.aberto && !estado.disabled && (estado.invalido ? 'outline-ds-erro/20' : 'border-ds-focus! outline-ds-focus/20'),
  )
