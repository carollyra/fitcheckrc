/** Conteúdo da seção "Por que o Fitcheck" da Home. */
export const porque = {
  rotulo: 'Por que o Fitcheck',
  titulo: ['Do currículo genérico', 'ao currículo da vaga.'],
  video: {
    webm: '/por-que-video.webm',
    mp4: '/por-que-video.mp4',
    poster: '/por-que-video-poster.webp',
    alt: 'Candidata sorrindo durante uma entrevista de emprego',
  },
  legenda: {
    destaque: 'Chegue na entrevista com o currículo certo.',
    texto: 'O Fitcheck compara seu currículo com a vaga e mostra exatamente o que ajustar, sem inventar nada sobre você.',
  },
  /**
   * `contar` é o número que corre de 0 até o valor quando a linha aparece; `sufixo` vem colado nele.
   * `nuvem` é a classe da cor que aparece atrás do número no hover.
   */
  numeros: [
    { rotulo: 'Em apenas', contar: 10, sufixo: 's', nuvem: 'porque-nuvem-verde', frase: 'você vê sua nota de aderência à vaga' },
    { rotulo: 'Exatamente', valor: '0', nuvem: 'porque-nuvem-lilas', frase: 'invenções no seu currículo' },
    { rotulo: 'Para começar', valor: 'R$ 0', nuvem: 'porque-nuvem-pessego', frase: 'sem cartão de crédito' },
  ] satisfies NumeroPorque[],
}

export type NumeroPorque = { rotulo: string; frase: string; nuvem: string } & (
  | { contar: number; sufixo: string }
  | { valor: string }
)
