import tickUrl from '../assets/etapa-concluida.svg'
import spinnerUrl from '../assets/etapa-ativa.svg'
import { cn } from '../lib/cn'

export type StatusEtapa = 'pendente' | 'ativa' | 'concluida'

type EtapaAnaliseProps = {
  titulo: string
  detalhe: string
  status: StatusEtapa
}

const statusLabel: Record<StatusEtapa, string> = {
  pendente: 'pendente',
  ativa: 'em andamento',
  concluida: 'concluída',
}

export function EtapaAnalise({ titulo, detalhe, status }: EtapaAnaliseProps) {
  const pendente = status === 'pendente'

  return (
    <li
      className={cn(
        'flex items-center gap-12 rounded-item p-12 transition-colors duration-300 ease-apple',
        status === 'concluida' && 'bg-neutral-50',
      )}
    >
      <span className="flex size-20 shrink-0 items-center justify-center">
        <StatusIcone key={status} status={status} />
      </span>
      <div className="flex min-w-0 flex-col gap-2">
        <span
          className={cn(
            'text-label transition-colors duration-300 ease-apple',
            pendente ? 'text-neutral-400' : 'text-neutral-900',
          )}
        >
          {titulo}
          <span className="sr-only">, {statusLabel[status]}</span>
        </span>
        <span
          className={cn(
            'truncate text-caption transition-colors duration-300 ease-apple',
            pendente ? 'text-neutral-400' : 'text-neutral-500',
          )}
        >
          {detalhe}
        </span>
      </div>
    </li>
  )
}

function StatusIcone({ status }: { status: StatusEtapa }) {
  if (status === 'concluida') {
    return (
      <span className="flex size-20 animate-pop-in items-center justify-center rounded-full bg-primary-500">
        <img src={tickUrl} alt="" />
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
        className="stroke-neutral-200"
      />
    </svg>
  )
}
