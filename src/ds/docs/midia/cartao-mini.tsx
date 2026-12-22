import { useState } from 'react'
import { Button } from '../../components/Button'
import { CartaoMini, type CartaoMiniCor } from '../../components/CartaoMini'
import type { ComponenteDoc } from '../tipos'

const FOTO = '/avatares/julia.webp'
const fileira = 'flex w-full flex-wrap items-center justify-center gap-16'

const CORES: CartaoMiniCor[] = ['branco', 'rose', 'vinho', 'vinho-escuro']
const NOMES: Record<CartaoMiniCor, string> = { branco: 'branco', rose: 'rosé', vinho: 'vinho', 'vinho-escuro': 'vinho escuro' }
const escura = (cor: CartaoMiniCor) => cor === 'vinho' || cor === 'vinho-escuro'

const VIZINHOS = [
  { titulo: 'Product Designer', tags: ['Figma', 'Pesquisa'] },
  { titulo: 'UX Researcher', tags: ['Pesquisa', 'Métricas'] },
  { titulo: 'Designer de Produto', tags: ['Acessibilidade'] },
]

function Vizinhanca() {
  const [cores, setCores] = useState<CartaoMiniCor[]>(['vinho', 'branco', 'vinho-escuro'])
  const trocar = (indice: number) => setCores((atuais) => atuais.map((cor, posicao) => (posicao === indice ? CORES[(CORES.indexOf(cor) + 1) % CORES.length] : cor)))
  const repetida = cores.findIndex((cor, indice) => indice > 0 && escura(cor) && escura(cores[indice - 1]))

  return (
    <div className="flex w-full flex-col items-center gap-16">
      <ul role="list" className={fileira}>
        {VIZINHOS.map((vaga, indice) => (
          <li key={vaga.titulo} className="flex flex-col items-center gap-8">
            <CartaoMini kind="vaga" title={vaga.titulo} tags={vaga.tags} color={cores[indice]} />
            <Button size="sm" variant="tertiary" onClick={() => trocar(indice)} aria-label={`Trocar a cor do cartão ${indice + 1}, hoje ${NOMES[cores[indice]]}`}>
              Trocar cor
            </Button>
          </li>
        ))}
      </ul>
      <p
        role="status"
        className={
          repetida > 0
            ? 'rounded-ds-sm border border-ds-alerta-borda bg-ds-alerta-tint px-12 py-6 text-ds-legenda text-ds-alerta-texto'
            : 'rounded-ds-sm border border-ds-sucesso-borda bg-ds-sucesso-tint px-12 py-6 text-ds-legenda text-ds-sucesso-texto'
        }
      >
        {repetida > 0
          ? `Os cartões ${repetida} e ${repetida + 1} são escuros lado a lado. Troque um deles.`
          : 'Regra respeitada: nenhum cartão escuro ao lado de outro.'}
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'cartao-mini',
  titulo: 'Cartões da landing',
  descricao: 'Cartões pequenos e planos que mostram uma vaga, uma nota de aderência ou um currículo.',
  grupo: 'Mídia',
  status: ['estavel'],
  principal: {
    Preview: () => (
      <div className={fileira}>
        <CartaoMini kind="vaga" title="Product Designer Pleno" tags={['Figma', 'Pesquisa']} color="vinho" />
        <CartaoMini kind="curriculo" name="Júlia Andrade" role="Product Designer" photo={FOTO} />
        <CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="vinho-escuro" />
      </div>
    ),
    codigo: `
<CartaoMini kind="vaga" title="Product Designer Pleno" tags={['Figma', 'Pesquisa']} color="vinho" />
<CartaoMini kind="curriculo" name="Júlia Andrade" role="Product Designer" photo="/avatares/julia.webp" />
<CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="vinho-escuro" />
`,
  },
  Vitrine: () => <CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="vinho-escuro" />,
  instalacao: {
    principal: `import { CartaoMini } from '@/ds'`,
    granular: `import { CartaoMini } from '@/ds/components/CartaoMini'`,
  },
  uso: `
import { CartaoMini } from '@/ds'

export function Nota() {
  return <CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="vinho-escuro" />
}
`,
  quandoUsar: [
    'Em composições da landing com muitos cartões: a roda de cartões, faixas e nuvens.',
    'Para sugerir o que o produto faz (vaga, currículo, nota) sem mostrar a tela de verdade.',
  ],
  quandoNaoUsar: [
    'Como peça principal de uma seção: use o Cartão-currículo 3D.',
    'Para conteúdo que a pessoa precisa ler ou clicar: use Card. Estes cartões são ilustração.',
    'Dentro do produto, para mostrar a nota real de uma análise: use ScoreRing.',
  ],
  exemplos: [
    {
      titulo: 'Tipos',
      descricao: 'Três conteúdos: vaga (título e palavras-chave), currículo (foto, nome, cargo e linhas) e nota (número de 0 a 100 e legenda).',
      codigo: `
<CartaoMini kind="vaga" title="Product Designer Pleno" tags={['Figma', 'Pesquisa']} />
<CartaoMini kind="curriculo" name="Júlia Andrade" role="Product Designer" photo="/avatares/julia.webp" />
<CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" />
`,
      Preview: () => (
        <div className={fileira}>
          <CartaoMini kind="vaga" title="Product Designer Pleno" tags={['Figma', 'Pesquisa']} />
          <CartaoMini kind="curriculo" name="Júlia Andrade" role="Product Designer" photo={FOTO} />
          <CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" />
        </div>
      ),
    },
    {
      titulo: 'Cores',
      descricao: 'Uma família só, em quatro tons: branco, rosé claro, vinho e vinho escuro. O currículo só usa os claros: em vinho ou vinho escuro ele volta ao branco.',
      codigo: `
<CartaoMini kind="vaga" title="UX Researcher" tags={['Pesquisa', 'Métricas']} color="branco" />
<CartaoMini kind="vaga" title="UX Researcher" tags={['Pesquisa', 'Métricas']} color="rose" />
<CartaoMini kind="vaga" title="UX Researcher" tags={['Pesquisa', 'Métricas']} color="vinho" />
<CartaoMini kind="vaga" title="UX Researcher" tags={['Pesquisa', 'Métricas']} color="vinho-escuro" />
`,
      Preview: () => (
        <div className={fileira}>
          {CORES.map((cor) => (
            <CartaoMini key={cor} kind="vaga" title="UX Researcher" tags={['Pesquisa', 'Métricas']} color={cor} />
          ))}
        </div>
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'sm tem 192×126px e é o da roda de cartões. md tem 248×164px e serve para faixas.',
      codigo: `
<CartaoMini size="sm" kind="nota" score={86} caption="Aderência depois do ajuste" color="vinho" />
<CartaoMini size="md" kind="nota" score={86} caption="Aderência depois do ajuste" color="vinho" />
`,
      Preview: () => (
        <div className={fileira}>
          <CartaoMini size="sm" kind="nota" score={86} caption="Aderência depois do ajuste" color="vinho" />
          <CartaoMini size="md" kind="nota" score={86} caption="Aderência depois do ajuste" color="vinho" />
        </div>
      ),
    },
    {
      titulo: 'Nota e tags',
      descricao: 'O número da nota usa a cor do texto do cartão: tinta nos claros, branco nos escuros. Nos claros a tag é rosada com texto e ponto vinho; nos escuros, translúcida com ponto rosé.',
      codigo: `
<CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="branco" />
<CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="vinho-escuro" />
<CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="rose" />
<CartaoMini kind="vaga" title="Product Designer Pleno" tags={['Figma', 'Acessibilidade']} color="vinho" />
`,
      Preview: () => (
        <div className={fileira}>
          <CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="branco" />
          <CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="vinho-escuro" />
          <CartaoMini kind="nota" score={86} caption="Product Designer Pleno · Nubank" color="rose" />
          <CartaoMini kind="vaga" title="Product Designer Pleno" tags={['Figma', 'Acessibilidade']} color="vinho" />
        </div>
      ),
    },
    {
      titulo: 'Regra de vizinhança',
      descricao: 'Nunca dois cartões escuros lado a lado: vinho e vinho escuro juntos viram uma mancha só. Troque as cores para ver a regra avisar.',
      disposicao: 'livre',
      codigo: `
// Certo: sempre um cartão claro entre dois escuros
<CartaoMini kind="vaga" title="Product Designer" tags={['Figma', 'Pesquisa']} color="vinho" />
<CartaoMini kind="vaga" title="UX Researcher" tags={['Pesquisa', 'Métricas']} color="branco" />
<CartaoMini kind="vaga" title="Designer de Produto" tags={['Acessibilidade']} color="vinho-escuro" />
`,
      Preview: Vizinhanca,
    },
  ],
  diretrizes: [
    {
      titulo: 'Vizinhança',
      lista: [
        'Dois cartões escuros nunca ficam lado a lado.',
        'A proporção de um conjunto fica perto de 40% branco, 25% rosé, 20% vinho e 15% vinho escuro.',
        'Branco pode repetir, mas uma fileira só de branco perde o ritmo. Intercale com rosé.',
      ],
    },
    {
      titulo: 'Uma família só',
      texto: 'Os cartões usam só os quatro tons do vinho. Mostarda, marinho e musgo ficam para os status do design system.',
    },
    {
      titulo: 'Textos curtos',
      texto: 'O título da vaga não quebra de linha: mantenha-o curto, como "Product Designer Pleno". Duas tags curtas cabem numa linha; mais que isso, quebram para a linha de baixo.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Ilustração',
      texto: 'Os cartões são conteúdo de apoio. Numa composição decorativa, como a roda de cartões, esconda o conjunto com aria-hidden e descreva a ideia no texto da seção.',
    },
    {
      titulo: 'Quando o texto importa',
      texto: 'Fora de composições decorativas, o texto do cartão é lido na ordem: rótulo, título e tags, ou rótulo, nota e legenda. A foto do currículo tem alt vazio, porque o nome já está escrito ao lado.',
    },
    {
      titulo: 'Contraste',
      texto: 'O texto principal e o secundário passam de 4,5:1 nos quatro tons.',
    },
    {
      titulo: 'Sem interação',
      texto: 'O cartão não tem foco nem clique. Se ele precisar levar a algum lugar, envolva-o num link com nome próprio.',
    },
  ],
  api: [
    {
      nome: 'CartaoMini',
      descricao: 'As props de conteúdo mudam conforme kind.',
      props: [
        { nome: 'kind', tipo: "'vaga' | 'nota' | 'curriculo'", obrigatoria: true, descricao: 'Tipo de conteúdo.' },
        { nome: 'color', tipo: "'branco' | 'rose' | 'vinho' | 'vinho-escuro'", padrao: "'branco'", descricao: 'Tom do cartão. O currículo só usa branco ou rosé.' },
        { nome: 'size', tipo: "'sm' | 'md'", padrao: "'sm'", descricao: '192×126px ou 248×164px.' },
        { nome: 'title', tipo: 'string', descricao: 'Só em vaga: o título da vaga.' },
        { nome: 'tags', tipo: 'string[]', descricao: 'Só em vaga: as palavras-chave.' },
        { nome: 'score', tipo: 'number', descricao: 'Só em nota: a nota de 0 a 100.' },
        { nome: 'caption', tipo: 'string', descricao: 'Só em nota: a legenda abaixo do número.' },
        { nome: 'name', tipo: 'string', descricao: 'Só em currículo: o nome da pessoa.' },
        { nome: 'role', tipo: 'string', descricao: 'Só em currículo: o cargo.' },
        { nome: 'photo', tipo: 'string', descricao: 'Só em currículo: endereço da foto.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do cartão.' },
        { nome: 'style', tipo: 'CSSProperties', descricao: 'Estilo em linha, para posicionar em composições.' },
        { nome: 'ref', tipo: 'Ref<HTMLDivElement>', descricao: 'Referência ao elemento do cartão.' },
      ],
    },
  ],
}
