import type { Icon } from 'iconsax-react'
import { EmptyWalletTick, Flash, Folder2, ShieldTick } from 'iconsax-react'

export type NumeroPorque = {
  rotulo: string
  icone: Icon
  valor: string
  unidade: string
  /** "R$" vem antes do número; as outras unidades, depois. */
  unidadeAntes?: boolean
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
      rotulo: '01 · Velocidade',
      icone: Flash,
      valor: '10',
      unidade: 's',
      leitura: '10 segundos',
      legenda: 'para ver sua nota de aderência à vaga.',
    },
    {
      rotulo: '02 · Verdade',
      icone: ShieldTick,
      valor: '0',
      unidade: 'invenções',
      leitura: '0 invenções',
      legenda: 'no seu currículo. Só reescreve o que você já fez.',
    },
    {
      rotulo: '03 · Organização',
      icone: Folder2,
      valor: '1',
      unidade: 'pasta',
      leitura: '1 pasta',
      legenda: 'por vaga, com a nota e a versão do currículo salvas.',
    },
    {
      rotulo: '04 · Sem cartão',
      icone: EmptyWalletTick,
      valor: '0',
      unidade: 'R$',
      unidadeAntes: true,
      leitura: 'R$ 0',
      legenda: 'para começar, sem cartão de crédito.',
    },
  ] satisfies NumeroPorque[],
  foto: {
    src: '/por-que-foto.webp',
    largura: 1000,
    altura: 1000,
    alt: 'Profissional sorrindo enquanto lê o currículo no escritório',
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
