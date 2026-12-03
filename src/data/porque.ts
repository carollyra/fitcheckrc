/** Conteúdo do bloco "Por que o Fitcheck" da Home. */
export type IdEtapaPorque = 'analisa' | 'ajusta' | 'organiza'

export const porque = {
  rotulo: '✦ Por que o Fitcheck',
  titulo: ['Do currículo genérico', 'ao currículo da vaga'],
  cta: 'Fazer uma análise grátis',
  etapas: [
    { id: 'analisa', titulo: 'Analisa', detalhe: 'Sua nota para a vaga em 10 s' },
    { id: 'ajusta', titulo: 'Ajusta com você', detalhe: 'Você aprova cada mudança' },
    { id: 'organiza', titulo: 'Organiza', detalhe: 'Cada vaga na sua pasta' },
  ] satisfies Array<{ id: IdEtapaPorque; titulo: string; detalhe: string }>,
  nota: { inicial: 64, ajustada: 72 },
  mensagens: {
    analise:
      'Analisei seu currículo para a vaga de Product Designer Pleno. Sua nota é 64. Separei 3 ajustes que podem subir essa nota.',
    pastas: 'Pronto! Guardei esta análise na pasta da vaga, junto com as outras.',
  },
  /** Pastas da etapa "Organiza": a primeira é a vaga ajustada, em destaque. */
  pastas: [
    { cargo: 'Product Designer Pleno', empresa: 'Nubank', nota: 72 },
    { cargo: 'UX Designer', empresa: 'iFood', nota: 64 },
    { cargo: 'UI Designer', empresa: 'Itaú', nota: 42 },
  ],
  foto: {
    src: '/por-que-foto.webp',
    largura: 880,
    altura: 1120,
    alt: 'Profissional sorrindo enquanto lê o currículo',
  },
}
