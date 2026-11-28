import { Link } from 'react-router'
import { cn } from '../lib/cn'
import { Logo } from './Logo'
import { Pill } from './ui/Pill'

type TopoAppProps = {
  cargo?: string
  empresa?: string
  contador?: string
  inicial?: string
  /** Desligue quando o topo for renderizado em escala fixa (ex.: mockup da Home). */
  responsivo?: boolean
  className?: string
}

/** Barra superior das telas do app: marca, vaga analisada, contador e avatar. */
export function TopoApp({
  cargo = 'Product Designer Pleno',
  empresa = 'Nubank',
  contador = '2 de 3 análises hoje',
  inicial = 'A',
  responsivo = true,
  className,
}: TopoAppProps) {
  return (
    <header
      className={cn(
        'flex h-64 shrink-0 items-center justify-between gap-16 border-b border-neutral-100 bg-neutral-0 px-24',
        responsivo && 'max-sm:px-16',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-16">
        {responsivo ? (
          <Link
            to="/"
            aria-label="Fitcheck, página inicial"
            className="shrink-0 rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
          >
            <Logo />
          </Link>
        ) : (
          <Logo />
        )}
        <span aria-hidden="true" className="h-20 w-px shrink-0 bg-neutral-200" />
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-label text-neutral-900">{cargo}</span>
          <span className="truncate text-caption text-neutral-500">{empresa}</span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-16">
        <Pill variant="plain" className={cn(responsivo && 'max-md:hidden')}>
          {contador}
        </Pill>
        <span
          role="img"
          aria-label="Sua conta"
          className="flex size-32 items-center justify-center rounded-full bg-neutral-100 font-display text-label text-neutral-700"
        >
          <span aria-hidden="true">{inicial}</span>
        </span>
      </div>
    </header>
  )
}
