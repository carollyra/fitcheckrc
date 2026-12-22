import { createContext, useContext, type HTMLAttributes, type Ref } from 'react'
import { cn } from '../../lib/cn'

export type LayerCardVariant = 'recessed' | 'surface'
export type LayerCardPadding = 'none' | 'sm' | 'md' | 'lg'

const Variante = createContext<LayerCardVariant>('recessed')

const molduras: Record<LayerCardVariant, string> = {
  /* A moldura afunda e o corpo sobe: para páginas em canvas ou base. */
  recessed: 'border-ds-hairline bg-ds-recessed',
  /* A moldura é uma superfície e o corpo sobe mais um nível: para cima de áreas já rebaixadas. */
  surface: 'border-ds-line bg-ds-base shadow-ds-1',
}

const corpos: Record<LayerCardVariant, string> = {
  recessed: 'border-ds-hairline bg-ds-base shadow-ds-1',
  surface: 'border-ds-line bg-ds-elevated shadow-ds-2',
}

const preenchimentos: Record<LayerCardPadding, string> = { none: 'p-0', sm: 'p-12', md: 'p-16', lg: 'p-24' }

export type LayerCardRootProps = HTMLAttributes<HTMLDivElement> & {
  /** `recessed` afunda a moldura; `surface` usa uma superfície clara, para cima de fundos rebaixados. */
  variant?: LayerCardVariant
  ref?: Ref<HTMLDivElement>
}

/** Moldura do cartão em camadas: guarda o cabeçalho secundário e o corpo principal, que parece apoiado por cima. */
function Root({ variant = 'recessed', className, children, ref, ...resto }: LayerCardRootProps) {
  return (
    <Variante.Provider value={variant}>
      <div
        ref={ref}
        className={cn('flex min-w-0 flex-col rounded-ds-lg border p-4 font-ds-sans text-ds-strong', molduras[variant], className)}
        {...resto}
      >
        {children}
      </div>
    </Variante.Provider>
  )
}

export type LayerCardSecondaryProps = HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }

/** Faixa secundária, na camada de baixo: título, contagem, filtros ou uma ação curta. */
function Secondary({ className, children, ref, ...resto }: LayerCardSecondaryProps) {
  return (
    <div
      ref={ref}
      className={cn('flex min-h-44 min-w-0 flex-wrap items-center justify-between gap-x-12 gap-y-8 px-12 py-8 text-ds-legenda font-medium text-ds-subtle', className)}
      {...resto}
    >
      {children}
    </div>
  )
}

export type LayerCardPrimaryProps = HTMLAttributes<HTMLDivElement> & {
  /** Preenchimento interno: 0, 12, 16 ou 24px. `none` serve para listas e tabelas que encostam na borda. */
  padding?: LayerCardPadding
  ref?: Ref<HTMLDivElement>
}

/** Corpo principal, na camada de cima: o conteúdo que a pessoa veio ver. */
function Primary({ padding = 'md', className, children, ref, ...resto }: LayerCardPrimaryProps) {
  const variante = useContext(Variante)
  return (
    <div
      ref={ref}
      className={cn('min-w-0 overflow-hidden rounded-ds-md border text-ds-legenda text-ds-default', corpos[variante], preenchimentos[padding], className)}
      {...resto}
    >
      {children}
    </div>
  )
}

/** Cartão em duas camadas: uma faixa secundária rebaixada e o corpo principal apoiado sobre ela. */
export const LayerCard = { Root, Secondary, Primary }
