import { useState, type ReactNode } from 'react'
import { Badge } from '../../components/Badge'
import { Grid, type GridGap } from '../../components/Grid'
import { SegmentedControl } from '../../components/SegmentedControl'
import type { ComponenteDoc } from '../tipos'

/** Célula de exemplo: um cartão simples para a grade ficar visível. */
function Caixa({ titulo, children, className }: { titulo: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-4 rounded-ds-md border border-ds-hairline bg-ds-base p-16 ${className ?? ''}`}>
      <span className="text-ds-legenda font-medium text-ds-strong">{titulo}</span>
      {children && <span className="text-ds-legenda text-ds-subtle">{children}</span>}
    </div>
  )
}

/** Linha sem moldura, para os exemplos em que a separação vem do divisor. */
function Linha({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-ds-legenda font-medium text-ds-strong">{titulo}</span>
      <span className="text-ds-legenda text-ds-subtle">{children}</span>
    </div>
  )
}

function Principal() {
  return (
    <Grid variant="3up">
      <Caixa titulo="Palavras-chave">Figma, Pesquisa e Métricas aparecem no currículo.</Caixa>
      <Caixa titulo="Experiências">Duas experiências falam direto com a vaga.</Caixa>
      <Caixa titulo="Formato">Uma página, com seções na ordem esperada.</Caixa>
    </Grid>
  )
}

function Gaps() {
  const [vao, setVao] = useState<GridGap>('md')
  return (
    <div className="flex flex-col gap-20">
      <SegmentedControl
        aria-label="Tamanho do vão"
        size="sm"
        className="self-start"
        value={vao}
        onValueChange={(novo) => setVao(novo as GridGap)}
        options={[
          { value: 'none', label: 'none' },
          { value: 'sm', label: 'sm' },
          { value: 'md', label: 'md' },
          { value: 'lg', label: 'lg' },
        ]}
      />
      <Grid variant="3up" gap={vao}>
        <Caixa titulo="Figma" />
        <Caixa titulo="Pesquisa" />
        <Caixa titulo="Métricas" />
      </Grid>
    </div>
  )
}

function Divisores() {
  const [largura, setLargura] = useState('estreita')
  return (
    <div className="flex flex-col gap-20">
      <SegmentedControl
        aria-label="Largura do contêiner"
        size="sm"
        className="self-start"
        value={largura}
        onValueChange={setLargura}
        options={[
          { value: 'estreita', label: 'Estreita' },
          { value: 'larga', label: 'Larga' },
        ]}
      />
      <div className={largura === 'estreita' ? 'w-full max-w-[320px]' : 'w-full'}>
        <Grid variant="3up" gap="md" mobileDivider>
          <Linha titulo="Análises">3 por dia no plano Grátis.</Linha>
          <Linha titulo="Currículos">Uma versão para cada vaga.</Linha>
          <Linha titulo="Vagas salvas">Volte a elas quando quiser.</Linha>
        </Grid>
      </div>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'grid',
  titulo: 'Grid',
  descricao: 'Grade de layout que abre as colunas conforme a largura do próprio contêiner.',
  grupo: 'Componentes',
  status: ['novo', 'leitor-de-tela'],
  principal: {
    Preview: Principal,
    disposicao: 'livre',
    codigo: `
<Grid variant="3up">
  <Card>Palavras-chave</Card>
  <Card>Experiências</Card>
  <Card>Formato</Card>
</Grid>
`,
  },
  Vitrine: () => (
    <div className="grid w-full max-w-[240px] grid-cols-3 gap-8">
      {[0, 1, 2, 3, 4, 5].map((celula) => (
        <span key={celula} className="h-40 rounded-ds-sm border border-ds-hairline bg-ds-base" />
      ))}
    </div>
  ),
  instalacao: {
    principal: `import { Grid } from '@/ds'`,
    granular: `import { Grid } from '@/ds/components/Grid'`,
  },
  uso: `
import { Card, Grid } from '@/ds'

export function Criterios() {
  return (
    <Grid variant="3up" gap="md">
      <Card>Palavras-chave</Card>
      <Card>Experiências</Card>
      <Card>Formato</Card>
    </Grid>
  )
}
`,
  quandoUsar: [
    'Para dispor cartões, métricas ou blocos de mesmo peso em colunas iguais.',
    'Para um conteúdo principal com uma coluna de apoio ao lado, nas variantes assimétricas.',
    'Quando a mesma grade aparece em lugares de larguras diferentes: página, painel lateral, diálogo.',
  ],
  quandoNaoUsar: [
    'Para dados em linhas e colunas com cabeçalho: use Table.',
    'Para alinhar poucos controles em uma linha: use flex direto ou Toolbar.',
    'Para um mosaico com células de tamanhos variados: use GridBento.',
  ],
  exemplos: [
    {
      titulo: '2up',
      descricao: 'Uma coluna até 480px de contêiner, duas a partir daí.',
      disposicao: 'livre',
      codigo: `
<Grid variant="2up">
  <Card>Currículo original</Card>
  <Card>Versão ajustada</Card>
</Grid>
`,
      Preview: () => (
        <Grid variant="2up">
          <Caixa titulo="Currículo original">Nota 61 de 100 para a vaga.</Caixa>
          <Caixa titulo="Versão ajustada">Nota 86 de 100 para a mesma vaga.</Caixa>
        </Grid>
      ),
    },
    {
      titulo: '3up',
      descricao: 'Uma, duas e três colunas, com trocas em 480px e 720px.',
      disposicao: 'livre',
      codigo: `
<Grid variant="3up">
  <Card>Palavras-chave</Card>
  <Card>Experiências</Card>
  <Card>Formato</Card>
</Grid>
`,
      Preview: () => (
        <Grid variant="3up">
          <Caixa titulo="Palavras-chave">Termos da vaga que aparecem no currículo.</Caixa>
          <Caixa titulo="Experiências">O quanto a trajetória conversa com a vaga.</Caixa>
          <Caixa titulo="Formato">Estrutura, tamanho e ordem das seções.</Caixa>
        </Grid>
      ),
    },
    {
      titulo: '4up',
      descricao: 'Uma, duas e quatro colunas, com trocas em 480px e 760px. Bom para itens curtos.',
      disposicao: 'livre',
      codigo: `
<Grid variant="4up" gap="sm">
  <Card>Figma</Card>
  <Card>Pesquisa</Card>
  <Card>Métricas</Card>
  <Card>Acessibilidade</Card>
</Grid>
`,
      Preview: () => (
        <Grid variant="4up" gap="sm">
          {['Figma', 'Pesquisa', 'Métricas', 'Acessibilidade'].map((palavra) => (
            <Caixa key={palavra} titulo={palavra} />
          ))}
        </Grid>
      ),
    },
    {
      titulo: 'Assimétrico',
      descricao: 'Duas colunas de larguras diferentes: 2-1, 1-2 e 1-3. Empilham abaixo de 480px, na ordem do código.',
      disposicao: 'livre',
      codigo: `
<Grid variant="2-1">
  <Card>Análise da vaga</Card>
  <Card>Resumo</Card>
</Grid>

<Grid variant="1-2">
  <Card>Filtros</Card>
  <Card>Histórico de análises</Card>
</Grid>

<Grid variant="1-3">
  <Card>Seções</Card>
  <Card>Currículo</Card>
</Grid>
`,
      Preview: () => (
        <div className="flex flex-col gap-16">
          <Grid variant="2-1">
            <Caixa titulo="Análise da vaga">Product Designer Pleno · Nubank</Caixa>
            <Caixa titulo="Resumo">
              <Badge variant="success">86/100</Badge>
            </Caixa>
          </Grid>
          <Grid variant="1-2">
            <Caixa titulo="Filtros">Por vaga e por nota.</Caixa>
            <Caixa titulo="Histórico de análises">As análises mais recentes primeiro.</Caixa>
          </Grid>
          <Grid variant="1-3">
            <Caixa titulo="Seções">Resumo, Experiência, Formação.</Caixa>
            <Caixa titulo="Currículo">O conteúdo da seção escolhida.</Caixa>
          </Grid>
        </div>
      ),
    },
    {
      titulo: 'Tamanhos de gap',
      descricao: 'Vãos de 0, 8, 16 e 24px. O padrão é md.',
      disposicao: 'livre',
      codigo: `
const [vao, setVao] = useState<GridGap>('md')

<Grid variant="3up" gap={vao}>
  <Card>Figma</Card>
  <Card>Pesquisa</Card>
  <Card>Métricas</Card>
</Grid>
`,
      Preview: Gaps,
    },
    {
      titulo: 'Divisores no mobile',
      descricao: 'Com mobileDivider, os itens empilhados ganham uma linha fina entre eles. A linha some quando as colunas abrem.',
      disposicao: 'livre',
      codigo: `
<Grid variant="3up" mobileDivider>
  <div>Análises</div>
  <div>Currículos</div>
  <div>Vagas salvas</div>
</Grid>
`,
      Preview: Divisores,
    },
  ],
  secoes: [
    {
      titulo: 'Responsivo por contêiner',
      descricao: 'O Grid mede a própria largura, não a da janela.',
      topicos: [
        {
          titulo: 'Pontos de troca',
          tabela: {
            colunas: ['Variante', 'Abaixo de 480px', 'A partir de 480px', 'Mais largo'],
            linhas: [
              ['2up', '1 coluna', '2 colunas', '2 colunas'],
              ['3up', '1 coluna', '2 colunas', '3 colunas a partir de 720px'],
              ['4up', '1 coluna', '2 colunas', '4 colunas a partir de 760px'],
              ['2-1, 1-2, 1-3', '1 coluna', '2 colunas na proporção', 'Mesma proporção'],
            ],
          },
        },
        {
          titulo: 'Por que contêiner',
          texto:
            'A mesma grade de três cartões cabe em três colunas na página e em uma só dentro de um painel lateral estreito, na mesma janela. Com container query, o Grid acerta nos dois casos sem saber onde foi colocado.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Itens de mesmo peso',
      texto: 'Nas variantes de colunas iguais, os itens devem ter a mesma importância e alturas parecidas. Se um deles é o principal, use uma variante assimétrica.',
    },
    {
      titulo: 'Ordem do código',
      texto: 'Empilhada, a grade segue a ordem do código. Escreva primeiro o que deve aparecer primeiro no celular.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Sem papel próprio',
      texto: 'O Grid é só layout: não acrescenta papel nem nome. A ordem de leitura e do Tab é a ordem do código, igual em qualquer largura.',
    },
    {
      titulo: 'Listas',
      texto: 'Quando os itens formam uma lista, passe as="ul" ou as="ol" e use li nos filhos, para o leitor de tela anunciar a quantidade de itens.',
      codigo: `
<Grid as="ul" variant="3up">
  <li>Figma</li>
  <li>Pesquisa</li>
  <li>Métricas</li>
</Grid>
`,
    },
    {
      titulo: 'Divisores',
      texto: 'As linhas do mobileDivider são bordas, sem conteúdo: não são anunciadas.',
    },
  ],
  api: [
    {
      nome: 'Grid',
      props: [
        { nome: 'variant', tipo: "'2up' | '3up' | '4up' | '2-1' | '1-2' | '1-3'", padrao: "'2up'", descricao: 'Arranjo das colunas quando há largura.' },
        { nome: 'gap', tipo: "'none' | 'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Vão entre os itens: 0, 8, 16 ou 24px.' },
        { nome: 'mobileDivider', tipo: 'boolean', padrao: 'false', descricao: 'Linha fina entre os itens enquanto estão empilhados.' },
        { nome: 'as', tipo: "'div' | 'ul' | 'ol'", padrao: "'div'", descricao: 'Elemento da grade. Use lista quando os itens forem uma lista.' },
        { nome: 'containerClassName', tipo: 'string', descricao: 'Classes do contêiner externo, que mede a largura.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes da grade.' },
        { nome: '...div', tipo: 'HTMLAttributes', descricao: 'Os demais atributos vão para o elemento da grade.' },
      ],
    },
  ],
}
