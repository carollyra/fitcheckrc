import type { KeyboardEvent } from 'react'

/**
 * Item de lista interativo (menus e listas de opções): sem destaque em repouso;
 * no hover ou no foco por teclado, fundo neutral-50 e borda lilás translúcida.
 * Quem usa define a cor da borda em repouso (ex.: `border-transparent`).
 */
export const itemLista =
  'border outline-none transition-[background-color,border-color] duration-180 ease-out hover:border-primary-500/25 hover:bg-neutral-50 focus-visible:border-primary-500/25 focus-visible:bg-neutral-50'

/** Seta "›" do item: desliza 2px para a direita no hover/foco do item (`group`). */
export const setaItemLista =
  'transition-transform duration-180 ease-out group-hover:translate-x-2 group-focus-visible:translate-x-2'

const TECLAS_VERTICAIS = ['ArrowDown', 'ArrowUp', 'Home', 'End']
const TECLAS_TODAS = [...TECLAS_VERTICAIS, 'ArrowRight', 'ArrowLeft']

/**
 * Move o foco entre os itens marcados com `data-item` dentro do elemento que
 * recebe o evento. `ambos` também aceita ← → (listas em linha, como chips).
 */
export function navegarComSetas(event: KeyboardEvent<HTMLElement>, eixo: 'vertical' | 'ambos' = 'vertical') {
  const teclas = eixo === 'ambos' ? TECLAS_TODAS : TECLAS_VERTICAIS
  if (!teclas.includes(event.key)) return
  const itens = [...event.currentTarget.querySelectorAll<HTMLElement>('[data-item]')]
  if (!itens.length) return
  event.preventDefault()
  const atual = itens.indexOf(document.activeElement as HTMLElement)
  const ultimo = itens.length - 1
  const proximo =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? ultimo
        : event.key === 'ArrowDown' || event.key === 'ArrowRight'
          ? atual < 0 || atual === ultimo ? 0 : atual + 1
          : atual <= 0 ? ultimo : atual - 1
  itens[proximo].focus()
}
