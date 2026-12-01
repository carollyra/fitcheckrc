import { curriculoBase } from './curriculo'

/** Conteúdo da seção "Por que o Fitcheck" da Home. */
export const porque = {
  rotulo: '✦ Por que o Fitcheck',
  titulo: ['O currículo certo', 'para cada vaga'],
  apoio:
    'Você não precisa reescrever tudo a cada candidatura. O Fitcheck mostra o que a vaga pede e ajusta só o necessário, com você aprovando cada mudança.',
  foto: {
    src: '/por-que-fitcheck.webp',
    largura: 960,
    altura: 1200,
    titulo: 'Feito para a vaga, não genérico',
    texto: 'Cada análise compara seu currículo com uma vaga real.',
  },
  /** Chip da foto: a nota sobe quando a sugestão é aplicada. */
  nota: {
    inicial: { valor: 64, apoio: 'média' },
    aplicada: { valor: 72, apoio: '+8 · Resultados' },
  },
  antesDepois: {
    antes: curriculoBase.resumo,
    depois: 'Product designer com 3 anos em produtos digitais. Reduzi em 32% o abandono no cadastro de um app.',
    titulo: 'Você decide o que muda',
    texto: 'Veja o antes e o depois de cada trecho e aprove só o que fizer sentido.',
  },
}
