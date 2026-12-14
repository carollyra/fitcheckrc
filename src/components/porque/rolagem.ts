import { cubicBezier, useTransform, type MotionValue } from 'framer-motion'

export const limitar = (valor: number, minimo = 0, maximo = 1) => Math.min(maximo, Math.max(minimo, valor))

/** Quanto de `valor` já percorreu o trecho entre `inicio` e `fim`, de 0 a 1. */
export const trecho = (valor: number, inicio: number, fim: number) => limitar((valor - inicio) / (fim - inicio))

export const suave = cubicBezier(0.22, 1, 0.36, 1)
export const vaiEVolta = cubicBezier(0.65, 0, 0.35, 1)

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
