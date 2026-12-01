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

export type Criterio = {
  titulo: string
  descricao: string
  nota: number
}

/** Resultado da análise feita agora pelo fluxo da Home (mesmos dados da análise de exemplo do Nubank). */
export const resultadoAnalise = {
  nota: 78,
  criterios: [
    { titulo: 'Experiência', descricao: '3 anos em produto digital', nota: 85 },
    { titulo: 'Ferramentas', descricao: 'A vaga pede Figma avançado', nota: 64 },
    { titulo: 'Resultados', descricao: 'Destaque conquistas com números', nota: 32 },
  ] satisfies Criterio[],
}
