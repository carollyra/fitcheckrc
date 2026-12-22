import { ArrowRight } from 'iconsax-react'
import { useState } from 'react'
import { Badge, type BadgeVariant } from '../../components/Badge'
import { Button } from '../../components/Button'
import { LayerCard } from '../../components/LayerCard'
import { Tabs } from '../../components/Tabs'
import type { ComponenteDoc } from '../tipos'

type Analise = { vaga: string; quando: string; nota: number }

const analises: Analise[] = [
  { vaga: 'Product Designer Pleno · Nubank', quando: 'Hoje', nota: 86 },
  { vaga: 'UX Designer Sênior · iFood', quando: 'Ontem', nota: 72 },
  { vaga: 'Designer de Produto · Stone', quando: 'Há 3 dias', nota: 48 },
]

const tomDaNota = (nota: number): BadgeVariant => (nota < 50 ? 'danger' : nota < 75 ? 'warning' : 'success')

function ListaDeAnalises({ itens }: { itens: Analise[] }) {
  if (itens.length === 0) return <p className="p-16 text-ds-legenda text-ds-subtle">Nenhuma análise nesta faixa.</p>
  return (
    <ul role="list" className="flex flex-col">
      {itens.map((item, posicao) => (
        <li key={item.vaga} className={posicao > 0 ? 'border-t border-ds-hairline' : undefined}>
          <div className="flex items-center justify-between gap-12 px-16 py-12">
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-ds-legenda font-medium text-ds-strong">{item.vaga}</span>
              <span className="text-ds-pequeno text-ds-subtle">{item.quando}</span>
            </div>
            <Badge variant={tomDaNota(item.nota)} aria-label={`Nota ${item.nota} de 100`}>
              {item.nota}/100
            </Badge>
          </div>
        </li>
      ))}
    </ul>
  )
}

function Basico() {
  return (
    <LayerCard.Root className="w-full max-w-[440px]">
      <LayerCard.Secondary>
        <h3 className="text-ds-legenda font-medium text-ds-strong">Análises recentes</h3>
        <span className="text-ds-pequeno">3 de 3 hoje</span>
      </LayerCard.Secondary>
      <LayerCard.Primary padding="none">
        <ListaDeAnalises itens={analises} />
      </LayerCard.Primary>
    </LayerCard.Root>
  )
}

function ComFiltro() {
  const [faixa, setFaixa] = useState('todas')
  const visiveis = analises.filter((item) => (faixa === 'altas' ? item.nota >= 75 : faixa === 'melhorar' ? item.nota < 75 : true))
  return (
    <LayerCard.Root className="w-full max-w-[520px]">
      <LayerCard.Secondary>
        <h3 id="doc-layer-card-filtro" className="text-ds-legenda font-medium text-ds-strong">
          Análises recentes
        </h3>
        <Tabs
          label="Filtrar análises pela nota"
          size="sm"
          variant="pill"
          value={faixa}
          onValueChange={setFaixa}
          items={[
            { value: 'todas', label: 'Todas', count: analises.length },
            { value: 'altas', label: '75 ou mais' },
            { value: 'melhorar', label: 'A melhorar' },
          ]}
        />
      </LayerCard.Secondary>
      <LayerCard.Primary padding="none" role="region" aria-labelledby="doc-layer-card-filtro" aria-live="polite">
        <ListaDeAnalises itens={visiveis} />
      </LayerCard.Primary>
    </LayerCard.Root>
  )
}

export const doc: ComponenteDoc = {
  slug: 'layer-card',
  titulo: 'LayerCard',
  descricao: 'Cartão em duas camadas: uma faixa secundária rebaixada e o corpo principal apoiado por cima.',
  grupo: 'Componentes',
  status: ['novo', 'leitor-de-tela'],
  principal: {
    Preview: Basico,
    codigo: `
<LayerCard.Root>
  <LayerCard.Secondary>
    <h3>Análises recentes</h3>
    <span>3 de 3 hoje</span>
  </LayerCard.Secondary>
  <LayerCard.Primary padding="none">
    <ListaDeAnalises />
  </LayerCard.Primary>
</LayerCard.Root>
`,
  },
  Vitrine: () => (
    <LayerCard.Root className="w-[240px]">
      <LayerCard.Secondary>Análises recentes</LayerCard.Secondary>
      <LayerCard.Primary>
        <span className="font-medium text-ds-strong">Product Designer Pleno</span>
        <span className="block text-ds-pequeno text-ds-subtle">Nubank · 86/100</span>
      </LayerCard.Primary>
    </LayerCard.Root>
  ),
  instalacao: {
    principal: `import { LayerCard } from '@/ds'`,
    granular: `import { LayerCard } from '@/ds/components/LayerCard'`,
  },
  uso: `
import { LayerCard } from '@/ds'

export function AnalisesRecentes() {
  return (
    <LayerCard.Root>
      <LayerCard.Secondary>Análises recentes</LayerCard.Secondary>
      <LayerCard.Primary>
        <ListaDeAnalises />
      </LayerCard.Primary>
    </LayerCard.Root>
  )
}
`,
  quandoUsar: [
    'Para um bloco de conteúdo com um cabeçalho de apoio: título, contagem, filtro ou uma ação curta.',
    'Para listas e tabelas dentro de um painel, quando o cabeçalho não deve competir com o conteúdo.',
    'Para vários blocos irmãos numa mesma tela, como os cartões de um painel.',
  ],
  quandoNaoUsar: [
    'Para um cartão simples, sem cabeçalho: use Card.',
    'Para conteúdo que abre e fecha: use Accordion.',
    'Para um diálogo ou painel que flutua sobre a página: use Modal ou Sheet.',
    'Um LayerCard dentro de outro: as camadas deixam de fazer sentido.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'A faixa secundária fica na camada rebaixada e o corpo principal sobe um nível, com borda fina e uma sombra quase invisível.',
      codigo: `
<LayerCard.Root>
  <LayerCard.Secondary>
    <h3>Análises recentes</h3>
    <span>3 de 3 hoje</span>
  </LayerCard.Secondary>
  <LayerCard.Primary padding="none">
    <ListaDeAnalises />
  </LayerCard.Primary>
</LayerCard.Root>
`,
      Preview: Basico,
    },
    {
      titulo: 'Modo superfície',
      descricao: 'Em cima de uma área já rebaixada, variant="surface" inverte a relação: a moldura vira uma superfície clara e o corpo sobe mais um nível.',
      codigo: `
<div className="bg-ds-recessed p-24">
  <LayerCard.Root variant="surface">
    <LayerCard.Secondary>Próximo passo</LayerCard.Secondary>
    <LayerCard.Primary>
      <p>Seu currículo já cobre Figma e Pesquisa. Faltam Métricas e Acessibilidade.</p>
      <Button size="sm" rightIcon={ArrowRight}>Ver ajustes</Button>
    </LayerCard.Primary>
  </LayerCard.Root>
</div>
`,
      Preview: () => (
        <div className="w-full max-w-[488px] rounded-ds-lg bg-ds-recessed p-24">
          <LayerCard.Root variant="surface">
            <LayerCard.Secondary>
              <h3 className="text-ds-legenda font-medium text-ds-strong">Próximo passo</h3>
            </LayerCard.Secondary>
            <LayerCard.Primary className="flex flex-col items-start gap-12">
              <p>Seu currículo já cobre Figma e Pesquisa. Faltam Métricas e Acessibilidade.</p>
              <Button size="sm" rightIcon={ArrowRight}>
                Ver ajustes
              </Button>
            </LayerCard.Primary>
          </LayerCard.Root>
        </div>
      ),
    },
    {
      titulo: 'Vários cards',
      descricao: 'Lado a lado, os cartões alinham as faixas secundárias e formam um painel. Em telas estreitas, empilham.',
      disposicao: 'livre',
      codigo: `
<div className="@container">
  <div className="grid gap-16 @tela-sm:grid-cols-3">
    <LayerCard.Root>
      <LayerCard.Secondary>Palavras-chave</LayerCard.Secondary>
      <LayerCard.Primary>5 de 8 encontradas</LayerCard.Primary>
    </LayerCard.Root>
    <LayerCard.Root>
      <LayerCard.Secondary>Experiências</LayerCard.Secondary>
      <LayerCard.Primary>7 trechos para reescrever</LayerCard.Primary>
    </LayerCard.Root>
    <LayerCard.Root>
      <LayerCard.Secondary>Formato</LayerCard.Secondary>
      <LayerCard.Primary>Uma página, sem tabelas</LayerCard.Primary>
    </LayerCard.Root>
  </div>
</div>
`,
      Preview: () => (
        <div className="@container w-full">
          <div className="grid gap-16 @tela-sm:grid-cols-3">
            {[
              { titulo: 'Palavras-chave', valor: '5 de 8', apoio: 'encontradas no currículo' },
              { titulo: 'Experiências', valor: '7 trechos', apoio: 'para reescrever' },
              { titulo: 'Formato', valor: 'Uma página', apoio: 'sem tabelas nem colunas' },
            ].map((bloco) => (
              <LayerCard.Root key={bloco.titulo}>
                <LayerCard.Secondary>
                  <h3 className="text-ds-legenda font-medium text-ds-strong">{bloco.titulo}</h3>
                </LayerCard.Secondary>
                <LayerCard.Primary className="flex-1">
                  <span className="block text-ds-texto-grande font-semibold text-ds-strong">{bloco.valor}</span>
                  <span className="text-ds-subtle">{bloco.apoio}</span>
                </LayerCard.Primary>
              </LayerCard.Root>
            ))}
          </div>
        </div>
      ),
    },
    {
      titulo: 'Barra de filtros com tabs pequenas',
      descricao: 'A faixa secundária recebe Tabs no tamanho sm como filtro. O corpo é uma região viva: o leitor de tela anuncia a lista quando ela muda.',
      codigo: `
const [faixa, setFaixa] = useState('todas')

<LayerCard.Root>
  <LayerCard.Secondary>
    <h3 id="titulo-analises">Análises recentes</h3>
    <Tabs
      label="Filtrar análises pela nota"
      size="sm"
      variant="pill"
      value={faixa}
      onValueChange={setFaixa}
      items={[
        { value: 'todas', label: 'Todas', count: 3 },
        { value: 'altas', label: '75 ou mais' },
        { value: 'melhorar', label: 'A melhorar' },
      ]}
    />
  </LayerCard.Secondary>
  <LayerCard.Primary padding="none" role="region" aria-labelledby="titulo-analises" aria-live="polite">
    <ListaDeAnalises faixa={faixa} />
  </LayerCard.Primary>
</LayerCard.Root>
`,
      Preview: ComFiltro,
    },
  ],
  diretrizes: [
    {
      titulo: 'O que vai em cada camada',
      texto: 'Na secundária, o que identifica e controla o bloco: título, contagem, filtro, uma ação curta. Na principal, o conteúdo em si. Se a faixa secundária ficar mais alta que o corpo, o conteúdo está no lugar errado.',
    },
    {
      titulo: 'Uma faixa por cartão',
      texto: 'A secundária pode vir antes ou depois do corpo, como cabeçalho ou como rodapé, mas evite as duas ao mesmo tempo com muito conteúdo.',
    },
    {
      titulo: 'Fundo certo para cada modo',
      texto: 'recessed funciona sobre canvas e base. Sobre uma área que já é recessed, use surface, senão a moldura some no fundo.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Título do bloco',
      texto: 'O LayerCard não impõe um nível de título. Coloque na faixa secundária um h2 ou h3 de acordo com a hierarquia da página, para o bloco aparecer na lista de títulos do leitor de tela.',
    },
    {
      titulo: 'Papel de região',
      texto: 'As partes são divs sem papel próprio. Quando o bloco merece ser um ponto de navegação, passe role="region" e aria-labelledby apontando para o título, na Root ou na Primary.',
    },
    {
      titulo: 'Conteúdo que muda',
      texto: 'Se um filtro na faixa secundária troca o conteúdo do corpo, marque a Primary com aria-live="polite", como no exemplo da barra de filtros.',
    },
    {
      titulo: 'Contraste das camadas',
      texto: 'A diferença entre as camadas é sutil de propósito. Por isso o corpo sempre tem borda: a separação não depende só da cor de fundo.',
    },
  ],
  api: [
    {
      nome: 'LayerCard.Root',
      descricao: 'A moldura. Aceita também os atributos HTML de uma div.',
      props: [{ nome: 'variant', tipo: "'recessed' | 'surface'", padrao: "'recessed'", descricao: 'Moldura rebaixada ou em superfície clara.' }],
    },
    {
      nome: 'LayerCard.Secondary',
      descricao: 'A faixa secundária. Distribui os filhos nas pontas e quebra a linha quando falta espaço.',
      props: [],
    },
    {
      nome: 'LayerCard.Primary',
      descricao: 'O corpo principal. Aceita também os atributos HTML de uma div.',
      props: [{ nome: 'padding', tipo: "'none' | 'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Preenchimento de 0, 12, 16 ou 24px.' }],
    },
  ],
}
