import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode, type RefObject } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'

export type TableOfContentsItem = {
  /** `id` do título na página. O link aponta para `#id`. */
  id: string
  label: string
  /** Nível na hierarquia: 1 é seção, 2 é subseção, 3 é detalhe. */
  level?: 1 | 2 | 3
}

export type TableOfContentsProps = {
  items: TableOfContentsItem[]
  /** Título acima da lista. Também nomeia a navegação. */
  title?: ReactNode
  /** Item ativo, no modo controlado. */
  activeId?: string
  defaultActiveId?: string
  onActiveChange?: (id: string) => void
  /** Acompanha a rolagem e ativa o item da seção que está no topo. */
  observe?: boolean
  /** Elemento que rola. Sem ele, a rolagem observada é a da janela. */
  scrollContainer?: RefObject<HTMLElement | null>
  /** Distância do topo, em px, a partir da qual uma seção conta como a atual. Desconta um cabeçalho fixo. */
  offset?: number
  /** Escreve a âncora na barra de endereço ao clicar. */
  updateHash?: boolean
  /** Nome da navegação para leitores de tela, quando não há `title`. */
  label?: string
  className?: string
}

const recuos: Record<1 | 2 | 3, string> = { 1: 'pl-12', 2: 'pl-24', 3: 'pl-36' }

/**
 * Índice de uma página: lista de âncoras com o item atual marcado por `aria-current="location"`.
 * Com `observe`, o item ativo acompanha a rolagem.
 */
export function TableOfContents({
  items,
  title,
  activeId,
  defaultActiveId,
  onActiveChange,
  observe = false,
  scrollContainer,
  offset = 16,
  updateHash = false,
  label = 'Nesta página',
  className,
}: TableOfContentsProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const [interno, setInterno] = useState(defaultActiveId)
  const ativo = activeId ?? interno

  const ultimo = useRef(ativo)
  const aoMudar = useRef(onActiveChange)
  /* Depois de um clique, a rolagem suave passa por outras seções: o observador espera ela terminar. */
  const pausa = useRef(0)
  useEffect(() => {
    ultimo.current = ativo
    aoMudar.current = onActiveChange
  })
  useEffect(() => () => window.clearTimeout(pausa.current), [])

  const ativar = (novo: string) => {
    if (activeId === undefined) setInterno(novo)
    if (novo !== ultimo.current) {
      ultimo.current = novo
      onActiveChange?.(novo)
    }
  }

  /* A lista de ids vira texto para o efeito não recomeçar a cada render com um array novo. */
  const chave = items.map((item) => item.id).join('\n')

  useEffect(() => {
    if (!observe) return
    const ids = chave.split('\n')
    const caixa = scrollContainer?.current ?? null
    const alvo: HTMLElement | Window = caixa ?? window
    let quadro = 0

    const medir = () => {
      quadro = 0
      if (pausa.current) return
      const topo = caixa ? caixa.getBoundingClientRect().top : 0
      const raiz = caixa ?? document.documentElement
      const visivel = caixa ? caixa.clientHeight : window.innerHeight
      const rolado = caixa ? caixa.scrollTop : window.scrollY
      const fim = raiz.scrollHeight > visivel + 2 && rolado + visivel >= raiz.scrollHeight - 2
      let atual: string | undefined
      for (const item of ids) {
        const titulo = document.getElementById(item)
        if (!titulo) continue
        /* A última seção que já passou da linha do topo é a atual. */
        if (titulo.getBoundingClientRect().top - topo <= offset + 1) atual = item
        /* No fim da rolagem, as últimas seções nunca chegam ao topo: vale a última da lista. */
        if (fim) atual = item
      }
      atual ??= ids.find((item) => document.getElementById(item))
      if (atual === undefined) return
      if (atual === ultimo.current) return
      ultimo.current = atual
      setInterno(atual)
      aoMudar.current?.(atual)
    }
    const agendar = () => {
      if (!quadro) quadro = window.requestAnimationFrame(medir)
    }
    medir()
    alvo.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    return () => {
      alvo.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
      window.cancelAnimationFrame(quadro)
    }
  }, [observe, chave, scrollContainer, offset])

  const aoClicar = (evento: MouseEvent<HTMLAnchorElement>, item: TableOfContentsItem) => {
    if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return
    evento.preventDefault()
    ativar(item.id)
    const titulo = document.getElementById(item.id)
    if (!titulo) return
    const comportamento: ScrollBehavior = reduzir ? 'auto' : 'smooth'
    window.clearTimeout(pausa.current)
    pausa.current = window.setTimeout(() => (pausa.current = 0), reduzir ? 50 : 700)
    const caixa = scrollContainer?.current
    if (caixa) {
      const distancia = titulo.getBoundingClientRect().top - caixa.getBoundingClientRect().top
      caixa.scrollTo({ top: caixa.scrollTop + distancia - offset, behavior: comportamento })
    } else {
      window.scrollTo({ top: window.scrollY + titulo.getBoundingClientRect().top - offset, behavior: comportamento })
    }
    if (updateHash) window.history.replaceState(null, '', `#${item.id}`)
    /* O foco acompanha o salto, para o leitor de tela continuar a leitura a partir da seção. */
    if (!titulo.hasAttribute('tabindex')) titulo.setAttribute('tabindex', '-1')
    titulo.focus({ preventScroll: true })
  }

  return (
    <nav
      aria-label={title ? undefined : label}
      aria-labelledby={title ? `${id}-titulo` : undefined}
      className={cn('flex min-w-0 flex-col gap-8 font-ds-sans', className)}
    >
      {title && (
        <p id={`${id}-titulo`} className="ds-rotulo pl-12">
          {title}
        </p>
      )}
      <ul role="list" className="flex flex-col border-l border-ds-hairline">
        {items.map((item) => {
          const atual = item.id === ativo
          return (
            <li key={item.id} className="relative -ml-px">
              {atual && (
                <motion.span
                  aria-hidden="true"
                  layoutId={`${id}-marca`}
                  transition={reduzir ? { duration: 0 } : molaSuave}
                  className="absolute inset-y-4 left-0 w-px bg-ds-strong"
                />
              )}
              <a
                href={`#${item.id}`}
                aria-current={atual ? 'location' : undefined}
                onClick={(evento) => aoClicar(evento, item)}
                className={cn(
                  'ds-foco block rounded-ds-xs py-6 pr-8 text-ds-legenda transition-colors duration-200 ease-ds',
                  recuos[item.level ?? 1],
                  atual ? 'font-medium text-ds-strong' : 'text-ds-subtle hover:text-ds-strong',
                )}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
