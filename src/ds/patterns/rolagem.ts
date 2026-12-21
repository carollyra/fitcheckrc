import { cubicBezier, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import type { RefObject } from 'react'

export const limitar = (valor: number, minimo = 0, maximo = 1) => Math.min(maximo, Math.max(minimo, valor))

/** Quanto de `valor` já percorreu o trecho entre `inicio` e `fim`, de 0 a 1. */
export const trecho = (valor: number, inicio: number, fim: number) => limitar((valor - inicio) / (fim - inicio))

export const suave = cubicBezier(0.22, 1, 0.36, 1)
export const vaiEVolta = cubicBezier(0.65, 0, 0.35, 1)

/** Amortece a rolagem: mesmo com a roda do mouse andando em degraus, nada pula. */
export const MOLA_ROLAGEM = { stiffness: 80, damping: 26, mass: 0.6 } as const

/** Valor de 0 a 1 que acompanha a rolagem entre `inicio` e `fim` do progresso `t`. */
export function useTrecho(t: MotionValue<number>, inicio: number, fim: number, curva: (v: number) => number = suave) {
  return useTransform(t, (v) => curva(trecho(v, inicio, fim)))
}

/**
 * Presença de um item numa sequência: 1 quando `posicao` está em cima de `indice`,
 * caindo até 0 conforme se afasta. Com `alcance` 0.5 um item some antes de o vizinho aparecer.
 */
export function usePresenca(posicao: MotionValue<number>, indice: number, alcance = 1) {
  return useTransform(posicao, (v) => limitar(1 - Math.abs(v - indice) / alcance))
}

/**
 * Presença de uma etapa ao longo do progresso `v` (de 0 a `total`): entra um pouco antes de a etapa
 * começar e sai um pouco depois de ela acabar, para a troca ser sempre uma passagem sobreposta.
 */
export function passagem(v: number, indice: number, total: number, margem: number) {
  const d = v - indice
  let presenca = 1
  if (indice > 0) presenca = Math.min(presenca, trecho(d, -margem, margem * 2))
  if (indice < total - 1) presenca = Math.min(presenca, 1 - trecho(d, 1 - margem * 2, 1 + margem))
  return presenca
}

export type ProgressoRolagemOptions = {
  /** Trilho alto que passa por trás do palco preso. */
  target: RefObject<HTMLElement | null>
  /** Contêiner com rolagem própria. Sem ele, vale a rolagem da janela. */
  container?: RefObject<HTMLElement | null>
  /** Em quantas etapas o trilho se divide. */
  steps: number
}

/**
 * Progresso de um trilho de rolagem, de 0 a `steps`: cada etapa ocupa uma unidade. O valor é
 * amortecido por mola, então avança ao descer, volta pelo mesmo caminho ao subir e para com a rolagem.
 */
export function useProgressoRolagem({ target, container, steps }: ProgressoRolagemOptions) {
  const { scrollYProgress } = useScroll({ target, container, offset: ['start start', 'end end'] })
  const amortecido = useSpring(scrollYProgress, MOLA_ROLAGEM)
  return useTransform(amortecido, (v) => limitar(v) * steps)
}
