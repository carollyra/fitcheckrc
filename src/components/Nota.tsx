import { useCountUp } from '../hooks/useCountUp'
import { cn } from '../lib/cn'
import type { TomStatus } from './MiniAnel'
import { Pill } from './ui/Pill'

/*
 * Medidor em semicírculo (240 × 120): trilho cinza e o arco até a nota na cor
 * da faixa (alta verde, média amarela, baixa vermelha). As pontas recuam 4° e
 * têm terminação arredondada.
 */
const CENTRO = 120
const RAIO = 112
const RECUO_PONTA = 4
const INICIO = 180 - RECUO_PONTA
const FIM = RECUO_PONTA

const corDoArco: Record<TomStatus, string> = {
  success: 'stroke-green-500',
  warning: 'stroke-yellow-500',
  danger: 'stroke-red-500',
}

const anguloDe = (valor: number) => 180 - valor * 1.8

function ponto(angulo: number) {
  const rad = (angulo * Math.PI) / 180
  return { x: CENTRO + RAIO * Math.cos(rad), y: CENTRO - RAIO * Math.sin(rad) }
}

function arco(anguloInicio: number, anguloFim: number) {
  const a = ponto(anguloInicio)
  const b = ponto(anguloFim)
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${RAIO} ${RAIO} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`
}

type NotaProps = {
  valor: number
  rotulo: string
  tom: TomStatus
}

export function Nota({ valor, rotulo, tom }: NotaProps) {
  const animado = useCountUp(valor)
  const marcador = ponto(anguloDe(animado))

  return (
    <div className="flex flex-col items-center gap-20">
      <p className="sr-only">
        Nota {valor} de 100: {rotulo}
      </p>
      <div aria-hidden="true" className="relative h-120 w-240">
        <svg viewBox="0 0 240 120" fill="none" className="absolute inset-0 size-full overflow-visible">
          <path d={arco(INICIO, FIM)} strokeWidth="16" strokeLinecap="round" className="stroke-neutral-100" />
          {animado > 0 && (
            <path
              d={arco(INICIO, Math.min(INICIO, Math.max(FIM, anguloDe(animado))))}
              strokeWidth="16"
              strokeLinecap="round"
              className={cn('transition-colors duration-300 ease-apple', corDoArco[tom])}
            />
          )}
          <circle
            cx={marcador.x}
            cy={marcador.y}
            r="8.5"
            strokeWidth="4"
            className="fill-neutral-0 stroke-neutral-900"
          />
        </svg>
        <div className="absolute inset-x-0 top-40 flex flex-col items-center">
          <span className="text-score text-neutral-900 tabular-nums">{Math.round(animado)}</span>
          <span className="text-body-md font-normal text-neutral-500">de 100</span>
        </div>
      </div>
      <Pill variant={tom} size="lg" className="animate-fade-up">
        {rotulo}
      </Pill>
    </div>
  )
}
