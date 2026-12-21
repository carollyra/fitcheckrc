import type { CSSProperties } from 'react'

/** Os quatro blocos de cor sólidos da paleta. */
export type BlocoCor = 'vinho' | 'marinho' | 'musgo' | 'mostarda'

export const fundoDoBloco: Record<BlocoCor, string> = {
  vinho: 'bg-ds-brand',
  marinho: 'bg-ds-marinho',
  musgo: 'bg-ds-musgo',
  mostarda: 'bg-ds-mostarda',
}

const textoDoBloco: Record<BlocoCor, string> = {
  vinho: 'var(--ds-on-apoio)',
  marinho: 'var(--ds-on-apoio)',
  musgo: 'var(--ds-on-apoio)',
  mostarda: 'var(--ds-on-mostarda)',
}

const varDoBloco: Record<BlocoCor, string> = {
  vinho: 'var(--ds-brand)',
  marinho: 'var(--ds-marinho)',
  musgo: 'var(--ds-musgo)',
  mostarda: 'var(--ds-mostarda)',
}

const sobre = (cor: BlocoCor, quanto: number) => `color-mix(in srgb, ${textoDoBloco[cor]} ${quanto}%, transparent)`

/**
 * Papéis de texto, borda e hover recalculados para o que vai dentro de um bloco de cor:
 * os tokens de texto, borda e hover passam a ler a cor de texto do bloco, nos dois modos. O botão `secondary` vira o botão claro sobre o bloco.
 */
export function papeisDoBloco(cor: BlocoCor): CSSProperties {
  return {
    '--ds-strong': textoDoBloco[cor],
    '--ds-default': sobre(cor, 90),
    '--ds-subtle': sobre(cor, 78),
    '--ds-inactive': sobre(cor, 58),
    '--ds-placeholder': sobre(cor, 42),
    '--ds-inverse': varDoBloco[cor],
    '--ds-hairline': sobre(cor, 18),
    '--ds-line': sobre(cor, 32),
    '--ds-hover': sobre(cor, 10),
    '--ds-pressed': sobre(cor, 16),
    '--ds-focus': textoDoBloco[cor],
    color: textoDoBloco[cor],
  } as CSSProperties
}
