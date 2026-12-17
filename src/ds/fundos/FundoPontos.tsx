import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, type CSSProperties } from 'react'
import { cn } from '../../lib/cn'
import { camadaDeFundo, mascara, useSemHover, type FundoComumProps, type FundoIntensity } from './comum'

const tintas: Record<FundoIntensity, string> = {
  sutil: 'var(--ds-border-strong)',
  media: 'var(--ds-fg-disabled)',
}

const MOLA_DO_FOCO = { stiffness: 180, damping: 24, mass: 0.6 }

/** Malha de pontos como imagem repetida: um ponto no meio de cada célula. */
const malha = (cor: string, raio: number, celula: number): CSSProperties => ({
  backgroundImage: `radial-gradient(circle at center, ${cor} ${raio}px, transparent ${raio + 0.5}px)`,
  backgroundSize: `${celula}px ${celula}px`,
})

export type FundoPontosProps = FundoComumProps & {
  /** Distância entre os pontos, em px. */
  size?: number
  /** Raio de cada ponto, em px. */
  dot?: number
  /** Acende, com o espectro, os pontos perto do cursor. Desligado no toque e com movimento reduzido. */
  spotlight?: boolean
  /** Raio do foco, em px. */
  spotlightRadius?: number
  /** Fixa o foco num ponto da área, de 0 a 1 em cada eixo. Para documentação e capturas. */
  spotlightAt?: { x: number; y: number }
}

/** Malha de pontos para ficar atrás do conteúdo. O contêiner precisa de `relative`; é ele que escuta o cursor. */
export function FundoPontos({
  size = 20,
  dot = 1,
  spotlight = false,
  spotlightRadius = 120,
  spotlightAt,
  intensity = 'sutil',
  fade = 'none',
  className,
}: FundoPontosProps) {
  const reduzir = useReducedMotion()
  const semHover = useSemHover()
  const raiz = useRef<HTMLDivElement>(null)
  const fixo = spotlightAt !== undefined
  const fixoX = spotlightAt?.x ?? 0
  const fixoY = spotlightAt?.y ?? 0
  const segue = spotlight && !fixo && !reduzir && !semHover

  const ponteiroX = useMotionValue(0)
  const ponteiroY = useMotionValue(0)
  const focoX = useSpring(ponteiroX, MOLA_DO_FOCO)
  const focoY = useSpring(ponteiroY, MOLA_DO_FOCO)
  const presenca = useSpring(0, { stiffness: 200, damping: 30 })

  // A janela do foco anda com o cursor e a malha colorida anda ao contrário, para os pontos não saírem do lugar.
  const janelaX = useTransform(focoX, (x) => x - spotlightRadius)
  const janelaY = useTransform(focoY, (y) => y - spotlightRadius)
  const malhaX = useTransform(focoX, (x) => spotlightRadius - x)
  const malhaY = useTransform(focoY, (y) => spotlightRadius - y)

  useEffect(() => {
    const no = raiz.current
    if (!no || !fixo) return
    const colocar = () => {
      ponteiroX.jump(no.clientWidth * fixoX)
      ponteiroY.jump(no.clientHeight * fixoY)
      focoX.jump(no.clientWidth * fixoX)
      focoY.jump(no.clientHeight * fixoY)
      presenca.jump(1)
    }
    const observador = new ResizeObserver(colocar)
    observador.observe(no)
    return () => observador.disconnect()
  }, [fixo, fixoX, fixoY, ponteiroX, ponteiroY, focoX, focoY, presenca])

  useEffect(() => {
    const alvo = raiz.current?.parentElement
    if (!alvo || !segue) return
    let dentro = false
    const mover = (evento: PointerEvent) => {
      if (evento.pointerType === 'touch') return
      const caixa = alvo.getBoundingClientRect()
      const x = evento.clientX - caixa.left
      const y = evento.clientY - caixa.top
      if (dentro) {
        ponteiroX.set(x)
        ponteiroY.set(y)
      } else {
        // Na entrada o foco nasce já embaixo do cursor, em vez de vir correndo do canto.
        dentro = true
        ponteiroX.jump(x)
        ponteiroY.jump(y)
        focoX.jump(x)
        focoY.jump(y)
      }
      presenca.set(1)
    }
    const sair = () => {
      dentro = false
      presenca.set(0)
    }
    alvo.addEventListener('pointermove', mover)
    alvo.addEventListener('pointerleave', sair)
    return () => {
      alvo.removeEventListener('pointermove', mover)
      alvo.removeEventListener('pointerleave', sair)
      presenca.set(0)
    }
  }, [segue, ponteiroX, ponteiroY, focoX, focoY, presenca])

  const diametro = spotlightRadius * 2
  const recorte = 'radial-gradient(circle closest-side, #000 0%, transparent 100%)'
  const pontos = malha('#000', dot + 0.5, size).backgroundImage as string

  return (
    <div ref={raiz} aria-hidden="true" className={cn(camadaDeFundo, className)} style={{ ...mascara(fade), containerType: 'size' }}>
      <div className="absolute inset-0" style={malha(tintas[intensity], dot, size)} />
      {(segue || (spotlight && fixo)) && (
        <motion.div
          data-fundo-foco
          className="absolute top-0 left-0 overflow-hidden"
          style={{ width: diametro, height: diametro, x: janelaX, y: janelaY, opacity: presenca, maskImage: recorte, WebkitMaskImage: recorte }}
        >
          <motion.div
            className="absolute top-0 left-0 bg-ds-espectro-diagonal"
            style={{
              width: '100cqw',
              height: '100cqh',
              x: malhaX,
              y: malhaY,
              maskImage: pontos,
              WebkitMaskImage: pontos,
              maskSize: `${size}px ${size}px`,
              WebkitMaskSize: `${size}px ${size}px`,
            }}
          />
        </motion.div>
      )}
    </div>
  )
}
