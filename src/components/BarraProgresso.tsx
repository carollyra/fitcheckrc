import { cn } from '../lib/cn'

type BarraProgressoProps = {
  atual: number
  total: number
  label: string
  className?: string
}

export function BarraProgresso({ atual, total, label, className }: BarraProgressoProps) {
  const porcentagem = total > 0 ? Math.min(100, Math.max(0, (atual / total) * 100)) : 0

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={atual}
      aria-valuetext={`${atual} de ${total}`}
      className={cn('h-4 w-full overflow-hidden rounded-full bg-neutral-100', className)}
    >
      <div
        className="h-full rounded-full bg-primary-500 transition-[width] duration-500 ease-apple"
        style={{ width: `${porcentagem}%` }}
      />
    </div>
  )
}
