/** Conteúdo da seção "Por que o Fitcheck" da Home: quatro etapas contadas pela rolagem. */

/** Trecho de texto; `destaque` marca o que o Fitcheck ressaltou. */
export type Trecho = { texto: string; destaque?: boolean }

export type VersaoCurriculo = {
  empresa: string
  cargo: string
  resumo: Trecho[]
  destaques: string[]
  nota: number
}

export const porque = {
  rotulo: 'Por que o Fitcheck',
  titulo: ['Do currículo genérico', 'ao currículo da vaga.'],
  etapas: [
    {
      id: 'triagem',
      titulo: 'Passa na triagem',
      chamada: 'Seu currículo chega a quem decide',
      texto:
        'Muitas empresas usam robôs que filtram currículos por palavras-chave. O Fitcheck usa a linguagem da vaga para o seu passar',
    },
    {
      id: 'valoriza',
      titulo: 'Valoriza o que é seu',
      chamada: 'Sua experiência, na língua da vaga',
      texto:
        'Mesmo vindo de outra área, o que você já fez ganha o nome certo. Tudo vem do seu histórico, nada é inventado.',
    },
    {
      id: 'versoes',
      titulo: 'Uma versão por vaga',
      chamada: 'Cada vaga pede uma coisa',
      texto: 'Troque de vaga e o currículo se ajusta, destacando o que cada empresa procura. Sem refazer do zero.',
    },
    {
      id: 'entrevista',
      titulo: 'Chegue na entrevista',
      chamada: 'O resultado: a entrevista',
      texto: 'Com um currículo que fala a língua da vaga e a segurança de saber que ele está pronto.',
    },
  ],
  triagem: {
    rotulo: 'Triagem automática',
    vaga: 'Product Designer Pleno · Nubank',
    lendo: 'Lendo currículos…',
    concluida: 'Triagem concluída',
    palavras: ['Figma', 'Design system', 'Métricas', 'Prototipação', 'Pesquisa', 'Acessibilidade'],
    generico: { titulo: 'Currículo genérico', encontradas: ['Figma', 'Pesquisa'], selo: '✕ Barrado · 2 de 6' },
    fitcheck: { titulo: 'Currículo Fitcheck', selo: '✓ Aprovado · 6 de 6' },
  },
  valoriza: {
    vaga: 'Vaga: UX Designer',
    origem: 'Vindo de outra área',
    antes: { rotulo: 'Seu currículo hoje', texto: 'Atendimento ao cliente · Loja Centauro' },
    depois: {
      rotulo: 'Na linguagem da vaga',
      texto: 'Treinei a equipe nova e reorganizei o atendimento a partir das dúvidas mais comuns dos clientes.',
      fonte: 'Fonte: seu histórico · nada inventado',
    },
  },
  versoes: {
    pessoa: { nome: 'Ana Souza', iniciais: 'AS' },
    rotuloNota: 'Aderência',
    rotuloResumo: 'Resumo',
    rotuloDestaques: 'Em destaque',
    lista: [
      {
        empresa: 'Nubank',
        cargo: 'Product Designer · Nubank',
        resumo: [
          { texto: 'Designer de produto com foco em ' },
          { texto: 'pesquisa com usuários', destaque: true },
          { texto: ' e ' },
          { texto: 'design system', destaque: true },
          { texto: ', criando experiências simples e acessíveis.' },
        ],
        destaques: ['Design system', 'Pesquisa', 'Figma'],
        nota: 86,
      },
      {
        empresa: 'iFood',
        cargo: 'UX Designer · iFood',
        resumo: [
          { texto: 'Designer focada em ' },
          { texto: 'prototipação rápida', destaque: true },
          { texto: ' e ' },
          { texto: 'testes com usuários', destaque: true },
          { texto: ', melhorando fluxos de compra no app.' },
        ],
        destaques: ['Prototipação', 'Testes A/B', 'Mobile'],
        nota: 82,
      },
      {
        empresa: 'Itaú',
        cargo: 'Designer de Produto · Itaú',
        resumo: [
          { texto: 'Designer com experiência em ' },
          { texto: 'acessibilidade', destaque: true },
          { texto: ' e ' },
          { texto: 'métricas de impacto', destaque: true },
          { texto: ', ajudando times a decidir com dados.' },
        ],
        destaques: ['Acessibilidade', 'Métricas', 'Dados'],
        nota: 88,
      },
    ] satisfies VersaoCurriculo[],
  },
  entrevista: {
    video: {
      webm: '/por-que-video.webm',
      mp4: '/por-que-video.mp4',
      poster: '/por-que-video-poster.webp',
    },
    arquivo: 'curriculo-nubank.pdf',
    situacao: 'Aderência 86 · pronto para enviar',
  },
}
