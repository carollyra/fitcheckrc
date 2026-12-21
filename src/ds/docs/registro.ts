import { paginas as acoes } from './paginas/acoes'
import { paginas as acoesExtras } from './paginas/acoes-extras'
import { paginas as conteudo } from './paginas/conteudo'
import { paginas as exibicao } from './paginas/exibicao'
import { paginas as feedback } from './paginas/feedback'
import { paginas as fundos } from './paginas/fundos'
import { paginas as ilustracoes } from './paginas/ilustracoes'
import { paginas as inverno } from './paginas/inverno'
import { paginas as landingBase } from './paginas/landing-base'
import { paginas as landingHero } from './paginas/landing-hero'
import { paginas as landingDores } from './paginas/landing-dores'
import { paginas as landingRolagem } from './paginas/landing-rolagem'
import { paginas as landingAjuste } from './paginas/landing-ajuste'
import { paginas as landingRecursos } from './paginas/landing-recursos'
import { paginas as landingPlanos } from './paginas/landing-planos'
import { paginas as midia } from './paginas/midia'
import { paginas as formularios } from './paginas/formularios'
import { paginas as fundamentos } from './paginas/fundamentos'
import { paginas as navegacao } from './paginas/navegacao'
import { paginas as patterns } from './paginas/patterns'
import type { GrupoDoc, PaginaDoc } from './tipos'

/** Todas as páginas, na ordem em que aparecem na barra lateral. */
export const paginas: PaginaDoc[] = [
  ...fundamentos,
  ...acoes,
  ...acoesExtras,
  ...formularios,
  ...exibicao,
  ...navegacao,
  ...feedback,
  ...conteudo,
  ...patterns,
  ...inverno,
  ...landingBase,
  ...landingHero,
  ...landingDores,
  ...landingRolagem,
  ...landingAjuste,
  ...landingRecursos,
  ...landingPlanos,
  ...fundos,
  ...ilustracoes,
  ...midia,
]

export const grupos: GrupoDoc[] = ['Fundamentos', 'Componentes', 'Patterns', 'Ilustrações e mídia']

export type SecaoMenu = { titulo?: string; paginas: PaginaDoc[] }

/** Páginas de um grupo, separadas pelas seções (Ações, Formulários…) quando houver. */
export function secoesDoGrupo(grupo: GrupoDoc, lista: PaginaDoc[] = paginas): SecaoMenu[] {
  const secoes: SecaoMenu[] = []
  for (const pagina of lista) {
    if (pagina.grupo !== grupo) continue
    const atual = secoes.find((secao) => secao.titulo === pagina.secao)
    if (atual) atual.paginas.push(pagina)
    else secoes.push({ titulo: pagina.secao, paginas: [pagina] })
  }
  return secoes
}
