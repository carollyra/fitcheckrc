import { useState } from 'react'
import { Button } from '../../components/Button'
import { CardAnalise, type CardAnaliseImprovement, type CardAnaliseKeyword } from '../../patterns/CardAnalise'
import type { ComponenteDoc } from '../tipos'

const aviso = 'min-h-20 text-ds-legenda text-ds-subtle'

const palavrasAlta: CardAnaliseKeyword[] = [
  { label: 'Figma', state: 'tem' },
  { label: 'Pesquisa', state: 'tem' },
  { label: 'Design system', state: 'tem' },
  { label: 'Prototipação', state: 'tem' },
  { label: 'Métricas', state: 'parcial' },
  { label: 'Acessibilidade', state: 'faltando' },
]

const palavrasMedia: CardAnaliseKeyword[] = [
  { label: 'Figma', state: 'tem' },
  { label: 'Prototipação', state: 'tem' },
  { label: 'Pesquisa', state: 'parcial' },
  { label: 'Design system', state: 'parcial' },
  { label: 'Métricas', state: 'faltando' },
  { label: 'Acessibilidade', state: 'faltando' },
]

const palavrasBaixa: CardAnaliseKeyword[] = [
  { label: 'Figma', state: 'tem' },
  { label: 'Pesquisa', state: 'parcial' },
  { label: 'Design system', state: 'faltando' },
  { label: 'Métricas', state: 'faltando' },
  { label: 'Acessibilidade', state: 'faltando' },
  { label: 'Testes A/B', state: 'faltando' },
]

const pontosAlta: CardAnaliseImprovement[] = [
  { id: 'acessibilidade', title: 'Citar acessibilidade', description: 'A vaga pede WCAG. Inclua o projeto em que você revisou o contraste do app.' },
  { id: 'metricas', title: 'Dar número às métricas', description: 'Você fala em "melhorar a conversão". Diga quanto e em quanto tempo.' },
]

const pontosMedia: CardAnaliseImprovement[] = [
  { id: 'metricas', title: 'Incluir métricas de resultado', description: 'Nenhuma experiência traz número. A vaga pede decisões guiadas por dados.' },
  { id: 'pesquisa', title: 'Destacar experiência com pesquisa', description: 'A pesquisa aparece só no resumo. Leve para a experiência mais recente.' },
  { id: 'acessibilidade', title: 'Citar acessibilidade', description: 'A vaga pede WCAG e o currículo não menciona.' },
]

const pontosBaixa: CardAnaliseImprovement[] = [
  { id: 'resumo', title: 'Reescrever o resumo para a vaga', description: 'O resumo fala de design gráfico. A vaga é de produto digital.' },
  { id: 'design-system', title: 'Mostrar trabalho com design system', description: 'É o primeiro requisito da vaga e não aparece no currículo.' },
  { id: 'metricas', title: 'Incluir métricas de resultado', description: 'Nenhuma experiência traz número.' },
  { id: 'acessibilidade', title: 'Citar acessibilidade', description: 'A vaga pede WCAG e o currículo não menciona.' },
]

function Interativo() {
  const [palavras, setPalavras] = useState<CardAnaliseKeyword[]>([...palavrasAlta, { label: 'Testes A/B', state: 'sugerida' }])
  const [resultado, setResultado] = useState('')
  return (
    <div className="flex w-full flex-col gap-12">
      <CardAnalise
        score={86}
        role="Product Designer Pleno"
        company="Nubank"
        analysisId="CV-0427 · v3"
        updatedAt="Atualizado há 2 min"
        keywords={palavras}
        improvements={pontosAlta}
        onImprove={(id) => setResultado(`Abrindo o ajuste: ${pontosAlta.find((ponto) => ponto.id === id)?.title}.`)}
        onKeywordAdd={(palavra) => {
          setPalavras(palavras.map((item) => (item.label === palavra ? { ...item, state: 'tem' } : item)))
          setResultado(`${palavra} incluída no currículo.`)
        }}
      />
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

function Carregando() {
  const [carregando, setCarregando] = useState(true)
  return (
    <div className="flex w-full flex-col items-start gap-12">
      <CardAnalise loading={carregando} score={86} role="Product Designer Pleno" company="Nubank" analysisId="CV-0427 · v3" keywords={palavrasAlta} improvements={pontosAlta} />
      <Button variant="tertiary" size="sm" onClick={() => setCarregando(!carregando)}>
        {carregando ? 'Mostrar a análise' : 'Voltar a carregar'}
      </Button>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'card-de-analise',
  titulo: 'Card de análise',
  descricao: 'O resumo de uma análise: nota de aderência, palavras da vaga por situação e os pontos a melhorar.',
  grupo: 'Blocos',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    disposicao: 'livre',
    Preview: Interativo,
    codigo: `
<CardAnalise
  score={86}
  role="Product Designer Pleno"
  company="Nubank"
  analysisId="CV-0427 · v3"
  updatedAt="Atualizado há 2 min"
  keywords={[
    { label: 'Figma', state: 'tem' },
    { label: 'Pesquisa', state: 'tem' },
    { label: 'Design system', state: 'tem' },
    { label: 'Prototipação', state: 'tem' },
    { label: 'Métricas', state: 'parcial' },
    { label: 'Acessibilidade', state: 'faltando' },
    { label: 'Testes A/B', state: 'sugerida' },
  ]}
  improvements={[
    { id: 'acessibilidade', title: 'Citar acessibilidade', description: 'A vaga pede WCAG. Inclua o projeto em que você revisou o contraste do app.' },
    { id: 'metricas', title: 'Dar número às métricas', description: 'Você fala em "melhorar a conversão". Diga quanto e em quanto tempo.' },
  ]}
  onImprove={abrirAjuste}
  onKeywordAdd={incluirPalavra}
/>
`,
  },
  Vitrine: () => (
    <div className="w-[260px]">
      <CardAnalise compact score={86} role="Product Designer Pleno" company="Nubank" keywords={palavrasAlta} />
    </div>
  ),
  instalacao: {
    principal: `import { CardAnalise } from '@/ds'`,
    granular: `import { CardAnalise } from '@/ds/patterns/CardAnalise'`,
  },
  uso: `
import { CardAnalise } from '@/ds'

export function Resultado({ analise }) {
  return (
    <CardAnalise
      score={analise.nota}
      role={analise.cargo}
      company={analise.empresa}
      keywords={analise.palavras}
      improvements={analise.pontos}
      onImprove={(id) => abrirAjuste(id)}
    />
  )
}
`,
  quandoUsar: [
    'Na tela de resultado, logo depois da análise de um currículo contra uma vaga.',
    'No histórico, na versão compacta, uma análise por linha.',
    'Enquanto a análise roda, com loading, para o resultado não empurrar a página ao chegar.',
  ],
  quandoNaoUsar: [
    'Para mostrar só a nota: use Meter.',
    'Para muitas análises com busca, filtro e ações em massa: use Lista de currículos.',
    'Para comparar a nota de duas versões do mesmo currículo: use Comparação de versões.',
  ],
  exemplos: [
    {
      titulo: 'Nota alta (86)',
      descricao: 'A maior parte das palavras está no currículo. Sobram ajustes finos.',
      disposicao: 'livre',
      codigo: `
<CardAnalise
  score={86}
  role="Product Designer Pleno"
  company="Nubank"
  analysisId="CV-0427 · v3"
  keywords={palavras}
  improvements={pontos}
  onImprove={abrirAjuste}
/>
`,
      Preview: () => <CardAnalise score={86} role="Product Designer Pleno" company="Nubank" analysisId="CV-0427 · v3" keywords={palavrasAlta} improvements={pontosAlta} onImprove={() => {}} />,
    },
    {
      titulo: 'Nota média (62)',
      descricao: 'A barra passa para a cor de alerta e a leitura aponta as palavras que faltam.',
      disposicao: 'livre',
      codigo: `
<CardAnalise
  score={62}
  role="UX Designer"
  company="Mercado Livre"
  analysisId="CV-0425 · v1"
  keywords={palavras}
  improvements={pontos}
  onImprove={abrirAjuste}
/>
`,
      Preview: () => <CardAnalise score={62} role="UX Designer" company="Mercado Livre" analysisId="CV-0425 · v1" keywords={palavrasMedia} improvements={pontosMedia} onImprove={() => {}} />,
    },
    {
      titulo: 'Nota baixa (41)',
      descricao: 'Com meter="anel", a nota vira o anel ao lado do título. A leitura manda começar pelos pontos a melhorar.',
      disposicao: 'livre',
      codigo: `
<CardAnalise
  score={41}
  meter="anel"
  role="Designer de Produto Sênior"
  company="QuintoAndar"
  analysisId="CV-0424 · v1"
  keywords={palavras}
  improvements={pontos}
  onImprove={abrirAjuste}
/>
`,
      Preview: () => (
        <CardAnalise score={41} meter="anel" role="Designer de Produto Sênior" company="QuintoAndar" analysisId="CV-0424 · v1" keywords={palavrasBaixa} improvements={pontosBaixa} onImprove={() => {}} />
      ),
    },
    {
      titulo: 'Carregando',
      descricao: 'O esqueleto ocupa o lugar do card enquanto a análise não chega.',
      disposicao: 'livre',
      codigo: `<CardAnalise loading={carregando} score={86} role="Product Designer Pleno" company="Nubank" keywords={palavras} improvements={pontos} />`,
      Preview: Carregando,
    },
    {
      titulo: 'Compacto',
      descricao: 'Uma linha por análise. Com espaço, aparecem três palavras, começando pelas que faltam.',
      disposicao: 'livre',
      codigo: `
<CardAnalise compact score={86} role="Product Designer Pleno" company="Nubank" analysisId="CV-0427" keywords={palavras} />
<CardAnalise compact score={62} role="UX Designer" company="Mercado Livre" analysisId="CV-0425" keywords={palavras} />
<CardAnalise compact score={41} role="Designer de Produto Sênior" company="QuintoAndar" analysisId="CV-0424" keywords={palavras} />
`,
      Preview: () => (
        <div className="flex w-full flex-col gap-8">
          <CardAnalise compact score={86} role="Product Designer Pleno" company="Nubank" analysisId="CV-0427" keywords={palavrasAlta} />
          <CardAnalise compact score={62} role="UX Designer" company="Mercado Livre" analysisId="CV-0425" keywords={palavrasMedia} />
          <CardAnalise compact score={41} role="Designer de Produto Sênior" company="QuintoAndar" analysisId="CV-0424" keywords={palavrasBaixa} />
        </div>
      ),
    },
  ],
  secoes: [
    {
      titulo: 'Regra de negócio',
      descricao: 'O que o bloco decide sozinho a partir da nota e das palavras.',
      topicos: [
        {
          titulo: 'Leitura da nota',
          texto: 'A cor do medidor e a frase de leitura saem da nota. Os limites são os mesmos da Lista de currículos e do Meter.',
          tabela: {
            colunas: ['Nota', 'Leitura', 'Cor'],
            linhas: [
              ['75 a 100', 'Aderência alta', 'Sucesso'],
              ['50 a 74', 'Aderência média', 'Alerta'],
              ['0 a 49', 'Aderência baixa', 'Erro'],
            ],
          },
        },
        {
          titulo: 'Situação das palavras',
          texto: 'Cada palavra da vaga entra em um grupo. Grupos vazios não aparecem.',
          tabela: {
            colunas: ['Situação', 'Significado'],
            linhas: [
              ['Tem', 'A palavra está no currículo.'],
              ['Parcial', 'Aparece em parte, ou sem o contexto que a vaga pede.'],
              ['Faltando', 'A vaga pede e o currículo não traz.'],
              ['Sugeridas', 'O Fitcheck propõe incluir. Com onKeywordAdd, cada uma vira um botão.'],
            ],
          },
        },
        {
          titulo: 'Contagem',
          texto: 'O "4/6" conta as palavras da vaga com situação "tem" sobre o total de palavras da vaga. As sugeridas ficam de fora, porque a vaga não as pede.',
        },
        {
          titulo: 'Compacto',
          texto: 'A versão compacta mostra no máximo três palavras e escolhe primeiro as que faltam, depois as parciais. Abaixo de 600px de largura, as palavras somem e fica só a contagem.',
        },
        {
          titulo: 'Pontos a melhorar',
          texto: 'Aparecem na ordem recebida e numerados. Sem onImprove, a lista é só de leitura, sem botão.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Texto dos pontos',
      texto: 'O título diz o que fazer, começando pelo verbo: "Citar acessibilidade". A descrição diz por quê, em uma frase, citando a vaga.',
    },
    {
      titulo: 'Régua ou anel',
      texto: 'A régua é o padrão e mostra a nota junto da leitura. O anel serve quando o card divide a linha com outros e a nota precisa ser vista de longe.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nota anunciada',
      texto: 'O medidor usa role="meter" com o valor lido como "86 de 100" e o nome da leitura, como "Aderência alta".',
    },
    {
      titulo: 'Cor não é a única pista',
      texto: 'Cada grupo de palavras tem o nome escrito ("Tem", "Parcial", "Faltando") e um ícone próprio, além da cor. No compacto, o nome do grupo é lido antes de cada palavra.',
    },
    {
      titulo: 'Botões com contexto',
      texto: 'O botão de cada ponto leva o nome completo: "Ajustar: Citar acessibilidade". O de cada palavra sugerida: "Incluir Testes A/B no currículo".',
    },
    {
      titulo: 'Carregando',
      texto: 'O esqueleto é um role="status" com aria-busy e o nome "Analisando o currículo". As barras são decorativas.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa pelas palavras sugeridas e pelos botões dos pontos a melhorar.'],
          ['Enter ou Espaço', 'Inclui a palavra ou abre o ajuste.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'Com animateOnMount, o medidor enche do zero quando entra na tela. Com a preferência por menos movimento, ele já aparece cheio.',
    },
  ],
  api: [
    {
      nome: 'CardAnalise',
      props: [
        { nome: 'score', tipo: 'number', obrigatoria: true, descricao: 'Nota de aderência, de 0 a 100.' },
        { nome: 'role', tipo: 'string', obrigatoria: true, descricao: 'Cargo da vaga.' },
        { nome: 'company', tipo: 'string', obrigatoria: true, descricao: 'Empresa da vaga.' },
        { nome: 'keywords', tipo: 'CardAnaliseKeyword[]', obrigatoria: true, descricao: 'Palavras da vaga: { label, state }, com state tem, parcial, faltando ou sugerida.' },
        { nome: 'improvements', tipo: 'CardAnaliseImprovement[]', padrao: '[]', descricao: 'Pontos a melhorar: { id, title, description?, actionLabel? }.' },
        { nome: 'analysisId', tipo: 'string', descricao: 'Identificador e versão da análise: "CV-0427 · v3".' },
        { nome: 'updatedAt', tipo: 'string', descricao: 'Quando a análise rodou, já formatado.' },
        { nome: 'meter', tipo: "'regua' | 'anel'", padrao: "'regua'", descricao: 'Como a nota aparece. O compacto usa sempre o anel.' },
        { nome: 'onImprove', tipo: '(id: string) => void', descricao: 'Clique na ação de um ponto. Sem ele, os botões não aparecem.' },
        { nome: 'onKeywordAdd', tipo: '(label: string) => void', descricao: 'Clique em uma palavra sugerida.' },
        { nome: 'compact', tipo: 'boolean', padrao: 'false', descricao: 'Versão de uma linha, para listas.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o esqueleto.' },
        { nome: 'animateOnMount', tipo: 'boolean', padrao: 'false', descricao: 'Enche o medidor do zero quando o card entra na tela.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
  ],
}
