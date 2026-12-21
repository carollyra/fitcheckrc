import type { CSSProperties } from 'react'

/** Os quatro blocos de cor sólidos da paleta. */
export type BlocoCor = 'vinho' | 'marinho' | 'musgo' | 'mostarda'

export const fundoDoBloco: Record<BlocoCor, string> = {
  vinho: 'bg-ds-vinho',
  marinho: 'bg-ds-marinho',
  musgo: 'bg-ds-musgo',
  mostarda: 'bg-ds-mostarda',
}

const sobre = (cor: BlocoCor, quanto: number) => `color-mix(in srgb, var(--ds-on-${cor}) ${quanto}%, transparent)`

/**
 * Papéis de texto, borda e hover recalculados para o que vai dentro de um bloco de cor:
 * `text-ds-fg`, `text-ds-fg-muted`, `border-ds-border`, `.ds-rotulo` e `.ds-destaque` passam a ler
 * a cor de texto do bloco, nos dois temas. O botão `secondary` vira o botão claro sobre o bloco.
 */
export function papeisDoBloco(cor: BlocoCor): CSSProperties {
  return {
    '--ds-fg': `var(--ds-on-${cor})`,
    '--ds-fg-secondary': sobre(cor, 90),
    '--ds-fg-muted': sobre(cor, 78),
    '--ds-fg-subtle': sobre(cor, 78),
    '--ds-fg-quiet': sobre(cor, 58),
    '--ds-fg-disabled': sobre(cor, 42),
    '--ds-fg-inverse': `var(--ds-${cor})`,
    '--ds-border': sobre(cor, 18),
    '--ds-border-strong': sobre(cor, 32),
    '--ds-costura': sobre(cor, 32),
    '--ds-hover': sobre(cor, 10),
    '--ds-pressed': sobre(cor, 16),
    '--ds-focus': `var(--ds-on-${cor})`,
    color: `var(--ds-on-${cor})`,
  } as CSSProperties
}
