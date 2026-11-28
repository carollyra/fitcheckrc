import { useCountUp } from '../hooks/useCountUp'
import type { TomStatus } from './MiniAnel'
import { Pill } from './ui/Pill'

/*
 * Medidor em semicírculo (240 × 120): faixas 0–50, 50–75 e 75–100.
 * Cada faixa recua 6° nas divisões internas e 4° nas pontas, com terminação
 * arredondada, como no Figma.
 */
const CENTRO = 120
const RAIO = 112
const FAIXAS = [
  { de: 0, ate: 50, cor: 'stroke-pink-200' },
  { de: 50, ate: 75, cor: 'stroke-peach-200' },
  { de: 75, ate: 100, cor: 'stroke-mint-200' },
] as const
const RECUO_INTERNO = 6
const RECUO_PONTA = 4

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
    <div className="flex flex-col items-center gap-24">
      <p className="sr-only">
        Nota {valor} de 100: {rotulo}
      </p>
      <div aria-hidden="true" className="relative h-120 w-240">
        <svg viewBox="0 0 240 120" fill="none" className="absolute inset-0 size-full overflow-visible">
          {FAIXAS.map((faixa) => (
            <path
              key={faixa.de}
              d={arco(
                anguloDe(faixa.de) - (faixa.de === 0 ? RECUO_PONTA : RECUO_INTERNO),
                anguloDe(faixa.ate) + (faixa.ate === 100 ? RECUO_PONTA : RECUO_INTERNO),
              )}
              strokeWidth="16"
              strokeLinecap="round"
              className={faixa.cor}
            />
          ))}
          <circle
            cx={marcador.x}
            cy={marcador.y}
            r="8.5"
            strokeWidth="4"
            className="fill-neutral-0 stroke-neutral-700"
          />
        </svg>
        <div className="absolute inset-x-0 top-40 flex flex-col items-center gap-2 pt-2">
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
