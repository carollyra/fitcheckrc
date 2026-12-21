import { animate, useReducedMotion, type AnimationPlaybackControls } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'iconsax-react'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'

export type CarrosselPerspectivaEstado = {
  index: number
  /** O item está encaixado no centro. */
  active: boolean
}

export type CarrosselPerspectivaProps<T> = {
  items: T[]
  renderItem: (item: T, estado: CarrosselPerspectivaEstado) => ReactNode
  /** Legenda abaixo de cada item. Só a do item central fica visível. */
  renderCaption?: (item: T, estado: CarrosselPerspectivaEstado) => ReactNode
  getKey?: (item: T, index: number) => string | number
  /** Nome de cada item para leitores de tela: "Nubank, Product Designer". */
  getItemLabel?: (item: T, index: number) => string
  /** Largura de cada item, em px. Em telas estreitas o item encolhe para os vizinhos aparecerem nas bordas. */
  itemWidth?: number
  /** Espaço entre os itens, em px. */
  gap?: number
  /** Giro máximo dos itens laterais, em graus. */
  rotation?: number
  /** Item central, no modo controlado. */
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  /** Mostra as setas e o indicador de posição. */
  controls?: boolean
  /** Nome do carrossel para leitores de tela. */
  'aria-label': string
  className?: string
}

/** Quanto o item lateral encolhe e apaga a cada passo de distância do centro. */
const ENCOLHE = 0.1
const APAGA = 0.1
const PERSPECTIVA = 1100
/** Distância em px a partir da qual o movimento do mouse vira arrasto. */
const LIMIAR_ARRASTO = 5
/** Quanto do impulso do arrasto vira deslocamento depois de soltar, em ms. */
const IMPULSO = 180
const MOLA_ENCAIXE = { type: 'spring', stiffness: 210, damping: 30, mass: 1, restDelta: 0.5 } as const

const limitar = (valor: number, minimo: number, maximo: number) => Math.min(maximo, Math.max(minimo, valor))
const doisDigitos = (numero: number) => String(numero).padStart(2, '0')

/**
 * Carrossel arrastável em que os itens giram em perspectiva conforme se afastam do centro. A rolagem é nativa
 * (toque, trackpad e encaixe por scroll-snap) e o giro é calculado a partir da posição de rolagem.
 */
export function CarrosselPerspectiva<T>({
  items,
  renderItem,
  renderCaption,
  getKey,
  getItemLabel,
  itemWidth = 320,
  gap = 32,
  rotation = 34,
  index,
  defaultIndex = 0,
  onIndexChange,
  controls = true,
  'aria-label': rotulo,
  className,
}: CarrosselPerspectivaProps<T>) {
  const reduzir = useReducedMotion()
  const total = items.length
  const ultimo = Math.max(0, total - 1)
  const [ativo, setAtivo] = useState(() => limitar(index ?? defaultIndex, 0, ultimo))

  const trilho = useRef<HTMLDivElement>(null)
  const vagas = useRef<(HTMLDivElement | null)[]>([])
  const folhas = useRef<(HTMLDivElement | null)[]>([])
  const legendas = useRef<(HTMLDivElement | null)[]>([])
  /** Centro de cada item dentro do trilho e a distância entre dois vizinhos, medidos fora da rolagem. */
  const medidas = useRef({ centros: [] as number[], passo: 1, largura: 0 })
  const ativoAtual = useRef(ativo)
  const animacao = useRef<AnimationPlaybackControls | null>(null)
  const arrasto = useRef<{ x: number; rolagem: number; ativo: boolean; amostras: { x: number; t: number }[] } | null>(null)
  const acabouDeArrastar = useRef(false)
  const tocando = useRef(false)
  const descanso = useRef(0)
  const aoMudar = useRef(onIndexChange)

  useEffect(() => {
    aoMudar.current = onIndexChange
  }, [onIndexChange])

  /** Avisa o navegador só enquanto há movimento, para as camadas não ficarem promovidas à toa. */
  const marcarMovimento = useCallback((emMovimento: boolean) => {
    for (const folha of folhas.current) if (folha) folha.style.willChange = emMovimento ? 'transform, opacity' : ''
  }, [])

  const pintar = useCallback(() => {
    const no = trilho.current
    if (!no) return
    const { centros, passo, largura } = medidas.current
    // Quanto o item lateral perde de largura aparente, de cada lado, por estar girado e menor.
    const sobra = (largura * (1 - (1 - ENCOLHE) * Math.cos((rotation * Math.PI) / 180))) / 2
    const centro = no.scrollLeft + no.clientWidth / 2
    let maisPerto = 0
    let menor = Infinity

    centros.forEach((posicao, i) => {
      let distancia = (posicao - centro) / passo
      if (Math.abs(distancia) < 0.004) distancia = 0
      const modulo = Math.abs(distancia)
      if (modulo < menor) {
        menor = modulo
        maisPerto = i
      }

      const folha = folhas.current[i]
      if (folha) {
        if (reduzir || distancia === 0) {
          folha.style.transform = 'none'
        } else {
          const giro = -limitar(distancia, -1, 1) * rotation
          const escala = 1 - Math.min(modulo, 1) * ENCOLHE
          // Puxa o item para o centro o tanto que ele e os vizinhos de dentro encolheram, para o vão não abrir.
          const puxa = -Math.sign(distancia) * sobra * (modulo < 1 ? modulo : 2 * modulo - 1)
          folha.style.transform = `translateX(${puxa.toFixed(1)}px) perspective(${PERSPECTIVA}px) rotateY(${giro.toFixed(2)}deg) scale(${escala.toFixed(4)})`
        }
        folha.style.opacity = (1 - Math.min(modulo, 2) * APAGA).toFixed(3)
      }

      const legenda = legendas.current[i]
      if (legenda) legenda.style.opacity = limitar(1 - modulo * 1.8, 0, 1).toFixed(3)
    })

    if (maisPerto !== ativoAtual.current) {
      ativoAtual.current = maisPerto
      setAtivo(maisPerto)
      aoMudar.current?.(maisPerto)
    }
  }, [reduzir, rotation])

  const medir = useCallback(() => {
    const centros = vagas.current.slice(0, total).map((vaga) => (vaga ? vaga.offsetLeft + vaga.offsetWidth / 2 : 0))
    medidas.current = { centros, passo: centros.length > 1 ? centros[1] - centros[0] : 1, largura: vagas.current[0]?.offsetWidth ?? 0 }
  }, [total])

  const alvoDe = useCallback((i: number) => {
    const no = trilho.current
    if (!no) return 0
    return limitar(medidas.current.centros[i] - no.clientWidth / 2, 0, no.scrollWidth - no.clientWidth)
  }, [])

  const pararAnimacao = useCallback(() => {
    animacao.current?.stop()
    animacao.current = null
  }, [])

  const irPara = useCallback(
    (destino: number, instantaneo = false) => {
      const no = trilho.current
      if (!no || total === 0) return
      const alvo = alvoDe(limitar(destino, 0, ultimo))
      pararAnimacao()

      if (instantaneo || reduzir) {
        no.style.scrollSnapType = ''
        no.scrollLeft = alvo
        pintar()
        return
      }

      // O encaixe nativo brigaria com a mola quadro a quadro; ele volta quando a mola chega.
      no.style.scrollSnapType = 'none'
      marcarMovimento(true)
      animacao.current = animate(no.scrollLeft, alvo, {
        ...MOLA_ENCAIXE,
        onUpdate: (valor) => {
          no.scrollLeft = valor
        },
        onComplete: () => {
          no.scrollLeft = alvo
          no.style.scrollSnapType = ''
          animacao.current = null
        },
      })
    },
    [alvoDe, marcarMovimento, pararAnimacao, pintar, reduzir, total, ultimo],
  )

  // Posição inicial e reencaixe quando a largura muda.
  useLayoutEffect(() => {
    const no = trilho.current
    if (!no) return
    medir()
    no.scrollLeft = alvoDe(ativoAtual.current)
    pintar()

    const observador = new ResizeObserver(() => {
      if (arrasto.current?.ativo || animacao.current) return
      medir()
      no.scrollLeft = alvoDe(ativoAtual.current)
      pintar()
    })
    observador.observe(no)
    return () => {
      observador.disconnect()
      pararAnimacao()
      window.clearTimeout(descanso.current)
    }
  }, [alvoDe, medir, pararAnimacao, pintar])

  // Modo controlado: acompanha o índice que vem de fora.
  useEffect(() => {
    if (index !== undefined && index !== ativoAtual.current) irPara(index)
  }, [index, irPara])

  const aoRolar = () => {
    pintar()
    if (!arrasto.current?.ativo && !animacao.current) marcarMovimento(true)
    window.clearTimeout(descanso.current)
    descanso.current = window.setTimeout(() => {
      const no = trilho.current
      if (!no || arrasto.current?.ativo || animacao.current || tocando.current) return
      marcarMovimento(false)
      // Se a rolagem parou fora do encaixe (o navegador nem sempre encaixa), leva ao item mais próximo.
      if (Math.abs(no.scrollLeft - alvoDe(ativoAtual.current)) > 1) irPara(ativoAtual.current)
    }, 160)
  }

  const aoApertar = (evento: PointerEvent<HTMLDivElement>) => {
    // Qualquer toque novo interrompe a mola; o encaixe nativo assume.
    if (animacao.current) {
      pararAnimacao()
      evento.currentTarget.style.scrollSnapType = ''
    }
    if (evento.pointerType !== 'mouse' || evento.button !== 0) return
    acabouDeArrastar.current = false
    arrasto.current = { x: evento.clientX, rolagem: evento.currentTarget.scrollLeft, ativo: false, amostras: [] }
  }

  const aoMover = (evento: PointerEvent<HTMLDivElement>) => {
    const gesto = arrasto.current
    if (!gesto) return
    const no = evento.currentTarget
    const deslocamento = evento.clientX - gesto.x

    if (!gesto.ativo) {
      if (Math.abs(deslocamento) < LIMIAR_ARRASTO) return
      gesto.ativo = true
      no.setPointerCapture(evento.pointerId)
      no.style.scrollSnapType = 'none'
      no.style.cursor = 'grabbing'
      marcarMovimento(true)
    }

    no.scrollLeft = gesto.rolagem - deslocamento
    gesto.amostras.push({ x: evento.clientX, t: evento.timeStamp })
    if (gesto.amostras.length > 5) gesto.amostras.shift()
  }

  const aoSoltar = (evento: PointerEvent<HTMLDivElement>) => {
    const gesto = arrasto.current
    arrasto.current = null
    if (!gesto?.ativo) return
    const no = evento.currentTarget
    no.style.cursor = ''
    if (no.hasPointerCapture(evento.pointerId)) no.releasePointerCapture(evento.pointerId)
    acabouDeArrastar.current = true

    // Velocidade das últimas amostras, em px/ms, projetada para escolher onde encaixar.
    const [primeira] = gesto.amostras
    const ultima = gesto.amostras[gesto.amostras.length - 1]
    const tempo = primeira && ultima ? ultima.t - primeira.t : 0
    const parado = !ultima || evento.timeStamp - ultima.t > 80
    const velocidade = tempo > 0 && !parado ? (ultima.x - primeira.x) / tempo : 0
    const centro = no.scrollLeft - velocidade * IMPULSO + no.clientWidth / 2

    const { centros } = medidas.current
    let destino = 0
    centros.forEach((posicao, i) => {
      if (Math.abs(posicao - centro) < Math.abs(centros[destino] - centro)) destino = i
    })
    irPara(destino)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLDivElement>) => {
    const destinos: Record<string, number> = {
      ArrowLeft: ativoAtual.current - 1,
      ArrowRight: ativoAtual.current + 1,
      Home: 0,
      End: ultimo,
    }
    const destino = destinos[evento.key]
    if (destino === undefined) return
    evento.preventDefault()
    irPara(destino)
  }

  const aoClicarNaVaga = (i: number) => {
    if (acabouDeArrastar.current) {
      acabouDeArrastar.current = false
      return
    }
    if (i !== ativoAtual.current) irPara(i)
  }

  // O item encolhe em telas estreitas; os espaçadores das pontas deixam o primeiro e o último chegarem ao centro.
  const variaveis = { '--carrossel-item': `min(${itemWidth}px, 72%)`, '--carrossel-vao': `min(${gap}px, 4%)`, gap: 'var(--carrossel-vao)' } as CSSProperties
  const espacador: CSSProperties = { flex: '0 0 calc(50% - var(--carrossel-item) / 2 - var(--carrossel-vao))' }
  const nomeDe = (i: number) => getItemLabel?.(items[i], i)

  return (
    <div role="group" aria-roledescription="carrossel" aria-label={rotulo} className={cn('flex w-full min-w-0 flex-col items-center gap-24', className)}>
      <div
        ref={trilho}
        role="group"
        tabIndex={0}
        aria-label={`${rotulo}. Use as setas do teclado para trocar de item.`}
        onScroll={aoRolar}
        onPointerDown={aoApertar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
        onKeyDown={aoTeclar}
        onTouchStart={() => {
          tocando.current = true
        }}
        onTouchEnd={() => {
          tocando.current = false
        }}
        onTouchCancel={() => {
          tocando.current = false
        }}
        className={cn(
          'ds-foco relative flex w-full cursor-grab snap-x snap-mandatory items-start overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-ds-md py-32 select-none',
          '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        )}
        style={variaveis}
      >
        <div aria-hidden="true" style={espacador} />
        {items.map((item, i) => {
          const estado = { index: i, active: i === ativo }
          const nome = nomeDe(i)
          return (
            <div
              key={getKey ? getKey(item, i) : i}
              ref={(no) => {
                vagas.current[i] = no
              }}
              role="group"
              aria-roledescription="item"
              aria-label={nome ? `${i + 1} de ${total}: ${nome}` : `${i + 1} de ${total}`}
              aria-current={estado.active ? 'true' : undefined}
              data-carrossel-item={i}
              data-ativo={estado.active ? '' : undefined}
              onClick={() => aoClicarNaVaga(i)}
              className="flex shrink-0 snap-center flex-col items-center gap-24"
              style={{ width: 'var(--carrossel-item)' }}
            >
              <div
                ref={(no) => {
                  folhas.current[i] = no
                }}
                data-carrossel-folha
                className="flex w-full justify-center"
              >
                {renderItem(item, estado)}
              </div>
              {renderCaption && (
                <div
                  ref={(no) => {
                    legendas.current[i] = no
                  }}
                  data-carrossel-legenda
                  aria-hidden={estado.active ? undefined : true}
                  className="flex w-full justify-center"
                >
                  {renderCaption(item, estado)}
                </div>
              )}
            </div>
          )
        })}
        <div aria-hidden="true" style={espacador} />
      </div>

      {controls && total > 1 && (
        <div className="flex items-center gap-16">
          <Button
            variant="tertiary"
            iconOnly={ArrowLeft}
            aria-label="Item anterior"
            disabled={ativo === 0}
            onClick={() => irPara(ativoAtual.current - 1)}
          />
          <p aria-hidden="true" data-carrossel-posicao className="min-w-64 text-center font-ds-mono text-ds-footnote text-ds-fg-muted tabular-nums">
            <span className="text-ds-fg">{doisDigitos(ativo + 1)}</span> / {doisDigitos(total)}
          </p>
          <Button
            variant="tertiary"
            iconOnly={ArrowRight}
            aria-label="Próximo item"
            disabled={ativo === ultimo}
            onClick={() => irPara(ativoAtual.current + 1)}
          />
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {nomeDe(ativo) ? `${ativo + 1} de ${total}: ${nomeDe(ativo)}` : `Item ${ativo + 1} de ${total}`}
      </p>
    </div>
  )
}
