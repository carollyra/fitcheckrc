import { Add } from 'iconsax-react'
import { useId } from 'react'
import { cn } from '../../lib/cn'
import type { TomStatus } from '../MiniAnel'
import { Icon } from '../ui/Icon'

type Cores = { fundo: string; frente: string; barra: string; nota: string }

const cores: Record<TomStatus | 'vazia', Cores> = {
  success: { fundo: 'fill-green-200', frente: 'fill-green-100', barra: 'fill-green-400', nota: 'text-green-500' },
  warning: { fundo: 'fill-yellow-200', frente: 'fill-yellow-100', barra: 'fill-yellow-400', nota: 'text-yellow-500' },
  danger: { fundo: 'fill-red-200', frente: 'fill-red-100', barra: 'fill-red-400', nota: 'text-red-500' },
  vazia: { fundo: 'fill-neutral-100', frente: 'fill-neutral-0', barra: '', nota: '' },
}

type PastaAnaliseProps = {
  /** Sem nota, a pasta aparece vazia com o botão de nova análise. */
  nota?: number
  tom?: TomStatus
}

/**
 * Pasta do histórico (208 × 162). Ao passar o mouse no cartão (`group`),
 * a folha sobe de dentro da pasta e gira levemente.
 */
export function PastaAnalise({ nota, tom = 'success' }: PastaAnaliseProps) {
  const sombraId = useId()
  const vazia = nota === undefined
  const c = cores[vazia ? 'vazia' : tom]

  return (
    <div className="relative aspect-pasta w-full">
      <svg viewBox="0 0 208 162" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <filter id={sombraId} x="-10%" y="-40%" width="120%" height="160%">
            <feDropShadow dx="0" dy="-2" stdDeviation="3" floodOpacity="0.08" />
          </filter>
        </defs>

        <rect x="0" y="0" width="84" height="40" rx="12" className={c.fundo} />
        <rect x="0" y="12" width="208" height="150" rx="16" className={c.fundo} />

        {!vazia && (
          <g
            className="transition-transform duration-500 ease-apple group-hover:-translate-y-16 group-hover:-rotate-3 group-focus-visible:-translate-y-16 group-focus-visible:-rotate-3"
            style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
          >
            <rect x="52" y="30" width="148" height="126" rx="4" transform="rotate(3 126 93)" className="fill-neutral-100" />
            <g transform="rotate(-2.5 95 91)">
              <rect x="19" y="26" width="152" height="130" rx="4" className="fill-neutral-0" />
              <rect x="29" y="32.5" width="56" height="5.5" rx="2.75" className="fill-neutral-900" />
              <rect x="31" y="44" width="82" height="4" rx="2" className="fill-neutral-300" />
              <rect x="31" y="61" width="120" height="4" rx="2" className="fill-neutral-200" />
              <rect x="26.5" y="67.5" width="101.5" height="9" rx="3" className={c.fundo} />
              <rect x="31" y="70.25" width="93.5" height="3.5" rx="1.75" className={c.barra} />
            </g>
          </g>
        )}

        <g filter={`url(#${sombraId})`}>
          <rect x="0" y="81.5" width="208" height="80.5" rx="16" className={c.frente} />
        </g>
        <rect x="16" y="82" width="176" height="1" className="fill-neutral-0/70" />
      </svg>

      {vazia ? (
        <span className="absolute inset-x-0 bottom-0 flex h-1/2 items-center justify-center">
          <span className="flex size-36 items-center justify-center rounded-full bg-neutral-50 text-neutral-900 transition-colors duration-200 ease-apple group-hover:bg-neutral-100">
            <Icon icon={Add} />
          </span>
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            'absolute right-12 bottom-8 rounded-full bg-neutral-0 px-8 py-2 text-caption tabular-nums',
            c.nota,
          )}
        >
          {nota}
        </span>
      )}
    </div>
  )
}
