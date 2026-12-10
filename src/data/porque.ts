import type { Icon } from 'iconsax-react'
import { EmptyWalletTick, Flash, Folder2, ShieldTick } from 'iconsax-react'

export type NumeroPorque = {
  icone: Icon
  valor: string
  unidade: string
  /** "R$" vem antes do número; as outras unidades, depois. */
  unidadeAntes?: boolean
  /** No desktop a legenda fica em uma linha só, avançando um pouco sobre o respiro do card. */
  legendaEmUmaLinha?: boolean
  /** Como o número é lido pelo leitor de tela. */
  leitura: string
  legenda: string
}

/** Conteúdo da seção "Por que o Fitcheck" da Home. */
export const porque = {
  rotulo: 'Por que o Fitcheck',
  titulo: ['Do currículo genérico', 'ao currículo da vaga.'],
  numeros: [
    {
      icone: Flash,
      valor: '10',
      unidade: 's',
      leitura: '10 segundos',
      legenda: 'para ver sua nota de aderência à vaga.',
    },
    {
      icone: ShieldTick,
      valor: '0',
      unidade: 'invenções',
      leitura: '0 invenções',
      legenda: 'no seu currículo. Só reescreve o que você já fez.',
    },
    {
      icone: Folder2,
      valor: '1',
      unidade: 'pasta',
      leitura: '1 pasta',
      legenda: 'por vaga, com a nota e a versão do currículo salvas.',
    },
    {
      icone: EmptyWalletTick,
      valor: '0',
      unidade: 'R$',
      unidadeAntes: true,
      legendaEmUmaLinha: true,
      leitura: 'R$ 0',
      legenda: 'para começar, sem cartão de crédito.',
    },
  ] satisfies NumeroPorque[],
  foto: {
    src: '/por-que-foto.webp',
    alt: 'Mulher sorrindo enquanto lê o currículo impresso, sentada à mesa de casa com o notebook ao lado',
  },
  ajustes: {
    titulo: 'Ajustes aplicados',
    verTodos: 'Ver todos',
    itens: [
      { titulo: 'Adicionar Figma', local: 'Habilidades · agora', pontos: 3 },
      { titulo: 'Reescrever resumo', local: 'Resumo · agora', pontos: 3 },
      { titulo: 'Destacar resultados', local: 'Experiência · agora', pontos: 2 },
    ],
  },
}
