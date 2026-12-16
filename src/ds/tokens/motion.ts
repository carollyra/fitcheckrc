import type { Transition } from 'framer-motion'

/** Durações em segundos, as mesmas das variáveis --ds-dur-1 a --ds-dur-5. */
export const duracao = { instante: 0.12, rapida: 0.2, media: 0.32, lenta: 0.5, cena: 0.8 } as const

/** Curva padrão: sai rápido e assenta devagar. */
export const curva = [0.22, 1, 0.36, 1] as const
export const curvaVaiEVolta = [0.65, 0, 0.35, 1] as const

/** Mola suave: entradas, trocas de estado e tudo o que só precisa chegar sem chamar atenção. */
export const molaSuave: Transition = { type: 'spring', stiffness: 260, damping: 26, mass: 1 }

/** Mola brincalhona: passa um pouco do ponto e volta. Para toques, etiquetas e objetos que reagem. */
export const molaBrincalhona: Transition = { type: 'spring', stiffness: 420, damping: 14, mass: 0.8 }

/** Transição por tempo com a curva padrão. */
export const transicao = (segundos: number = duracao.rapida): Transition => ({ duration: segundos, ease: curva })

/** Gesto de pressionar dos controles: afunda um pouco e volta com a mola. */
export const pressionar = { scale: 0.97 } as const
