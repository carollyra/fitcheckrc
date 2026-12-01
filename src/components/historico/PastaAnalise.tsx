import { Add } from 'iconsax-react'
import { useId } from 'react'
import { cn } from '../../lib/cn'
import type { TomStatus } from '../MiniAnel'
import { Icon } from '../ui/Icon'

type Cores = { fundo: string; frente: string; destaque: string; linha: string; nota: string }

const cores: Record<TomStatus | 'nova' | 'ilustracao', Cores> = {
  success: { fundo: 'fill-green-200', frente: 'fill-green-100', destaque: 'fill-green-200', linha: 'fill-green-400', nota: 'text-green-500' },
  warning: { fundo: 'fill-yellow-200', frente: 'fill-yellow-100', destaque: 'fill-yellow-200', linha: 'fill-yellow-400', nota: 'text-yellow-500' },
  danger: { fundo: 'fill-red-200', frente: 'fill-red-100', destaque: 'fill-red-100', linha: 'fill-red-400', nota: 'text-red-500' },
  nova: { fundo: 'fill-neutral-100', frente: 'fill-neutral-0', destaque: '', linha: '', nota: '' },
  ilustracao: { fundo: 'fill-primary-200', frente: 'fill-primary-100', destaque: 'fill-primary-100', linha: 'fill-primary-400', nota: '' },
}

/** Contorno do fundo da pasta: aba à esquerda e corpo com cantos de 15. */
const FUNDO =
  'M75.09 0C80.066 0 84.102 4.034 84.102 9.011V12.015H192.982C201.276 12.015 208 18.738 208 27.032V147.177C208 155.471 201.276 162.195 192.982 162.195H15.018C6.724 162.195 0 155.471 0 147.177V9.011C0 4.034 4.034 0 9.011 0H75.09Z'

type PastaAnaliseProps = {
  /** Sem nota, a pasta aparece vazia com o botão de nova análise. */
  nota?: number
  tom?: TomStatus
  /** Ilustração lilás do histórico vazio (sem nota nem botão). */
  ilustracao?: boolean
  /** Largura da pasta (padrão: ocupa toda a largura disponível). */
  className?: string
}

/**
 * Pasta do histórico (208 × 162). Ao passar o mouse no cartão (`group`),
 * a folha sobe de dentro da pasta e gira levemente.
 */
export function PastaAnalise({ nota, tom = 'success', ilustracao = false, className }: PastaAnaliseProps) {
  const sombraFolhaId = useId()
  const sombraFrenteId = useId()
  const nova = !ilustracao && nota === undefined
  const c = cores[ilustracao ? 'ilustracao' : nova ? 'nova' : tom]

  return (
    <div className={cn('relative aspect-pasta', className ?? 'w-full')}>
      <svg viewBox="0 0 208 162.195" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <filter id={sombraFolhaId} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="0.75" stdDeviation="1.1" floodOpacity="0.1" />
          </filter>
          <filter id={sombraFrenteId} x="-10%" y="-40%" width="120%" height="160%">
            <feDropShadow dx="0" dy="-1.5" stdDeviation="3" floodOpacity="0.06" />
          </filter>
        </defs>

        <path d={FUNDO} className={c.fundo} />

        {!nova && (
          <g
            className={cn(
              !ilustracao &&
                'transition-transform duration-500 ease-apple group-hover:-translate-y-16 group-hover:-rotate-3 group-focus-visible:-translate-y-16 group-focus-visible:-rotate-3',
            )}
            style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
          >
            <rect x="102.12" y="27.04" width="94.61" height="120.14" rx="6" transform="rotate(6 149.43 87.11)" className="fill-neutral-100" />
            <g transform="rotate(-3 96.87 87.86)">
              <rect
                x="21.03"
                y="24.03"
                width="151.68"
                height="127.65"
                rx="6"
                strokeWidth="0.75"
                filter={`url(#${sombraFolhaId})`}
                className="fill-neutral-0 stroke-neutral-100"
              />
              <rect x="33.04" y="31.63" width="55.57" height="6.01" rx="3" className="fill-neutral-900" />
              <rect x="33.04" y="43.54" width="82.6" height="3.76" rx="1.9" className="fill-neutral-300" />
              <rect x="33.04" y="60.5" width="120.14" height="3.76" rx="1.9" className="fill-neutral-200" />
              <rect x="27.82" y="66.62" width="102.12" height="9.76" rx="3" className={c.destaque} />
              <rect x="32.4" y="69.81" width="93.11" height="3.76" rx="0.75" className={c.linha} />
              {ilustracao ? (
                <text x="116.84" y="49" fontSize="9" className="fill-primary-500 font-display">
                  ✦
                </text>
              ) : (
                <>
                  <rect x="33.04" y="85.61" width="112.64" height="3.76" rx="1.9" className="fill-neutral-200" />
                  <rect x="33.04" y="93.35" width="88.61" height="3.76" rx="1.9" className="fill-neutral-200" />
                </>
              )}
            </g>
          </g>
        )}

        <rect
          x="0"
          y="81.1"
          width="208"
          height="81.1"
          rx="15"
          filter={ilustracao ? undefined : `url(#${sombraFrenteId})`}
          strokeWidth={nova ? 0.75 : undefined}
          className={cn(c.frente, nova && 'stroke-neutral-100')}
        />
        {!ilustracao && <rect x="12" y="81.85" width="184" height="1.13" rx="0.56" className="fill-neutral-0/80" />}
      </svg>

      {nova && (
        <span className="absolute inset-x-0 bottom-0 flex h-1/2 items-center justify-center">
          <span className="flex size-36 items-center justify-center rounded-full bg-neutral-50 text-neutral-900 transition-colors duration-200 ease-apple group-hover:bg-neutral-100">
            <Icon icon={Add} />
          </span>
        </span>
      )}
      {!nova && !ilustracao && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute right-12 bottom-8 min-w-28 rounded-full bg-neutral-0 px-8 py-2 text-center text-caption tabular-nums',
            c.nota,
          )}
        >
          {nota}
        </span>
      )}
    </div>
  )
}
