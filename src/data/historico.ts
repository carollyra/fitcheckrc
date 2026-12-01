import { resultadoAnalise, type Criterio } from './analise'

export type AnaliseSalva = {
  id: string
  cargo: string
  empresa: string
  nota: number
  /** Critérios avaliados (as análises feitas no app usam os do resultado padrão). */
  criterios?: Criterio[]
  /** Rótulo fixo das análises de exemplo (ex.: "ontem"). */
  quando?: string
  /** Data (ISO) das análises feitas no app; o rótulo é calculado na hora. */
  criadaEm?: string
}

/** Análises de exemplo da conta de teste (e da demonstração na Home). */
export const analisesSalvas: AnaliseSalva[] = [
  {
    id: 'product-designer-nubank',
    cargo: 'Product Designer Pleno',
    empresa: 'Nubank',
    quando: 'há 2 horas',
    nota: 78,
    criterios: resultadoAnalise.criterios,
  },
  {
    id: 'ux-designer-ifood',
    cargo: 'UX Designer',
    empresa: 'iFood',
    quando: 'ontem',
    nota: 64,
    criterios: [
      { titulo: 'Experiência', descricao: 'A vaga pede 3 anos em UX; você tem 2', nota: 58 },
      { titulo: 'Ferramentas', descricao: 'Figma e Maze aparecem nos seus projetos', nota: 76 },
      { titulo: 'Resultados', descricao: 'Faltam métricas de impacto nos projetos', nota: 48 },
    ],
  },
  {
    id: 'designer-produto-stone',
    cargo: 'Designer de Produto',
    empresa: 'Stone',
    quando: '28 out',
    nota: 85,
    criterios: [
      { titulo: 'Experiência', descricao: '4 anos em produtos financeiros', nota: 92 },
      { titulo: 'Ferramentas', descricao: 'Figma, design system e prototipação', nota: 81 },
      { titulo: 'Resultados', descricao: 'Alguns resultados ainda sem números', nota: 66 },
    ],
  },
  {
    id: 'ui-designer-itau',
    cargo: 'UI Designer',
    empresa: 'Itaú',
    quando: '21 out',
    nota: 42,
    criterios: [
      { titulo: 'Experiência', descricao: 'Mais agência do que produto digital', nota: 55 },
      { titulo: 'Ferramentas', descricao: 'A vaga pede design system e Figma avançado', nota: 38 },
      { titulo: 'Resultados', descricao: 'Nenhuma conquista com números', nota: 30 },
    ],
  },
  {
    id: 'web-designer-xp',
    cargo: 'Web Designer',
    empresa: 'XP',
    quando: '2 out',
    nota: 37,
    criterios: [
      { titulo: 'Experiência', descricao: 'A vaga pede 5 anos; você tem 1', nota: 34 },
      { titulo: 'Ferramentas', descricao: 'Conhece Figma; falta HTML e CSS', nota: 52 },
      { titulo: 'Resultados', descricao: 'Destaque projetos e resultados', nota: 25 },
    ],
  },
]

/** Critérios de uma análise salva (as antigas, sem critérios, buscam os do exemplo ou os padrão). */
export function criteriosDa(analise: AnaliseSalva): Criterio[] {
  return analise.criterios ?? analisesSalvas.find((a) => a.id === analise.id)?.criterios ?? resultadoAnalise.criterios
}
