import { motion, useReducedMotion } from 'framer-motion'
import { TrendUp } from 'iconsax-react'
import { cn } from '../../lib/cn'
import { Avatar } from '../components/Avatar'
import { Badge } from '../components/Badge'
import { molaBrincalhona } from '../tokens/motion'

export type DepoimentoVariant = 'card' | 'destaque'

export type DepoimentoProps = {
  variant?: DepoimentoVariant
  /** A fala, sem aspas: elas são desenhadas pelo componente. */
  quote: string
  name: string
  /** Cargo, e empresa se fizer sentido. */
  role: string
  avatar?: string
  /** Selo de resultado, como "Aderência de 54 para 88". */
  result?: string
  /** Inclinação no hover, em graus. Alterne o sinal entre cartões vizinhos. */
  tilt?: number
  className?: string
}

function Aspas({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('block font-ds-serif text-ds-brand italic select-none', className)}>
      “
    </span>
  )
}

/** Fala de quem usou o Fitcheck, com o resultado que a pessoa teve. */
export function Depoimento({ variant = 'card', quote, name, role, avatar, result, tilt = -1, className }: DepoimentoProps) {
  const reduzir = useReducedMotion()

  const autoria = (tamanho: 'md' | 'lg') => (
    <figcaption className="flex items-center gap-12">
      <Avatar name={name} src={avatar} size={tamanho} />
      <span className="flex min-w-0 flex-col">
        <span className={cn('text-ds-fg', tamanho === 'lg' ? 'text-ds-headline' : 'text-ds-subheadline font-semibold')}>{name}</span>
        <span className={cn('text-ds-fg-muted', tamanho === 'lg' ? 'text-ds-subheadline' : 'text-ds-footnote')}>{role}</span>
      </span>
    </figcaption>
  )

  if (variant === 'destaque') {
    return (
      <figure className={cn('@container relative isolate w-full overflow-hidden rounded-ds-xl border border-ds-border bg-ds-bg-subtle', className)}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1/3 -right-1/12 -z-10 h-4/5 w-1/2 rounded-ds-full bg-ds-lilas opacity-60 blur-ds-aura"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1/2 -left-1/12 -z-10 h-4/5 w-2/5 rounded-ds-full bg-ds-ceu opacity-50 blur-ds-aura"
        />
        <div className="flex flex-col gap-28 px-28 py-40 @min-[640px]:px-64 @min-[640px]:py-64">
          <Aspas className="-mb-28 h-52 text-ds-display" />
          <blockquote className="max-w-ds-conteudo text-ds-title2 font-medium text-balance text-ds-fg @min-[640px]:text-ds-h4">{quote}</blockquote>
          <div aria-hidden="true" className="ds-costura w-full" />
          <div className="flex flex-col gap-16 @min-[640px]:flex-row @min-[640px]:items-center @min-[640px]:justify-between">
            {autoria('lg')}
            {result && (
              <Badge variant="accent" appearance="solid" size="lg" icon={TrendUp} className="self-start @min-[640px]:self-auto">
                {result}
              </Badge>
            )}
          </div>
        </div>
      </figure>
    )
  }

  return (
    <motion.figure
      whileHover={reduzir ? undefined : { rotate: tilt, y: -4 }}
      transition={molaBrincalhona}
      className={cn('flex w-full flex-col gap-20 rounded-ds-lg border border-ds-border bg-ds-surface p-24', className)}
    >
      <div className="flex items-start justify-between gap-12">
        <Aspas className="-mb-20 h-40 text-ds-h1" />
        {result && (
          <Badge variant="success" icon={TrendUp}>
            {result}
          </Badge>
        )}
      </div>
      <blockquote className="text-ds-callout text-pretty text-ds-fg-secondary">{quote}</blockquote>
      <div className="mt-auto">{autoria('md')}</div>
    </motion.figure>
  )
}

export type MuralDepoimentosProps = {
  items: Array<Omit<DepoimentoProps, 'variant' | 'tilt' | 'className'>>
  /** Colunas na largura máxima. Em telas estreitas o mural cai para 2 e depois 1. */
  columns?: 2 | 3
  'aria-label'?: string
  className?: string
}

const colunasDoMural: Record<2 | 3, string> = {
  2: '@min-[600px]:columns-2',
  3: '@min-[600px]:columns-2 @min-[900px]:columns-3',
}

/** Vários depoimentos em colunas de alturas livres, como recortes presos num mural. */
export function MuralDepoimentos({ items, columns = 3, className, ...resto }: MuralDepoimentosProps) {
  return (
    <div className={cn('@container w-full', className)}>
      <ul role="list" aria-label={resto['aria-label'] ?? 'Depoimentos'} className={cn('columns-1 gap-20', colunasDoMural[columns])}>
        {items.map((item, indice) => (
          <li key={`${item.name}-${indice}`} className="mb-20 break-inside-avoid">
            <Depoimento {...item} tilt={indice % 2 === 0 ? -1 : 1} />
          </li>
        ))}
      </ul>
    </div>
  )
}
