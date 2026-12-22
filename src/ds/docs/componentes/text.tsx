import { Text, type TextVariant } from '../../components/Text'
import type { ComponenteDoc } from '../tipos'

const escala: Array<{ variante: TextVariant; amostra: string }> = [
  { variante: 'gigante', amostra: '86/100' },
  { variante: 'hero', amostra: 'Seu currículo, na linguagem da vaga' },
  { variante: 'secao', amostra: 'Como funciona' },
  { variante: 'subtitulo', amostra: 'Uma versão por vaga' },
  { variante: 'titulo-card', amostra: 'Product Designer Pleno · Nubank' },
  { variante: 'texto-grande', amostra: 'A nota compara o que a vaga pede com o que aparece no seu currículo.' },
  { variante: 'corpo', amostra: 'Seu currículo já tem Figma, Pesquisa e Métricas.' },
  { variante: 'legenda', amostra: 'Falta mostrar Acessibilidade.' },
  { variante: 'pequeno', amostra: 'Versão 3, ajustada para esta vaga' },
  { variante: 'rotulo', amostra: 'Nota de aderência' },
]

export const doc: ComponenteDoc = {
  slug: 'text',
  titulo: 'Text',
  descricao: 'Texto com a escala tipográfica do Fitcheck, com aparência e elemento HTML escolhidos em separado.',
  grupo: 'Componentes',
  status: ['novo', 'leitor-de-tela'],
  principal: {
    Preview: () => (
      <div className="flex max-w-[460px] flex-col gap-8">
        <Text variant="rotulo">Nota de aderência</Text>
        <Text variant="titulo-card" as="h3">
          Product Designer Pleno · Nubank
        </Text>
        <Text tone="subtle">Seu currículo já tem Figma, Pesquisa e Métricas. Falta mostrar Acessibilidade.</Text>
      </div>
    ),
    codigo: `
<Text variant="rotulo">Nota de aderência</Text>
<Text variant="titulo-card" as="h3">Product Designer Pleno · Nubank</Text>
<Text tone="subtle">Seu currículo já tem Figma, Pesquisa e Métricas. Falta mostrar Acessibilidade.</Text>
`,
  },
  Vitrine: () => (
    <div className="flex flex-col gap-4">
      <Text variant="rotulo">Nota de aderência</Text>
      <Text variant="titulo-card" as="span">
        86/100
      </Text>
      <Text variant="legenda" tone="subtle">
        Product Designer Pleno
      </Text>
    </div>
  ),
  instalacao: {
    principal: `import { Text } from '@/ds'`,
    granular: `import { Text } from '@/ds/components/Text'`,
  },
  uso: `
import { Text } from '@/ds'

export function TituloDaSecao() {
  return (
    <Text variant="secao" as="h2">
      Como funciona
    </Text>
  )
}
`,
  quandoUsar: [
    'Para qualquer título, parágrafo ou legenda, em vez de montar as classes de tipografia à mão.',
    'Quando a aparência do texto não combina com o nível do título: um h2 com cara de subtítulo.',
    'Para cortar um texto longo em uma ou mais linhas, com reticências.',
  ],
  quandoNaoUsar: [
    'Para o rótulo de um campo de formulário: use Label.',
    'Para um texto que navega: use Link.',
    'Para status curtos com fundo: use Badge.',
  ],
  exemplos: [
    {
      titulo: 'Variantes',
      descricao: 'Os dez degraus da escala. gigante, hero, secao e subtitulo encolhem no celular.',
      disposicao: 'livre',
      codigo: `
<Text variant="gigante">86/100</Text>
<Text variant="hero">Seu currículo, na linguagem da vaga</Text>
<Text variant="secao">Como funciona</Text>
<Text variant="subtitulo">Uma versão por vaga</Text>
<Text variant="titulo-card">Product Designer Pleno · Nubank</Text>
<Text variant="texto-grande">A nota compara o que a vaga pede com o que aparece no seu currículo.</Text>
<Text variant="corpo">Seu currículo já tem Figma, Pesquisa e Métricas.</Text>
<Text variant="legenda">Falta mostrar Acessibilidade.</Text>
<Text variant="pequeno">Versão 3, ajustada para esta vaga</Text>
<Text variant="rotulo">Nota de aderência</Text>
`,
      Preview: () => (
        <div className="flex min-w-0 flex-col gap-20">
          {escala.map(({ variante, amostra }) => (
            <div key={variante} className="flex min-w-0 flex-col gap-4 @tela-md:flex-row @tela-md:items-baseline @tela-md:gap-24">
              <span className="w-[104px] shrink-0 text-ds-pequeno text-ds-subtle">{variante}</span>
              <Text variant={variante} className="min-w-0 [overflow-wrap:anywhere]">
                {amostra}
              </Text>
            </div>
          ))}
        </div>
      ),
    },
    {
      titulo: 'Tons',
      descricao: 'A cor vem do papel do texto. Sem tone, títulos saem em strong e texto corrido em default.',
      codigo: `
<Text tone="strong">strong: o que precisa ser lido primeiro</Text>
<Text tone="default">default: texto corrido</Text>
<Text tone="subtle">subtle: apoio e legendas</Text>
<Text tone="inactive">inactive: segunda linha de título</Text>
<Text tone="link">link: texto que leva a algum lugar</Text>
<Text tone="info">info: contexto</Text>
<Text tone="sucesso">sucesso: palavra-chave encontrada</Text>
<Text tone="alerta">alerta: vale revisar</Text>
<Text tone="erro">erro: palavra-chave faltando</Text>
`,
      Preview: () => (
        <div className="flex flex-col gap-6">
          <Text tone="strong">strong: o que precisa ser lido primeiro</Text>
          <Text tone="default">default: texto corrido</Text>
          <Text tone="subtle">subtle: apoio e legendas</Text>
          <Text tone="inactive">inactive: segunda linha de título</Text>
          <Text tone="link">link: texto que leva a algum lugar</Text>
          <Text tone="info">info: contexto</Text>
          <Text tone="sucesso">sucesso: palavra-chave encontrada</Text>
          <Text tone="alerta">alerta: vale revisar</Text>
          <Text tone="erro">erro: palavra-chave faltando</Text>
        </div>
      ),
    },
    {
      titulo: 'Peso',
      descricao: 'Cada variante já tem o seu peso. weight troca só quando o contexto pede.',
      codigo: `
<Text weight="regular">Nota de aderência: 86/100</Text>
<Text weight="medium">Nota de aderência: 86/100</Text>
<Text weight="semibold">Nota de aderência: 86/100</Text>
`,
      Preview: () => (
        <div className="flex flex-col gap-6">
          <Text weight="regular">Nota de aderência: 86/100</Text>
          <Text weight="medium">Nota de aderência: 86/100</Text>
          <Text weight="semibold">Nota de aderência: 86/100</Text>
        </div>
      ),
    },
    {
      titulo: 'Truncate',
      descricao: 'truncate corta em uma linha. Com um número, corta nessa quantidade de linhas.',
      codigo: `
<Text truncate weight="medium">Product Designer Pleno · Nubank · São Paulo, híbrido, três dias por semana</Text>
<Text truncate={2} variant="legenda" tone="subtle">
  A nota compara o que a vaga pede com o que aparece no seu currículo. Junto com ela, a análise
  mostra as palavras-chave da vaga que você já tem e as que faltam.
</Text>
`,
      Preview: () => (
        <div className="flex w-full max-w-[300px] flex-col gap-8 rounded-ds-md border border-ds-hairline bg-ds-base p-16">
          <Text truncate weight="medium" tone="strong">
            Product Designer Pleno · Nubank · São Paulo, híbrido, três dias por semana
          </Text>
          <Text truncate={2} variant="legenda" tone="subtle">
            A nota compara o que a vaga pede com o que aparece no seu currículo. Junto com ela, a análise mostra as palavras-chave da vaga que você já tem e
            as que faltam.
          </Text>
        </div>
      ),
    },
    {
      titulo: 'Segunda linha em inactive',
      descricao: 'O título em duas vozes da marca: a segunda parte em cinza quente. O trecho de dentro usa variant="herdar" para manter o tamanho do título.',
      codigo: `
<Text variant="subtitulo" as="h2">
  Uma versão por vaga.{' '}
  <Text as="span" variant="herdar" tone="inactive">
    Sem refazer nada do zero.
  </Text>
</Text>
`,
      Preview: () => (
        <Text variant="subtitulo" as="h2" className="max-w-[520px]">
          Uma versão por vaga.{' '}
          <Text as="span" variant="herdar" tone="inactive">
            Sem refazer nada do zero.
          </Text>
        </Text>
      ),
    },
  ],
  secoes: [
    {
      titulo: 'HTML semântico',
      descricao: 'A variante decide a aparência. O elemento, passado em as, decide o sentido. Um não puxa o outro.',
      topicos: [
        {
          titulo: 'Variante x elemento',
          texto: [
            'Por padrão, todo Text é um parágrafo (p), seja qual for a variante. O nível do título é sempre uma escolha de quem escreve a página, porque depende de onde o texto está: o mesmo título de card pode ser h2 em uma tela e h3 em outra.',
            'Escolha o elemento pela estrutura da página e a variante pelo peso visual. Não pule níveis de título para conseguir um tamanho.',
          ],
          tabela: {
            colunas: ['O que você quer', 'Como escrever', 'Resultado'],
            linhas: [
              ['Título da página', '<Text variant="hero" as="h1">', 'h1 com a aparência de hero'],
              ['Título de seção', '<Text variant="secao" as="h2">', 'h2 com a aparência de seção'],
              ['Título de seção menor, no mesmo nível', '<Text variant="subtitulo" as="h2">', 'h2 com a aparência de subtítulo'],
              ['Título de card dentro de uma seção', '<Text variant="titulo-card" as="h3">', 'h3 com a aparência de título de card'],
              ['Número grande que não é título', '<Text variant="gigante" as="p">', 'p com a aparência gigante'],
              ['Trecho dentro de outro texto', '<Text as="span" variant="herdar" tone="inactive">', 'span que só muda a cor'],
              ['Legenda de figura', '<Text variant="legenda" as="figcaption">', 'figcaption com a aparência de legenda'],
            ],
          },
        },
        {
          titulo: 'Ordem dos títulos',
          lista: [
            'Um h1 por página.',
            'Depois de um h2 vem outro h2 ou um h3, nunca um h4.',
            'Texto que só parece título, como a nota 86/100, não é título: use p ou span.',
          ],
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Poucos tamanhos por tela',
      texto: 'Uma tela costuma precisar de três ou quatro degraus da escala. Mais do que isso e a hierarquia deixa de ser lida.',
    },
    {
      titulo: 'Cor por papel',
      texto: 'strong para o que se lê primeiro, default para o texto corrido, subtle para apoio. inactive fica para a segunda linha de títulos grandes, não para texto pequeno.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Estrutura de títulos',
      texto: 'Leitores de tela navegam pelos títulos. Passe as com o nível certo em todo texto que funciona como título, e só neles.',
    },
    {
      titulo: 'Contraste',
      texto: 'strong, default e subtle passam do contraste AA em qualquer tamanho. inactive só passa em texto grande, a partir do titulo-card: não use em corpo, legenda ou pequeno.',
    },
    {
      titulo: 'Texto cortado',
      texto: 'O texto truncado continua inteiro para leitores de tela. Para quem enxerga, deixe o conteúdo completo acessível em outro lugar, como a página de detalhe.',
    },
  ],
  api: [
    {
      nome: 'Text',
      props: [
        {
          nome: 'variant',
          tipo: "'gigante' | 'hero' | 'secao' | 'subtitulo' | 'titulo-card' | 'texto-grande' | 'corpo' | 'legenda' | 'pequeno' | 'rotulo' | 'herdar'",
          padrao: "'corpo'",
          descricao: 'Degrau da escala tipográfica. herdar mantém o tamanho do texto em volta.',
        },
        { nome: 'as', tipo: "'p' | 'span' | 'div' | 'h1'…'h6' | 'strong' | 'em' | 'small' | 'label' | 'legend' | 'li' | 'dt' | 'dd' | 'figcaption' | 'blockquote'", padrao: "'p'", descricao: 'Elemento HTML renderizado.' },
        {
          nome: 'tone',
          tipo: "'strong' | 'default' | 'subtle' | 'inactive' | 'link' | 'inverse' | 'info' | 'sucesso' | 'alerta' | 'erro' | 'herdar'",
          descricao: 'Cor do texto. Sem ela, títulos usam strong, texto corrido usa default e rotulo usa subtle.',
        },
        { nome: 'weight', tipo: "'regular' | 'medium' | 'semibold'", descricao: 'Troca o peso da variante.' },
        { nome: 'truncate', tipo: 'boolean | number', padrao: 'false', descricao: 'Corta em uma linha, ou no número de linhas passado.' },
        { nome: '...elemento', tipo: 'HTMLAttributes', descricao: 'Aceita os atributos nativos, como id e className.' },
      ],
    },
  ],
}
