import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { Avatar } from '../components/Avatar'
import { molaSuave } from '../tokens/motion'

export type DepoimentoVariant = 'card' | 'destaque'

export type DepoimentoProps = {
  variant?: DepoimentoVariant
  /** A fala, sem aspas: elas são desenhadas pelo componente. */
  quote: string
  name: string
  /** Cargo, e empresa se fizer sentido. */
  role: string
  avatar?: string
  /** Resultado medido, mostrado como metadado: "Aderência 54 → 88". */
  result?: string
  className?: string
}

function Aspas({ size }: { size: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size * 0.75} viewBox="0 0 24 18" className="shrink-0 fill-ds-border-strong">
      <path d="M0 18V9.6C0 4 3 .9 9 0v3.6C6.4 4.2 5.1 5.7 5.1 8H9v10H0Zm15 0V9.6C15 4 18 .9 24 0v3.6c-2.6.6-3.9 2.1-3.9 4.4H24v10h-9Z" />
    </svg>
  )
}

function Resultado({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn('ds-rotulo flex items-center gap-8', className)}>
      <span aria-hidden="true" className="size-6 shrink-0 rounded-ds-full bg-ds-success-solid" />
      <span className="sr-only">Resultado: </span>
      <span className="text-ds-fg-muted">{children}</span>
    </p>
  )
}

/** Fala de quem usou o Fitcheck, com o resultado que a pessoa teve. */
export function Depoimento({ variant = 'card', quote, name, role, avatar, result, className }: DepoimentoProps) {
  const reduzir = useReducedMotion()

  const autoria = (tamanho: 'md' | 'lg') => (
    <figcaption className="flex items-center gap-12">
      <Avatar name={name} src={avatar} size={tamanho} />
      <span className="flex min-w-0 flex-col">
        <span className={cn('text-ds-fg', tamanho === 'lg' ? 'text-ds-corpo font-semibold' : 'text-ds-legenda font-semibold')}>{name}</span>
        <span className={cn('text-ds-fg-muted', tamanho === 'lg' ? 'text-ds-legenda' : 'text-ds-legenda')}>{role}</span>
      </span>
    </figcaption>
  )

  if (variant === 'destaque') {
    return (
      <figure className={cn('@container w-full rounded-ds-lg border border-ds-border bg-ds-surface', className)}>
        <div className="flex flex-col gap-24 px-24 py-32 @min-[640px]:gap-28 @min-[640px]:px-56 @min-[640px]:py-56">
          <Aspas size={32} />
          <blockquote className="max-w-ds-conteudo text-ds-texto-grande font-semibold font-medium text-balance text-ds-fg @min-[640px]:text-ds-titulo-card">{quote}</blockquote>
          <div aria-hidden="true" className="ds-costura w-full" />
          <div className="flex flex-col gap-16 @min-[640px]:flex-row @min-[640px]:items-center @min-[640px]:justify-between">
            {autoria('lg')}
            {result && <Resultado>{result}</Resultado>}
          </div>
        </div>
      </figure>
    )
  }

  return (
    <motion.figure
      whileHover={reduzir ? undefined : { y: -2 }}
      transition={molaSuave}
      className={cn(
        'flex w-full flex-col gap-16 rounded-ds-lg border border-ds-border bg-ds-surface p-24',
        'transition-[box-shadow,border-color] duration-200 ease-ds hover:border-ds-border-strong hover:shadow-ds-2',
        className,
      )}
    >
      <Aspas size={20} />
      <blockquote className="text-ds-corpo text-pretty text-ds-fg-secondary">{quote}</blockquote>
      <div className="mt-auto flex flex-col gap-16 pt-4">
        {result && (
          <>
            <div aria-hidden="true" className="ds-costura w-full" />
            <Resultado>{result}</Resultado>
          </>
        )}
        {autoria('md')}
      </div>
    </motion.figure>
  )
}

export type MuralDepoimentosProps = {
  items: Array<Omit<DepoimentoProps, 'variant' | 'className'>>
  /** Colunas na largura máxima. Em telas estreitas o mural cai para 2 e depois 1. */
  columns?: 2 | 3
  'aria-label'?: string
  className?: string
}

const colunasDoMural: Record<2 | 3, string> = {
  2: '@min-[600px]:columns-2',
  3: '@min-[600px]:columns-2 @min-[900px]:columns-3',
}

/** Vários depoimentos em colunas de alturas livres. */
export function MuralDepoimentos({ items, columns = 3, className, ...resto }: MuralDepoimentosProps) {
  return (
    <div className={cn('@container w-full', className)}>
      <ul role="list" aria-label={resto['aria-label'] ?? 'Depoimentos'} className={cn('columns-1 gap-16', colunasDoMural[columns])}>
        {items.map((item, indice) => (
          <li key={`${item.name}-${indice}`} className="mb-16 break-inside-avoid">
            <Depoimento {...item} />
          </li>
        ))}
      </ul>
    </div>
  )
}
