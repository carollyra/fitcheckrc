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
