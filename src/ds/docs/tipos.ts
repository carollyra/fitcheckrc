import type { ComponentType } from 'react'

export type GrupoDoc = 'Geral' | 'Componentes' | 'Blocos' | 'Mídia'

/** Selos pequenos ao lado do título da página. */
export type StatusDoc = 'estavel' | 'novo' | 'teclado' | 'leitor-de-tela' | 'movimento-reduzido'

/** Uma página da documentação. */
export type PaginaDoc = {
  slug: string
  titulo: string
  grupo: GrupoDoc
  descricao: string
  status?: StatusDoc[]
  /** Demonstração pequena para a vitrine da página Início. */
  Vitrine?: ComponentType
  Conteudo: ComponentType
}

/** Linha da tabela de props. */
export type PropDoc = { nome: string; tipo: string; padrao?: string; descricao: string; obrigatoria?: boolean }

/** Um exemplo: preview em cima e código embaixo, na mesma moldura. */
export type ExemploDoc = {
  titulo: string
  descricao?: string
  codigo: string
  Preview: ComponentType
  /** `centro` (padrão) centraliza o conteúdo; `livre` deixa ocupar a largura toda. */
  disposicao?: 'centro' | 'livre'
}

/** Um tópico de texto: parágrafos, lista, tabela e código, todos opcionais. */
export type TopicoDoc = {
  titulo: string
  texto?: string | string[]
  lista?: string[]
  tabela?: { colunas: string[]; linhas: string[][] }
  codigo?: string
}

/** Uma parte da API. Componentes compostos têm uma por subparte (Popover.Root, Popover.Trigger…). */
export type ParteApi = {
  nome: string
  descricao?: string
  /** Vazio quando a parte só repassa os atributos HTML padrão. */
  props: PropDoc[]
}

/**
 * Documentação de um componente, bloco ou peça de mídia. Toda página sai deste mesmo formato,
 * então o esqueleto é idêntico: preview, instalação, uso, quando usar, exemplos, diretrizes,
 * acessibilidade e referência da API.
 */
export type ComponenteDoc = {
  slug: string
  titulo: string
  descricao: string
  grupo: 'Componentes' | 'Blocos' | 'Mídia'
  status?: StatusDoc[]
  principal: { codigo: string; Preview: ComponentType; disposicao?: 'centro' | 'livre' }
  /** Demonstração menor para a vitrine da página Início. Sem ela, a vitrine usa o preview principal. */
  Vitrine?: ComponentType
  instalacao: { principal: string; granular: string }
  uso: string
  quandoUsar: string[]
  quandoNaoUsar: string[]
  exemplos: ExemploDoc[]
  /** Seções próprias do componente, entre os exemplos e as diretrizes (ex.: "Popover x Tooltip"). */
  secoes?: { titulo: string; descricao?: string; topicos: TopicoDoc[] }[]
  diretrizes?: TopicoDoc[]
  acessibilidade: TopicoDoc[]
  api: ParteApi[]
}
