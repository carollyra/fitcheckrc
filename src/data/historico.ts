import type { TomStatus } from '../components/MiniAnel'

export type AnaliseSalva = {
  id: string
  cargo: string
  empresa: string
  nota: number
  /** Rótulo fixo das análises de exemplo (ex.: "ontem"). */
  quando?: string
  /** Data (ISO) das análises feitas no app; o rótulo é calculado na hora. */
  criadaEm?: string
}

export const analisesSalvas: AnaliseSalva[] = [
  { id: 'product-designer-nubank', cargo: 'Product Designer Pleno', empresa: 'Nubank', quando: 'há 2 horas', nota: 78 },
  { id: 'ux-designer-ifood', cargo: 'UX Designer', empresa: 'iFood', quando: 'ontem', nota: 64 },
  { id: 'designer-produto-stone', cargo: 'Designer de Produto', empresa: 'Stone', quando: '28 out', nota: 85 },
  { id: 'ui-designer-itau', cargo: 'UI Designer', empresa: 'Itaú', quando: '21 out', nota: 42 },
  { id: 'web-designer-xp', cargo: 'Web Designer', empresa: 'XP', quando: '2 out', nota: 37 },
]

/** Mesmas faixas do medidor da tela Análise: 75+ boa, 50–74 média, abaixo de 50 baixa. */
export function tomDaNota(nota: number): TomStatus {
  if (nota >= 75) return 'success'
  if (nota >= 50) return 'warning'
  return 'danger'
}
