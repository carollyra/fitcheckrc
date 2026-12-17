import type { ComponentType } from 'react'

export type GrupoDoc = 'Fundamentos' | 'Componentes' | 'Patterns' | 'Ilustrações e mídia'

/** Uma página da documentação. `secao` agrupa os componentes na barra lateral (Ações, Formulários…). */
export type PaginaDoc = {
  slug: string
  titulo: string
  grupo: GrupoDoc
  secao?: string
  descricao: string
  Conteudo: ComponentType
}

/** Linha da tabela de props. */
export type PropDoc = { nome: string; tipo: string; padrao?: string; descricao: string; obrigatoria?: boolean }
