/** Conteúdo da seção "Por que o Fitcheck" da Home. */
export const porque = {
  titulo: ['Do currículo genérico', 'ao currículo da vaga'],
  descricao: 'Analisa, sugere, ajusta e organiza. Você aprova cada mudança e o currículo fica com a cara da vaga.',
  ajuste: {
    titulo: 'Ajuste sob medida',
    apoio: 'Cada sugestão vem da vaga e só entra quando você aprova.',
    resumoAntigo: 'Designer com 3 anos de experiência em produtos digitais.',
    resumoNovo: 'Product Designer com 3 anos em produtos digitais. Reduzi em 32% o abandono no cadastro de um app.',
    nota: { antes: 64, depois: 72 },
  },
  pastas: {
    titulo: 'Cada vaga na sua pasta',
    apoio: 'Nota e versão salvas para você voltar quando quiser.',
    /** A pasta em destaque é a da vaga ajustada; as outras aparecem apagadas atrás dela. */
    itens: [
      { empresa: 'iFood', cargo: 'UX Designer', nota: 58, destaque: false, apagada: true },
      { empresa: 'Nubank', cargo: 'Product Designer', nota: 72, destaque: true, apagada: false },
      { empresa: 'Stone', cargo: 'UI Designer', nota: 41, destaque: false, apagada: true },
      { empresa: 'XP', cargo: 'UX Researcher', nota: 81, destaque: false, apagada: false },
    ],
  },
  foto: {
    src: '/por-que-foto.webp',
    largura: 880,
    altura: 1120,
    alt: 'Profissional sorrindo enquanto lê o currículo',
  },
}
