export const vagaAnalisada = {
  cargo: 'Product Designer Pleno',
  empresa: 'Nubank',
}

export type Etapa = {
  titulo: string
  detalhe: string
}

export const etapasAnalise: Etapa[] = [
  { titulo: 'Lendo o currículo', detalhe: 'Encontramos 4 experiências' },
  {
    titulo: 'Comparando com a vaga',
    detalhe: `${vagaAnalisada.cargo} · ${vagaAnalisada.empresa}`,
  },
  { titulo: 'Calculando a nota', detalhe: 'Leva só alguns segundos' },
]

export type ResultadoCriterio = {
  titulo: string
  descricao: string
  nota: number
  status: 'atende' | 'parcial' | 'nao-atende'
}

export const resultadoAnalise = {
  nota: 78,
  rotulo: 'Boa aderência',
  criterios: [
    {
      titulo: 'Experiência',
      descricao: '3 anos em produto digital',
      nota: 85,
      status: 'atende',
    },
    {
      titulo: 'Ferramentas',
      descricao: 'A vaga pede Figma avançado',
      nota: 64,
      status: 'parcial',
    },
    {
      titulo: 'Resultados',
      descricao: 'Destaque conquistas com números',
      nota: 32,
      status: 'nao-atende',
    },
  ] satisfies ResultadoCriterio[],
}
