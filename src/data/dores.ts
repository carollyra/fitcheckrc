export type Dor = {
  id: 'julia' | 'rafael' | 'camila' | 'lucas' | 'marina' | 'pedro'
  quem: string
  fala: string
  /** Duração (s) e atraso (s) da flutuação, para as bolhas não se moverem juntas. */
  ciclo: number
  fase: number
}

/** Conteúdo da seção "Soa familiar?" da Home. */
export const dores = {
  rotulo: 'Soa familiar?',
  titulo: ['O problema quase nunca é você.', 'É o currículo genérico.'],
  itens: [
    { id: 'julia', quem: 'Júlia · UX Designer', fala: 'Mando currículo pra tudo e ninguém responde.', ciclo: 5.4, fase: 0 },
    {
      id: 'rafael',
      quem: 'Rafael · Desenvolvedor',
      fala: 'Disseram que eu não tinha a experiência. Mas eu tinha.',
      ciclo: 6.6,
      fase: 0.9,
    },
    { id: 'camila', quem: 'Camila · Marketing', fala: 'Nunca sei o que colocar no resumo.', ciclo: 7, fase: 0.4 },
    {
      id: 'lucas',
      quem: 'Lucas · Transição para Produto',
      fala: 'Vim de outra área e não sei como contar isso.',
      ciclo: 5,
      fase: 1.6,
    },
    {
      id: 'marina',
      quem: 'Marina · Product Designer',
      fala: 'Reprovada na triagem automática, de novo.',
      ciclo: 6.2,
      fase: 1.2,
    },
    {
      id: 'pedro',
      quem: 'Pedro · Engenheiro de Software',
      fala: 'Cada vaga pede uma coisa. Não dá pra refazer tudo.',
      ciclo: 5.8,
      fase: 0.6,
    },
  ] satisfies Dor[],
  resposta: { quem: 'Fitcheck', fala: 'Ajustei seu currículo para essa vaga.', ciclo: 6, fase: 0.3 },
  botao: 'Fazer uma análise grátis',
}

/**
 * Linhas tracejadas no palco de 1208 × 800: cada uma sai de uma bolha (na ordem de `itens`)
 * e termina na bolha central. [x1, y1, x2, y2]
 */
export const linhasDores: [number, number, number, number][] = [
  [407, 328.3, 461.4, 423.3],
  [752.6, 298.9, 725.9, 415.4],
  [339.5, 496, 451, 456.5],
  [808.2, 458.7, 757.7, 452.8],
  [385.7, 641, 472, 479.3],
  [766.1, 617.5, 724.5, 480.9],
]
