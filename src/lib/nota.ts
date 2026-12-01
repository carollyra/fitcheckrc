import type { TomStatus } from '../components/MiniAnel'

/*
 * Faixas de nota usadas em todo o app (pasta, etiqueta, pílula, anéis e selos):
 * alta 70 ou mais, média de 50 a 69, baixa abaixo de 50.
 */
export function tomDaNota(nota: number): TomStatus {
  if (nota >= 70) return 'success'
  if (nota >= 50) return 'warning'
  return 'danger'
}

const aderencia: Record<TomStatus, string> = {
  success: 'Boa aderência',
  warning: 'Média aderência',
  danger: 'Baixa aderência',
}

const selo: Record<TomStatus, string> = {
  success: 'Atende',
  warning: 'Parcial',
  danger: 'Não atende',
}

/** Pílula da nota geral: "Boa / Média / Baixa aderência" na cor da faixa. */
export function aderenciaDaNota(nota: number) {
  const tom = tomDaNota(nota)
  return { rotulo: aderencia[tom], tom }
}

/** Selo de um critério: "Atende / Parcial / Não atende" na cor da faixa. */
export function seloDaNota(nota: number) {
  const tom = tomDaNota(nota)
  return { rotulo: selo[tom], tom }
}
