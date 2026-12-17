import { useState, type CSSProperties } from 'react'
import { cn } from '../../lib/cn'

export type PlaceholderTone = 'claro' | 'medio' | 'escuro' | 'grafite'
export type PlaceholderPattern = 'hachura' | 'grade' | 'none'

/** O que toda peça de mídia aceita para uma foto: com `src` mostra a imagem; sem ele, o bloco neutro. */
export type MidiaItem = {
  src?: string
  alt?: string
  /** Letras no centro do bloco neutro. */
  initials?: string
  /** Metadado em mono no rodapé do bloco, como "IMG-012 · 4:5". */
  meta?: string
  tone?: PlaceholderTone
}

// Só neutros do tema: o bloco guarda o lugar da foto sem competir com ela nem com o espectro.
const tons: Record<PlaceholderTone, string> = {
  claro: 'bg-ds-bg-subtle text-ds-fg-muted',
  medio: 'bg-ds-bg-muted text-ds-fg-secondary',
  escuro: 'bg-ds-border-strong text-ds-fg',
  grafite: 'bg-ds-fg-muted text-ds-fg-inverse',
}

const tramas: Record<PlaceholderPattern, CSSProperties | undefined> = {
  hachura: { backgroundImage: 'repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 9px)' },
  grade: {
    backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
    backgroundSize: '16px 16px',
  },
  none: undefined,
}

export type PlaceholderProps = MidiaItem & {
  /** Trama fina por cima do cinza. */
  pattern?: PlaceholderPattern
  /** Proporção do bloco, como "4 / 5". Sem ela, o bloco ocupa o contêiner. */
  ratio?: string
  /** Quanto o bloco sobra para fora de um recorte, em px. O metadado recua esse tanto para não ser cortado. */
  bleed?: number
  className?: string
}

/**
 * Lugar de uma foto. Enquanto não houver `src` (ou se a imagem falhar), mostra um bloco neutro
 * com iniciais e um metadado opcional; quando a foto chegar, basta passar `src` e `alt`.
 */
export function Placeholder({ src, alt, initials, meta, tone = 'medio', pattern = 'hachura', ratio, bleed = 0, className }: PlaceholderProps) {
  const [falhou, setFalhou] = useState<string | null>(null)
  const comFoto = Boolean(src) && falhou !== src
  const caixa = cn('relative block overflow-hidden', ratio ? 'w-full' : 'size-full', className)
  const proporcao = ratio ? { aspectRatio: ratio } : undefined

  if (comFoto) {
    return (
      <span className={cn(caixa, 'bg-ds-bg-muted')} style={proporcao}>
        <img src={src} alt={alt ?? ''} draggable={false} onError={() => setFalhou(src ?? null)} className="absolute inset-0 size-full object-cover" />
      </span>
    )
  }

  return (
    <span
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={cn(caixa, 'font-ds-sans select-none', tons[tone])}
      style={{ ...proporcao, containerType: 'inline-size' }}
    >
      {pattern !== 'none' && <span className="absolute inset-0" style={{ ...tramas[pattern], opacity: 0.09 }} />}
      {initials && (
        <span className="absolute inset-0 flex items-center justify-center font-semibold" style={{ fontSize: 'clamp(11px, 24cqw, 56px)', letterSpacing: '-0.02em', lineHeight: 1 }}>
          {initials}
        </span>
      )}
      {meta && (
        <span
          className="absolute inset-x-0 bottom-0 truncate font-ds-mono uppercase"
          style={{ padding: 'clamp(4px, 5cqw, 10px)', margin: bleed, fontSize: 'clamp(8px, 5.5cqw, 10px)', lineHeight: 1.3, letterSpacing: '0.05em', opacity: 0.75 }}
        >
          {meta}
        </span>
      )}
    </span>
  )
}
