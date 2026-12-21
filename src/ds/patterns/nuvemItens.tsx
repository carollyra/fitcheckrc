import type { ReactNode } from 'react'
import { TagEtiqueta } from '../components/TagEtiqueta'
import { MiniArquivo, MiniChipAcao, MiniContagem, MiniCurriculo, MiniNota, MiniVaga, type MiniCurriculoFinish } from './NuvemMiniaturas'

/** Um objeto da nuvem. `width` e `height` são a medida nominal em px, usada para distribuir sem sobrepor o centro. */
export type NuvemItem = {
  id: string
  width: number
  height: number
  node: ReactNode
}

const curriculo = (id: string, finish: MiniCurriculoFinish, docId: string, score: number): NuvemItem => ({
  id,
  width: 112,
  height: 160,
  node: <MiniCurriculo finish={finish} docId={docId} score={score} />,
})

const vaga = (id: string, title: string, detail: string): NuvemItem => ({ id, width: 160, height: 84, node: <MiniVaga title={title} detail={detail} /> })

const tag = (id: string, state: 'acesa' | 'parcial' | 'sugerida', texto: string, width: number): NuvemItem => ({
  id,
  width,
  height: 32,
  node: (
    <TagEtiqueta state={state} size="lg" className="shadow-ds-1">
      {texto}
    </TagEtiqueta>
  ),
})

const nota = (id: string, value: number): NuvemItem => ({ id, width: 62, height: 62, node: <MiniNota value={value} /> })
const chip = (id: string, texto: string, width: number): NuvemItem => ({ id, width, height: 28, node: <MiniChipAcao>{texto}</MiniChipAcao> })
const arquivo = (id: string, name: string): NuvemItem => ({ id, width: 168, height: 36, node: <MiniArquivo name={name} /> })
const contagem = (id: string, texto: string, width: number): NuvemItem => ({ id, width, height: 24, node: <MiniContagem>{texto}</MiniContagem> })

/**
 * Lista padrão da nuvem: 36 objetos do universo da análise. A ordem intercala os tipos, para
 * qualquer corte (12, 20 ou 36) continuar variado. Maioria neutra; o espectro entra em poucos.
 */
export const itensDaNuvem: NuvemItem[] = [
  curriculo('cv-claro-1', 'claro', 'CV-0427', 86),
  tag('tag-figma', 'acesa', 'Figma', 84),
  vaga('vaga-pd', 'Product Designer', 'Pleno · Remoto'),
  nota('nota-92', 92),
  curriculo('cv-escuro-1', 'escuro', 'CV-0431', 82),
  chip('chip-metricas', "ajustando 'métricas'", 196),
  tag('tag-acessibilidade', 'sugerida', '+ Acessibilidade', 150),
  arquivo('arquivo-v3', 'curriculo-v3.pdf'),
  curriculo('cv-blueprint-1', 'blueprint', 'CV-0502', 88),
  contagem('contagem-6', '6/6 palavras', 110),
  tag('tag-metricas', 'parcial', 'Métricas', 100),
  vaga('vaga-uxw', 'UX Writer', 'Júnior · Híbrido'),
  curriculo('cv-espectro', 'espectro', 'CV-0519', 92),
  nota('nota-86', 86),
  vaga('vaga-dados', 'Analista de Dados', 'Pleno · São Paulo'),
  tag('tag-pesquisa', 'acesa', 'Pesquisa', 100),
  curriculo('cv-vidro', 'vidro', 'CV-0533', 84),
  chip('chip-resumo', 'reescrevendo o resumo', 196),
  arquivo('arquivo-v2', 'curriculo-v2.pdf'),
  tag('tag-prototipacao', 'parcial', 'Prototipação', 128),
  curriculo('cv-claro-2', 'claro', 'CV-0548', 78),
  vaga('vaga-pm', 'Gerente de Produto', 'Sênior · Remoto'),
  contagem('contagem-4', '4/6 palavras', 110),
  nota('nota-74', 74),
  tag('tag-ds', 'acesa', 'Design system', 132),
  curriculo('cv-escuro-2', 'escuro', 'CV-0560', 90),
  vaga('vaga-front', 'Pessoa Desenvolvedora Front-end', 'Pleno · Híbrido'),
  tag('tag-dados', 'sugerida', '+ Dados', 92),
  arquivo('arquivo-v1', 'curriculo-v1.pdf'),
  curriculo('cv-blueprint-2', 'blueprint', 'CV-0574', 80),
  chip('chip-tag', "incluindo 'pesquisa'", 196),
  tag('tag-testes', 'parcial', 'Testes A/B', 112),
  vaga('vaga-cs', 'Analista de Sucesso do Cliente', 'Júnior · Remoto'),
  contagem('contagem-v', 'versão 3', 84),
  curriculo('cv-claro-3', 'claro', 'CV-0588', 86),
  vaga('vaga-mkt', 'Analista de Marketing', 'Pleno · Curitiba'),
]
