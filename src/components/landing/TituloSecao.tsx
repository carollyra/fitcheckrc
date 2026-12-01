import { cn } from '../../lib/cn'

/** Chamada curta em lilás + título H2 (ex.: "O que você recebe"). */
export function TituloSecao({ chamada, titulo, id, className }: { chamada: string; titulo: string; id?: string; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-8 text-center', className)}>
      <p className="font-display text-body-sm text-primary-500">{chamada}</p>
      <h2 id={id} className="font-display text-h2 font-semibold text-neutral-900">
        {titulo}
      </h2>
    </div>
  )
}
