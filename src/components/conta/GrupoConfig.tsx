import { useId, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

type GrupoConfigProps = {
  titulo: string
  children: ReactNode
  className?: string
}

/** Grupo de ajustes com título pequeno acima de um cartão branco. */
export function GrupoConfig({ titulo, children, className }: GrupoConfigProps) {
  const tituloId = useId()
  return (
    <section aria-labelledby={tituloId} className="flex flex-col gap-8">
      <h2 id={tituloId} className="text-caption text-neutral-500">
        {titulo}
      </h2>
      <div className={cn('overflow-hidden rounded-2xl bg-neutral-0', className)}>{children}</div>
    </section>
  )
}
