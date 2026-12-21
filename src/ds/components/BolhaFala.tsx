import { useInView } from 'framer-motion'
import { useRef, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Avatar } from './Avatar'

export type BolhaFalaVariant = 'neutra' | 'inversa'

const variantes: Record<BolhaFalaVariant, { caixa: string; nome: string; detalhe: string; fala: string }> = {
  neutra: {
    caixa: 'border border-ds-border bg-ds-surface',
    nome: 'text-ds-fg-secondary',
    detalhe: 'text-ds-fg-subtle',
    fala: 'text-ds-fg',
  },
  // Só para a fala do Fitcheck: superfície inversa com fio de espectro.
  inversa: {
    caixa: 'ds-espectro-borda',
    nome: 'text-ds-fg-inverse',
    detalhe: 'text-ds-fg-inverse/60',
    fala: 'text-ds-fg-inverse',
  },
}

const baseInversa = { '--ds-espectro-base': 'var(--ds-surface-inverse)' } as CSSProperties

export type BolhaFalaProps = {
  /** Quem fala. Vira também o texto alternativo e as iniciais do avatar. */
  name: string
  /** Complemento em mono depois do nome: área, cargo, horário. */
  detail?: ReactNode
  /** Foto de quem fala. Só é pedida quando a bolha chega perto da tela. */
  avatarSrc?: string
  /** Marca no lugar do avatar, para quando quem fala é o produto. */
  mark?: ReactNode
  /** `inversa` é reservada à fala do Fitcheck. */
  variant?: BolhaFalaVariant
  /** Levanta a bolha com uma sombra maior, por exemplo enquanto o cursor está sobre ela. */
  elevated?: boolean
  className?: string
  /** A fala. */
  children: ReactNode
}

/** Fala curta de uma pessoa: avatar, nome e área em mono e a frase. */
export function BolhaFala({
  name,
  detail,
  avatarSrc,
  mark,
  variant = 'neutra',
  elevated = false,
  className,
  children,
}: BolhaFalaProps) {
  const raiz = useRef<HTMLDivElement>(null)
  // A foto entra um pouco antes de a bolha aparecer; até lá o avatar mostra as iniciais.
  const perto = useInView(raiz, { once: true, margin: '400px 0px' })
  const estilo = variantes[variant]

  return (
    <div
      ref={raiz}
      style={variant === 'inversa' ? baseInversa : undefined}
      className={cn('relative flex items-start gap-12 rounded-ds-lg p-14 shadow-ds-1', estilo.caixa, className)}
    >
      {/* A sombra maior fica pronta numa camada própria e só troca de opacidade. */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 rounded-ds-lg shadow-ds-3 transition-opacity duration-300 ease-ds',
          elevated ? 'opacity-100' : 'opacity-0',
        )}
      />
      {mark ? (
        <span aria-hidden="true" className="relative flex size-32 shrink-0 items-center justify-center">
          {mark}
        </span>
      ) : (
        <Avatar name={name} src={perto ? avatarSrc : undefined} size="sm" className="relative" />
      )}
      <p className="relative flex min-w-0 flex-col gap-4 text-left">
        <span className="font-ds-mono text-ds-caption1">
          <span className={cn('font-medium', estilo.nome)}>{name}</span>
          {detail && <span className={estilo.detalhe}> · {detail}</span>}
        </span>
        <span className={cn('text-ds-subheadline', estilo.fala)}>{children}</span>
      </p>
    </div>
  )
}
