import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { Marcador } from '../formas/Marcador'
import { Placeholder, type PlaceholderTone } from './Placeholder'

export type AvatarMolduraSize = 'sm' | 'md' | 'lg'
export type AvatarMolduraStatus = 'online' | 'busy' | 'away' | 'offline'

const tamanhos: Record<AvatarMolduraSize, { lado: number; folga: number; ponto: number; canto: number; nome: string; vao: string }> = {
  sm: { lado: 40, folga: 3, ponto: 8, canto: 5, nome: 'text-ds-footnote', vao: 'gap-10' },
  md: { lado: 56, folga: 4, ponto: 10, canto: 6, nome: 'text-ds-subheadline', vao: 'gap-12' },
  lg: { lado: 88, folga: 5, ponto: 14, canto: 8, nome: 'text-ds-headline', vao: 'gap-16' },
}

const estados: Record<AvatarMolduraStatus, { cor: string; nome: string }> = {
  online: { cor: 'bg-ds-success-solid', nome: 'online' },
  busy: { cor: 'bg-ds-danger-solid', nome: 'ocupado' },
  away: { cor: 'bg-ds-warning-solid', nome: 'ausente' },
  offline: { cor: 'bg-ds-fg-disabled', nome: 'offline' },
}

function iniciaisDe(nome: string) {
  const partes = nome.trim().split(/\s+/).filter(Boolean)
  if (partes.length === 0) return '?'
  const primeira = [...partes[0]][0]
  const ultima = partes.length > 1 ? [...partes[partes.length - 1]][0] : ''
  return (primeira + ultima).toUpperCase()
}

// O anel é um disco cônico vazado por máscara, então funciona sobre qualquer fundo.
const VAZADO = 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px))'

export type AvatarMolduraProps = {
  /** Nome da pessoa: vira as iniciais, o texto alternativo e o texto ao lado. */
  name: string
  src?: string
  /** Texto alternativo da foto. Por padrão, o nome. */
  alt?: string
  size?: AvatarMolduraSize
  /** Troca o anel fino pelo anel do espectro, girando devagar: o currículo dessa pessoa está em análise. */
  analyzing?: boolean
  /** Marcas de registro nos quatro cantos. */
  marks?: boolean
  status?: AvatarMolduraStatus
  /** Metadado em mono embaixo do nome, como "CV-0427 · v3". */
  meta?: string
  /** Mostra só o avatar, sem o nome e o metadado ao lado. */
  hideName?: boolean
  tone?: PlaceholderTone
  className?: string
}

/** Avatar com moldura técnica: anel fino, marcas de registro e ponto de status. */
export function AvatarMoldura({
  name,
  src,
  alt,
  size = 'md',
  analyzing = false,
  marks = false,
  status,
  meta,
  hideName = false,
  tone = 'medio',
  className,
}: AvatarMolduraProps) {
  const reduzir = useReducedMotion()
  const medida = tamanhos[size]
  const descricao = [alt ?? name, analyzing ? 'em análise' : null, status ? estados[status].nome : null].filter(Boolean).join(', ')

  return (
    <span className={cn('inline-flex max-w-full items-center font-ds-sans', medida.vao, className)}>
      <span role="img" aria-label={descricao} className="relative shrink-0" style={{ width: medida.lado, height: medida.lado }}>
        {analyzing ? (
          <motion.span
            data-avatar-anel
            className="absolute inset-0 rounded-ds-full bg-ds-espectro-conico"
            style={{ maskImage: VAZADO, WebkitMaskImage: VAZADO }}
            animate={reduzir ? undefined : { rotate: 360 }}
            transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
          />
        ) : (
          <span className="absolute inset-0 rounded-ds-full border border-ds-border-strong" />
        )}
        <span className="absolute overflow-hidden rounded-ds-full" style={{ inset: medida.folga }}>
          <Placeholder src={src} initials={iniciaisDe(name)} tone={tone} pattern={size === 'sm' ? 'none' : 'hachura'} />
        </span>
        {marks && <Marcador shape="cantos" size={medida.canto} offset={medida.folga} />}
        {status && (
          <span
            className={cn('absolute right-0 bottom-0 rounded-ds-full', estados[status].cor)}
            style={{ width: medida.ponto, height: medida.ponto, boxShadow: '0 0 0 2px var(--ds-bg)' }}
          />
        )}
      </span>
      {!hideName && (
        <span aria-hidden="true" className="flex min-w-0 flex-col gap-2">
          <span className={cn('truncate font-semibold text-ds-fg', medida.nome)}>{name}</span>
          {meta && <span className="truncate font-ds-mono text-ds-caption2 text-ds-fg-subtle">{meta}</span>}
        </span>
      )}
    </span>
  )
}
