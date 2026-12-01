import { cn } from '../lib/cn'
import { useAuth } from '../state/useAuth'
import { useLimite } from '../state/useLimite'
import { useModoDemo } from '../state/useModoDemo'
import { LinkApp } from './LinkApp'
import { Logo } from './Logo'
import { MenuConta } from './MenuConta'
import { Pill } from './ui/Pill'

type TopoAppProps = {
  /** Sem cargo, o topo mostra só a marca (ex.: histórico). */
  cargo?: string
  empresa?: string
  inicial?: string
  className?: string
}

const foco = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400'

/** Barra superior das telas do app: marca, vaga analisada, contador e avatar. */
export function TopoApp({
  cargo,
  empresa,
  inicial,
  className,
}: TopoAppProps) {
  const { usadas, limite, ilimitado } = useLimite()
  const { usuario } = useAuth()
  const demo = useModoDemo()
  const letra = inicial ?? (usuario?.nome ?? usuario?.email)?.[0]?.toUpperCase() ?? 'A'
  return (
    <header
      className={cn(
        'flex h-64 shrink-0 items-center justify-between gap-16 border-b border-neutral-100 bg-neutral-0 px-24 @max-tela-sm:px-16',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-16">
        <LinkApp to="/" aria-label="Fitcheck, página inicial" className={cn('shrink-0 rounded-xs', foco)}>
          <Logo />
        </LinkApp>
        {cargo && (
          <>
            <span aria-hidden="true" className="h-20 w-px shrink-0 bg-neutral-200" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-label text-neutral-900">{cargo}</span>
              {empresa && <span className="truncate text-caption text-neutral-500">{empresa}</span>}
            </div>
          </>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-16">
        <Pill variant="plain" className="gap-4 @max-tela-md:hidden">
          {ilimitado ? (
            <>
              <span aria-hidden="true" className="text-primary-500">
                ✦
              </span>
              Pro
            </>
          ) : (
            `${usadas} de ${limite} análises hoje`
          )}
        </Pill>
        {demo ? (
          <span
            aria-hidden="true"
            className="flex size-32 items-center justify-center rounded-full bg-neutral-100 font-display text-label text-neutral-700"
          >
            {letra}
          </span>
        ) : (
          <MenuConta letra={letra} />
        )}
      </div>
    </header>
  )
}
