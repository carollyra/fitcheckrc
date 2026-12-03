import type { ReactNode } from 'react'
import spinnerUrl from '../assets/etapa-ativa.svg'
import { cn } from '../lib/cn'

export type StatusEtapa = 'pendente' | 'ativa' | 'concluida'

type EtapaAnaliseProps = {
  titulo: string
  detalhe: string
  status: StatusEtapa
  /** `vidro`: sobre fundo colorido (Home), com textos brancos fora da etapa ativa. */
  variante?: 'padrao' | 'vidro'
  /** Torna a etapa um botão (ex.: escolher a etapa no "Por que o Fitcheck"). */
  onClick?: () => void
  /** Camada atrás do conteúdo, como o destaque branco que desliza entre as etapas. */
  fundo?: ReactNode
}

const statusLabel: Record<StatusEtapa, string> = {
  pendente: 'pendente',
  ativa: 'em andamento',
  concluida: 'concluída',
}

const corTitulo: Record<'padrao' | 'vidro', Record<StatusEtapa, string>> = {
  padrao: { pendente: 'text-neutral-400', ativa: 'text-neutral-900', concluida: 'text-neutral-900' },
  vidro: { pendente: 'text-neutral-0/85', ativa: 'text-neutral-900', concluida: 'text-neutral-0' },
}

const corDetalhe: Record<'padrao' | 'vidro', Record<StatusEtapa, string>> = {
  padrao: { pendente: 'text-neutral-400', ativa: 'text-neutral-400', concluida: 'text-neutral-400' },
  vidro: { pendente: 'text-neutral-0/65', ativa: 'text-neutral-400', concluida: 'text-neutral-0/80' },
}

export function EtapaAnalise({ titulo, detalhe, status, variante = 'padrao', onClick, fundo }: EtapaAnaliseProps) {
  const conteudo = (
    <>
      <span className="relative flex size-20 shrink-0 items-center justify-center">
        <StatusIcone key={status} status={status} variante={variante} />
      </span>
      <span className="relative flex min-w-0 flex-col gap-2">
        <span className={cn('text-label transition-colors duration-300 ease-apple', corTitulo[variante][status])}>
          {titulo}
          <span className="sr-only">, {statusLabel[status]}</span>
        </span>
        <span className={cn('truncate text-caption transition-colors duration-300 ease-apple', corDetalhe[variante][status])}>
          {detalhe}
        </span>
      </span>
    </>
  )

  const caixa = 'flex w-full items-center gap-12 rounded-lg p-12'

  return (
    <li
      className={cn(
        'relative rounded-lg transition-colors duration-300 ease-apple',
        !onClick && caixa,
        variante === 'padrao' && status === 'concluida' && 'bg-neutral-50',
      )}
    >
      {fundo}
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          aria-current={status === 'ativa' ? 'step' : undefined}
          className={cn(
            caixa,
            'relative cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2',
            variante === 'vidro' ? 'focus-visible:outline-neutral-0' : 'focus-visible:outline-primary-400',
          )}
        >
          {conteudo}
        </button>
      ) : (
        conteudo
      )}
    </li>
  )
}

function StatusIcone({ status, variante }: { status: StatusEtapa; variante: 'padrao' | 'vidro' }) {
  if (status === 'concluida') {
    return (
      <span
        className={cn(
          'flex size-20 animate-pop-in items-center justify-center rounded-full',
          variante === 'vidro' ? 'bg-neutral-0 text-primary-500' : 'bg-primary-500 text-neutral-0',
        )}
      >
        <svg width="9.5" height="6.66" viewBox="0 0 9.5 6.66" fill="none" aria-hidden="true" className="overflow-visible">
          <path d="M0.5 3.33L3.33 6.16L9 0.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    )
  }

  if (status === 'ativa') {
    return <img src={spinnerUrl} alt="" className="size-20 animate-spin" />
  }

  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-20">
      <circle
        cx="10"
        cy="10"
        r="9.25"
        strokeWidth="1.5"
        strokeDasharray="3 2.5"
        className={variante === 'vidro' ? 'stroke-neutral-0/70' : 'stroke-neutral-200'}
      />
    </svg>
  )
}
