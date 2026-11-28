import type { Icon } from 'iconsax-react'
import { Add, ArrowSwapVertical, Edit2 } from 'iconsax-react'

export type IdMudanca = 'figma' | 'resumo' | 'experiencia'
export type StatusSugestao = 'padrao' | 'aplicado' | 'descartado'
export type ModoFolha = 'original' | 'editado'

export type ItemCurriculo = { titulo: string; descricao: string }

export const curriculoBase = {
  arquivo: 'curriculo-ana-souza.pdf',
  nome: 'Ana Souza',
  contato: 'Product Designer · São Paulo · ana@email.com',
  resumo:
    'Designer com 3 anos de experiência em produtos digitais, focada em pesquisa e interfaces acessíveis.',
  experiencias: [
    {
      titulo: 'Product Designer · Agência Lume · 2022–atual',
      descricao: 'Redesenhei o app de agendamento, reduzindo o abandono no cadastro.',
    },
    {
      titulo: 'UX Designer · Studio Vela · 2020–2022',
      descricao: 'Conduzi pesquisas com 40 usuários e criei o design system do produto.',
    },
  ] satisfies ItemCurriculo[],
  formacao: [
    {
      titulo: 'Design Gráfico · Universidade Federal · 2017–2021',
      descricao: 'Bacharelado com foco em interfaces digitais.',
    },
  ] satisfies ItemCurriculo[],
  habilidades: 'Pesquisa com usuários · Prototipação · Design system',
}

/** Conteúdo novo que entra na folha quando cada sugestão é aplicada. */
export const conteudoMudancas = {
  resumo:
    'Designer com 3 anos em produtos digitais. Conduzi pesquisas com 40 usuários e criei o design system de um produto.',
  figma: 'Figma',
}

export type Sugestao = {
  id: IdMudanca
  icone: Icon
  tom: 'mint' | 'primary' | 'peach'
  titulo: string
  descricao: string
}

export const sugestoes: Sugestao[] = [
  {
    id: 'figma',
    icone: Add,
    tom: 'mint',
    titulo: 'Adicionar Figma',
    descricao: 'Você usou em 3 projetos, mas não está no currículo',
  },
  {
    id: 'resumo',
    icone: Edit2,
    tom: 'primary',
    titulo: 'Reescrever resumo',
    descricao: 'Destaque resultados com números, como a vaga pede',
  },
  {
    id: 'experiencia',
    icone: ArrowSwapVertical,
    tom: 'peach',
    titulo: 'Subir Experiência',
    descricao: 'É seu ponto mais forte para essa vaga',
  },
]

export const statusInicial: Record<IdMudanca, StatusSugestao> = {
  figma: 'aplicado',
  resumo: 'padrao',
  experiencia: 'padrao',
}
