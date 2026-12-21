import { Refresh2 } from 'iconsax-react'
import { useRef, useState } from 'react'
import { Button } from '../../components/Button'
import { Link } from '../../components/Link'
import { SegmentedControl } from '../../components/SegmentedControl'
import { BarrasSubindo, DiffReescrevendo, FeixeLendo, ReguaMedindo, TagsEntrando } from '../../patterns/bentoAnimacoes'
import { CardAnalise, type CardAnaliseImprovement, type CardAnaliseKeyword } from '../../patterns/CardAnalise'
import { CardPlano, GradePlanos, type PeriodoPlano } from '../../patterns/CardPlano'
import { ComparacaoCurriculos } from '../../patterns/ComparacaoCurriculos'
import { Depoimento, MuralDepoimentos } from '../../patterns/Depoimento'
import { FaixaCTA, type FaixaCTAVariant } from '../../patterns/FaixaCTA'
import { FAQ, type PerguntaFAQ } from '../../patterns/FAQ'
import { BentoFitcheck, CelulaBento, GridBento } from '../../patterns/GridBento'
import { PainelChatEdicao, type MensagemChat } from '../../patterns/PainelChatEdicao'
import { PreviewCurriculo, type DadosCurriculo } from '../../patterns/PreviewCurriculo'
import { Exemplo, Props, Secao } from '../blocos'
import type { PaginaDoc } from '../tipos'

type Peca = { nome: string; slug: string; papel: string }

/** Lista dos componentes que montam o pattern, com link para a página de cada um. */
function Composicao({ pecas }: { pecas: Peca[] }) {
  return (
    <ul role="list" className="grid gap-px overflow-hidden rounded-ds-md border border-ds-border bg-ds-border sm:grid-cols-2">
      {pecas.map((peca) => (
        <li key={peca.nome} className="flex flex-col gap-2 bg-ds-bg px-16 py-12 sm:last:odd:col-span-2">
          <Link to={`/design-system/${peca.slug}`} variant="standalone" size="sm" className="self-start">
            {peca.nome}
          </Link>
          <span className="text-ds-footnote text-ds-fg-muted">{peca.papel}</span>
        </li>
      ))}
    </ul>
  )
}

/* ---------- Card de análise ---------- */

const PALAVRAS_INICIAIS: CardAnaliseKeyword[] = [
  { label: 'Figma', state: 'tem' },
  { label: 'Pesquisa com usuários', state: 'tem' },
  { label: 'Design system', state: 'tem' },
  { label: 'Prototipação', state: 'tem' },
  { label: 'Métricas de produto', state: 'parcial' },
  { label: 'Testes A/B', state: 'faltando' },
  { label: 'Acessibilidade', state: 'sugerida' },
  { label: 'Squads ágeis', state: 'sugerida' },
]

const PONTOS: CardAnaliseImprovement[] = [
  { id: 'metricas', title: 'Cite um resultado com número', description: 'A vaga pede métricas de produto e nenhuma experiência sua traz um indicador.' },
  { id: 'resumo', title: 'Aproxime o resumo da vaga', description: 'O resumo fala de design gráfico; a vaga é de produto digital.', actionLabel: 'Reescrever' },
  { id: 'testes', title: 'Mencione testes A/B, se já fez', description: 'Só entra no currículo o que você confirmar.', actionLabel: 'Responder' },
]

function PaginaCardAnalise() {
  const [palavras, setPalavras] = useState(PALAVRAS_INICIAIS)
  const [medidor, setMedidor] = useState('regua')
  const [carregando, setCarregando] = useState(false)
  const [ultimo, setUltimo] = useState<string | null>(null)
  const espera = useRef(0)

  const encontradas = palavras.filter((palavra) => palavra.state === 'tem').length
  const nota = Math.round(38 + (encontradas / palavras.length) * 58)

  const incluir = (rotulo: string) => setPalavras((lista) => lista.map((palavra) => (palavra.label === rotulo ? { ...palavra, state: 'tem' } : palavra)))
  const reanalisar = () => {
    setCarregando(true)
    window.clearTimeout(espera.current)
    espera.current = window.setTimeout(() => {
      setPalavras(PALAVRAS_INICIAIS)
      setUltimo(null)
      setCarregando(false)
    }, 1600)
  }

  return (
    <>
      <Exemplo
        disposicao="livre"
        fundo="suave"
        descricao="Toque numa tag sugerida para incluir a palavra: o contador e a nota sobem na hora."
        codigo={`
import { CardAnalise } from '@/ds/patterns/CardAnalise'

<CardAnalise
  score={74}
  role="Designer de produto sênior"
  company="Nubank · São Paulo, híbrido"
  analysisId="CV-0427 · v3"
  updatedAt="Atualizado há 2 min"
  keywords={[
    { label: 'Figma', state: 'tem' },
    { label: 'Métricas de produto', state: 'parcial' },
    { label: 'Testes A/B', state: 'faltando' },
    { label: 'Acessibilidade', state: 'sugerida' },
  ]}
  improvements={[{ id: 'metricas', title: 'Cite um resultado com número' }]}
  onImprove={(id) => abrirChat(id)}
  onKeywordAdd={(palavra) => incluir(palavra)}
/>
`}
      >
        <div className="flex flex-col gap-16">
          <div className="flex flex-wrap items-center justify-between gap-12">
            <SegmentedControl
              aria-label="Medidor"
              size="sm"
              value={medidor}
              onValueChange={setMedidor}
              options={[
                { value: 'regua', label: 'Régua' },
                { value: 'anel', label: 'Anel' },
              ]}
            />
            <Button variant="tertiary" size="sm" leftIcon={Refresh2} onClick={reanalisar}>
              Analisar de novo
            </Button>
          </div>
          <CardAnalise
            score={nota}
            role="Designer de produto sênior"
            company="Nubank · São Paulo, híbrido"
            analysisId="CV-0427 · v3"
            updatedAt="Atualizado há 2 min"
            meter={medidor === 'anel' ? 'anel' : 'regua'}
            keywords={palavras}
            improvements={PONTOS}
            loading={carregando}
            onImprove={setUltimo}
            onKeywordAdd={incluir}
          />
          <p aria-live="polite" className="min-h-20 text-ds-footnote text-ds-fg-muted">
            {ultimo ? `Ação disparada: onImprove("${ultimo}")` : ''}
          </p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="A versão completa abre a análise. A compacta resume uma análise em uma linha, para o histórico.">
        <Exemplo
          titulo="Com anel"
          disposicao="livre"
          fundo="suave"
          codigo={`<CardAnalise meter="anel" score={91} role="Analista de dados pleno" company="iFood" keywords={palavras} />`}
        >
          <CardAnalise
            meter="anel"
            score={91}
            role="Analista de dados pleno"
            company="iFood · Remoto"
            analysisId="CV-0431 · v2"
            keywords={[
              { label: 'SQL', state: 'tem' },
              { label: 'Python', state: 'tem' },
              { label: 'Power BI', state: 'tem' },
              { label: 'Estatística', state: 'parcial' },
              { label: 'dbt', state: 'sugerida' },
            ]}
          />
        </Exemplo>
        <Exemplo
          titulo="Compacta"
          disposicao="livre"
          fundo="suave"
          codigo={`<CardAnalise compact score={74} role="Designer de produto sênior" company="Nubank" keywords={palavras} />`}
        >
          <div className="flex flex-col gap-12">
            <CardAnalise compact score={74} role="Designer de produto sênior" company="Nubank · São Paulo" analysisId="CV-0427" keywords={PALAVRAS_INICIAIS} />
            <CardAnalise
              compact
              score={46}
              role="Product designer"
              company="Mercado Livre · Remoto"
              analysisId="CV-0426"
              keywords={PALAVRAS_INICIAIS.map((palavra, indice) => ({ ...palavra, state: indice < 2 ? 'tem' : 'faltando' }))}
            />
            <CardAnalise
              compact
              score={93}
              role="UX designer pleno"
              company="Stone · Rio de Janeiro"
              analysisId="CV-0425"
              keywords={PALAVRAS_INICIAIS.map((palavra) => ({ ...palavra, state: 'tem' }))}
            />
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="Enquanto a análise roda, o card mostra o esqueleto com aria-busy. Sem pontos a melhorar, a lista some.">
        <Exemplo titulo="Carregando" disposicao="livre" fundo="suave" codigo={`<CardAnalise loading score={0} role="" company="" keywords={[]} />`}>
          <div className="flex flex-col gap-12">
            <CardAnalise loading score={0} role="" company="" keywords={[]} />
            <CardAnalise loading compact score={0} role="" company="" keywords={[]} />
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Composição">
        <Composicao
          pecas={[
            { nome: 'Card', slug: 'card', papel: 'A superfície do card.' },
            { nome: 'MedidorFita', slug: 'medidor-fita', papel: 'A nota de aderência em régua, na versão completa.' },
            { nome: 'ScoreRing', slug: 'score-ring', papel: 'A nota na versão com anel e na compacta.' },
            { nome: 'TagEtiqueta', slug: 'tag-etiqueta', papel: 'Palavras da vaga com status: tem, parcial, faltando e sugerida.' },
            { nome: 'Tipografia', slug: 'tipografia', papel: 'Rótulos de seção em caixa alta; contadores, IDs e a numeração 01, 02 com algarismos tabulares.' },
            { nome: 'Button', slug: 'button', papel: 'A ação de cada ponto a melhorar.' },
            { nome: 'Skeleton', slug: 'skeleton', papel: 'O estado de carregamento.' },
          ]}
        />
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'score', tipo: 'number', obrigatoria: true, descricao: 'Nota de aderência, de 0 a 100.' },
            { nome: 'role', tipo: 'string', obrigatoria: true, descricao: 'Cargo da vaga.' },
            { nome: 'company', tipo: 'string', obrigatoria: true, descricao: 'Empresa, e local se fizer sentido.' },
            { nome: 'analysisId', tipo: 'string', descricao: 'Identificador e versão da análise: "CV-0427 · v3".' },
            { nome: 'updatedAt', tipo: 'string', descricao: 'Quando a análise rodou, já formatado: "Atualizado há 2 min".' },
            { nome: 'meter', tipo: "'regua' | 'anel'", padrao: "'regua'", descricao: 'Como a nota aparece. A compacta usa sempre o anel.' },
            { nome: 'keywords', tipo: "{ label: string; state: 'tem' | 'parcial' | 'faltando' | 'sugerida' }[]", obrigatoria: true, descricao: 'Palavras da vaga. São ordenadas por status, e o contador mostra quantas o currículo tem.' },
            { nome: 'improvements', tipo: '{ id: string; title: string; description?: string; actionLabel?: string }[]', padrao: '[]', descricao: 'Pontos a melhorar, em ordem de impacto. São numerados 01, 02, 03.' },
            { nome: 'onImprove', tipo: '(id: string) => void', descricao: 'Clique na ação de um ponto. Sem ele, os botões não aparecem.' },
            { nome: 'onKeywordAdd', tipo: '(label: string) => void', descricao: 'Clique numa tag sugerida. Sem ele, as sugeridas não são clicáveis.' },
            { nome: 'compact', tipo: 'boolean', padrao: 'false', descricao: 'Versão de uma linha, para listas.' },
            { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o esqueleto.' },
            { nome: 'animateOnMount', tipo: 'boolean', padrao: 'false', descricao: 'Leva o medidor do zero até a nota ao aparecer.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Preview de currículo ---------- */

const CURRICULO: DadosCurriculo = {
  name: 'Júlia Andrade',
  headline: 'Designer de produto sênior',
  contact: ['julia.andrade@email.com', 'São Paulo, SP', 'linkedin.com/in/juliaandrade'],
  summary: {
    text: 'Designer de produto com 7 anos em fintechs, do discovery à entrega. Conduzo pesquisa com usuários, mantenho design system e acompanho métricas de produto junto com o time.',
    changed: true,
    origin: 'Vaga pede "métricas de produto"',
  },
  experience: [
    {
      role: 'Designer de produto',
      company: 'Banco Aurora',
      period: '2021 – hoje',
      bullets: [
        { text: 'Redesenhei o fluxo de abertura de conta, reduzindo o abandono de 38% para 21%.', changed: true, origin: 'Você informou no chat' },
        'Mantenho o design system usado por 6 squads, com 80 componentes documentados.',
        'Conduzo rodadas mensais de pesquisa com usuários e levo os achados para o roadmap.',
      ],
    },
    {
      role: 'Designer de interfaces',
      company: 'Estúdio Trama',
      period: '2018 – 2021',
      bullets: [
        'Criei protótipos navegáveis no Figma para 14 clientes de varejo e serviços.',
        { text: 'Estruturei testes de usabilidade remotos com roteiro e relatório padrão.', changed: true, origin: 'Reescrito de "fiz testes"' },
      ],
    },
  ],
  education: [
    { course: 'Design Digital', school: 'Universidade Presbiteriana Mackenzie', period: '2014 – 2017' },
    { course: 'UX Research', school: 'Tera', period: '2019' },
  ],
  skills: ['Figma', 'Pesquisa com usuários', 'Design system', 'Prototipação', { text: 'Acessibilidade', changed: true }, { text: 'Métricas de produto', changed: true }, 'Workshops'],
}

const CURRICULO_ORIGINAL: DadosCurriculo = {
  ...CURRICULO,
  summary: 'Designer de produto com 7 anos em fintechs, do discovery à entrega. Conduzo pesquisa com usuários e mantenho design system.',
  experience: CURRICULO.experience.map((item) => ({ ...item, bullets: item.bullets.map((linha) => (typeof linha === 'string' ? linha : linha.text)) })),
  skills: CURRICULO.skills.map((item) => (typeof item === 'string' ? item : item.text)),
}

function PaginaPreviewCurriculo() {
  const [baixando, setBaixando] = useState(false)
  const [baixado, setBaixado] = useState(false)
  const baixar = () => {
    setBaixando(true)
    window.setTimeout(() => {
      setBaixando(false)
      setBaixado(true)
    }, 1400)
  }

  return (
    <>
      <Exemplo
        disposicao="livre"
        descricao="O chip de ajustes liga e desliga a marcação. Cada trecho reescrito tem um número, repetido na nota de origem da margem. A folha tem medida fixa e encolhe inteira para caber."
        codigo={`
import { PreviewCurriculo } from '@/ds/patterns/PreviewCurriculo'

<PreviewCurriculo
  fileName="julia-andrade-nubank.pdf"
  docId="CV-0427 · v3"
  updatedAt="Atualizado há 2 min"
  data={{
    name: 'Júlia Andrade',
    headline: 'Designer de produto sênior',
    contact: ['julia.andrade@email.com', 'São Paulo, SP'],
    summary: { text: 'Designer de produto com 7 anos…', changed: true, origin: 'Vaga pede "métricas de produto"' },
    experience: [{ role: 'Designer de produto', company: 'Banco Aurora', period: '2021 – hoje', bullets: ['…'] }],
    education: [{ course: 'Design Digital', school: 'Mackenzie', period: '2014 – 2017' }],
    skills: ['Figma', { text: 'Acessibilidade', changed: true }],
  }}
  onDownload={baixar}
/>
`}
      >
        <div className="flex flex-col gap-12">
          <PreviewCurriculo
            data={CURRICULO}
            fileName="julia-andrade-nubank.pdf"
            docId="CV-0427 · v3"
            updatedAt="Atualizado há 2 min"
            onDownload={baixar}
            downloading={baixando}
          />
          <p aria-live="polite" className="min-h-20 text-ds-footnote text-ds-fg-muted">
            {baixado ? 'Download simulado: julia-andrade-nubank.pdf' : ''}
          </p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Sem a margem de origens a folha ocupa toda a largura. Em contêineres estreitos isso acontece sozinho.">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <Exemplo titulo="Sem origens" disposicao="livre" codigo={`<PreviewCurriculo data={curriculo} showOrigins={false} />`}>
            <PreviewCurriculo data={CURRICULO} fileName="julia-andrade-nubank.pdf" showOrigins={false} />
          </Exemplo>
          <Exemplo titulo="Sem alterações" disposicao="livre" codigo={`<PreviewCurriculo data={original} fileName="curriculo-original.pdf" />`}>
            <PreviewCurriculo data={CURRICULO_ORIGINAL} fileName="curriculo-original.pdf" docId="CV-0427 · v1" />
          </Exemplo>
        </div>
      </Secao>

      <Secao titulo="Estados">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <Exemplo titulo="Marcação desligada" disposicao="livre" codigo={`<PreviewCurriculo data={curriculo} showChanges={false} />`}>
            <PreviewCurriculo data={CURRICULO} fileName="julia-andrade-nubank.pdf" defaultShowChanges={false} onDownload={() => {}} />
          </Exemplo>
          <Exemplo titulo="Gerando o arquivo" disposicao="livre" codigo={`<PreviewCurriculo data={curriculo} onDownload={baixar} downloading />`}>
            <PreviewCurriculo data={CURRICULO} fileName="julia-andrade-nubank.pdf" showOrigins={false} onDownload={() => {}} downloading />
          </Exemplo>
        </div>
      </Secao>

      <Secao titulo="Composição">
        <Composicao
          pecas={[
            { nome: 'Button', slug: 'button', papel: 'Baixar, com estado de carregamento.' },
            { nome: 'Pill', slug: 'pill', papel: 'O chip que liga e desliga a marcação dos ajustes.' },
            { nome: 'Cores', slug: 'cores', papel: 'Marca-texto mostarda nos trechos reescritos e contorno vinho nas habilidades adicionadas pelo Fitcheck.' },
            { nome: 'Tipografia', slug: 'tipografia', papel: 'Nome do arquivo, ID, datas e notas de origem em texto pequeno, com algarismos tabulares.' },
          ]}
        />
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          A folha é texto de verdade, não uma imagem: leitores de tela percorrem títulos e listas. Cada trecho alterado é anunciado como "Trecho
          reescrito" seguido da sua origem, então a marcação não depende só da cor.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'data', tipo: 'DadosCurriculo', obrigatoria: true, descricao: 'Cabeçalho, resumo, experiência, formação e habilidades.' },
            { nome: 'fileName', tipo: 'string', padrao: "'curriculo.pdf'", descricao: 'Nome mostrado na barra.' },
            { nome: 'docId', tipo: 'string', descricao: 'Identificador e versão do documento: "CV-0427 · v3". Aparece na barra e no cabeçalho da folha.' },
            { nome: 'updatedAt', tipo: 'string', descricao: 'Última alteração, já formatada: "Atualizado há 2 min".' },
            { nome: 'onDownload', tipo: '() => void', descricao: 'Clique em baixar. Sem ele, o botão não aparece.' },
            { nome: 'downloading', tipo: 'boolean', padrao: 'false', descricao: 'Indicador no botão enquanto o arquivo é gerado.' },
            { nome: 'showChanges', tipo: 'boolean', descricao: 'Marcação dos trechos alterados, no modo controlado.' },
            { nome: 'defaultShowChanges', tipo: 'boolean', padrao: 'true', descricao: 'Valor inicial no modo não controlado.' },
            { nome: 'onShowChangesChange', tipo: '(mostrar: boolean) => void', descricao: 'Chamado quando o chip de ajustes é alternado.' },
            { nome: 'showOrigins', tipo: 'boolean', padrao: 'true', descricao: 'Margem com a origem de cada mudança, ligada ao trecho por uma linha tracejada. Some abaixo de 620px.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
        <Props
          titulo="TrechoCurriculo"
          linhas={[
            { nome: 'text', tipo: 'string', obrigatoria: true, descricao: 'O texto do trecho. Um trecho sem mudança pode ser só a string.' },
            { nome: 'changed', tipo: 'boolean', padrao: 'false', descricao: 'Marca o trecho como alterado.' },
            { nome: 'origin', tipo: 'string', descricao: 'De onde veio a mudança: a vaga, o chat, uma reescrita.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Painel de chat de edição ---------- */

const CONVERSA: MensagemChat[] = [
  { id: 'm1', author: 'user', text: 'Deixa a primeira experiência mais direta e com resultado.', time: '14:31' },
  {
    id: 'm2',
    author: 'assistant',
    text: 'Usei o número que você já tinha no rascunho. Veja se a troca faz sentido:',
    time: '14:31',
    suggestion: {
      before: 'Fui responsável por ajudar no redesenho do fluxo de abertura de conta',
      after: 'Redesenhei o fluxo de abertura de conta, reduzindo o abandono de 38% para 21%',
    },
  },
]

const RESPOSTAS: Array<{ text: string; suggestion?: { before: string; after: string } }> = [
  {
    text: 'Aqui vai uma versão mais enxuta do resumo, só com o que já estava no seu texto:',
    suggestion: {
      before: 'Sou uma designer muito dedicada com bastante experiência em vários projetos de fintechs',
      after: 'Designer de produto com 7 anos em fintechs, do discovery à entrega',
    },
  },
  { text: 'A vaga pede testes A/B e não achei isso no seu currículo. Você já participou de algum? Só incluo se for verdade.' },
  {
    text: 'Troquei o verbo para deixar claro o seu papel:',
    suggestion: { before: 'Ajudei a cuidar do design system da empresa', after: 'Mantenho o design system usado por 6 squads' },
  },
]

const ATALHOS = ['Encurtar o resumo', 'Destacar resultados', 'Tom mais direto', 'Incluir palavra da vaga']

const agora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

function PaginaPainelChat() {
  const [mensagens, setMensagens] = useState(CONVERSA)
  const [digitando, setDigitando] = useState(false)
  const turno = useRef(0)

  const enviar = (texto: string) => {
    setMensagens((lista) => [...lista, { id: `u${lista.length}`, author: 'user', text: texto, time: agora() }])
    setDigitando(true)
    window.setTimeout(() => {
      const resposta = RESPOSTAS[turno.current % RESPOSTAS.length]
      turno.current += 1
      setMensagens((lista) => [...lista, { id: `a${lista.length}`, author: 'assistant', time: agora(), ...resposta }])
      setDigitando(false)
    }, 1500)
  }

  const decidir = (id: string, status: 'aplicada' | 'recusada') =>
    setMensagens((lista) =>
      lista.map((mensagem) => (mensagem.id === id && mensagem.suggestion ? { ...mensagem, suggestion: { ...mensagem.suggestion, status } } : mensagem)),
    )

  return (
    <>
      <Exemplo
        disposicao="livre"
        fundo="suave"
        descricao="Funciona de verdade: envie uma mensagem ou toque num atalho e a resposta chega em seguida. Aplicar e Recusar mudam o estado da sugestão."
        codigo={`
import { PainelChatEdicao, type MensagemChat } from '@/ds/patterns/PainelChatEdicao'

const [mensagens, setMensagens] = useState<MensagemChat[]>([])
const [digitando, setDigitando] = useState(false)

<PainelChatEdicao
  subtitle="Designer de produto sênior · Nubank"
  meta="CV-0427 · v3"
  messages={mensagens}
  typing={digitando}
  shortcuts={['Encurtar o resumo', 'Destacar resultados']}
  userAvatar="/avatares/julia.webp"
  onSend={(texto) => enviar(texto)}
  onApply={(id) => decidir(id, 'aplicada')}
  onReject={(id) => decidir(id, 'recusada')}
/>
`}
      >
        <div className="mx-auto w-full max-w-ds-prosa">
          <PainelChatEdicao
            subtitle="Designer de produto sênior · Nubank"
            meta="CV-0427 · v3"
            messages={mensagens}
            typing={digitando}
            shortcuts={ATALHOS}
            userAvatar="/avatares/julia.webp"
            onSend={enviar}
            onApply={(id) => decidir(id, 'aplicada')}
            onReject={(id) => decidir(id, 'recusada')}
          />
        </div>
      </Exemplo>

      <Secao titulo="Estados" descricao="Vazio, digitando, sugestão aplicada, sugestão recusada e desabilitado.">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <Exemplo titulo="Vazio" disposicao="livre" fundo="suave" codigo={`<PainelChatEdicao messages={[]} onSend={enviar} />`}>
            <PainelChatEdicao messages={[]} shortcuts={ATALHOS.slice(0, 3)} onSend={() => {}} height={200} />
          </Exemplo>
          <Exemplo titulo="Digitando" disposicao="livre" fundo="suave" codigo={`<PainelChatEdicao typing messages={mensagens} onSend={enviar} />`}>
            <PainelChatEdicao messages={[CONVERSA[0]]} typing shortcuts={ATALHOS.slice(0, 3)} onSend={() => {}} height={200} />
          </Exemplo>
          <Exemplo titulo="Sugestão aplicada" disposicao="livre" fundo="suave" codigo={`suggestion: { before, after, status: 'aplicada' }`}>
            <PainelChatEdicao
              messages={[{ ...CONVERSA[1], suggestion: { ...RESPOSTAS[2].suggestion!, status: 'aplicada' }, text: RESPOSTAS[2].text }]}
              onSend={() => {}}
              height={400}
            />
          </Exemplo>
          <Exemplo titulo="Sugestão recusada" disposicao="livre" fundo="suave" codigo={`suggestion: { before, after, status: 'recusada' }`}>
            <PainelChatEdicao
              messages={[{ ...CONVERSA[1], suggestion: { ...RESPOSTAS[2].suggestion!, status: 'recusada' }, text: RESPOSTAS[2].text }]}
              onSend={() => {}}
              height={400}
            />
          </Exemplo>
          <Exemplo titulo="Desabilitado" disposicao="livre" fundo="suave" codigo={`<PainelChatEdicao disabled messages={mensagens} onSend={enviar} />`}>
            <PainelChatEdicao disabled messages={[CONVERSA[0]]} shortcuts={ATALHOS.slice(0, 3)} onSend={() => {}} height={120} />
          </Exemplo>
        </div>
      </Secao>

      <Secao titulo="Composição">
        <Composicao
          pecas={[
            { nome: 'ChatThread', slug: 'chat-bubble', papel: 'A conversa, anunciada como log para leitores de tela.' },
            { nome: 'ChatBubble', slug: 'chat-bubble', papel: 'Balões do usuário, do assistente e o estado digitando.' },
            { nome: 'DiffTexto', slug: 'diff-texto', papel: 'A sugestão, com o trecho reescrito marcado e as ações Aplicar e Recusar.' },
            { nome: 'Pill', slug: 'pill', papel: 'Os atalhos de mensagem.' },
            { nome: 'Textarea', slug: 'textarea', papel: 'O campo de envio, que cresce até 5 linhas.' },
            { nome: 'Button', slug: 'button', papel: 'O botão de enviar.' },
            { nome: 'Badge', slug: 'badge', papel: 'O resultado da sugestão: aplicada ou recusada.' },
          ]}
        />
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          Enter envia e Shift + Enter quebra a linha. A área de mensagens recebe foco para rolar pelo teclado e as mensagens novas são anunciadas sem
          interromper. Enquanto o assistente escreve, o envio fica bloqueado, mas o campo continua editável.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'messages', tipo: 'MensagemChat[]', obrigatoria: true, descricao: 'A conversa, da mais antiga para a mais nova.' },
            { nome: 'onSend', tipo: '(texto: string) => void', obrigatoria: true, descricao: 'Chamado ao enviar o campo ou tocar num atalho.' },
            { nome: 'typing', tipo: 'boolean', padrao: 'false', descricao: 'Mostra os três pontos e segura o envio.' },
            { nome: 'shortcuts', tipo: 'string[]', padrao: '[]', descricao: 'Atalhos de mensagem. O clique envia o texto direto.' },
            { nome: 'onApply', tipo: '(id: string) => void', descricao: 'Clique em Aplicar numa sugestão pendente.' },
            { nome: 'onReject', tipo: '(id: string) => void', descricao: 'Clique em Recusar numa sugestão pendente.' },
            { nome: 'title', tipo: 'string', padrao: "'Edição por chat'", descricao: 'Título do cabeçalho.' },
            { nome: 'subtitle', tipo: 'string', descricao: 'Linha de apoio, como o cargo e a empresa da vaga.' },
            { nome: 'meta', tipo: 'string', descricao: 'Metadado à direita do cabeçalho, como "CV-0427 · v3". Some abaixo de 420px.' },
            { nome: 'userAvatar', tipo: 'string', descricao: 'Foto usada nos balões do usuário.' },
            { nome: 'userName', tipo: 'string', descricao: 'Nome mostrado acima dos balões do usuário.' },
            { nome: 'placeholder', tipo: 'string', padrao: "'Peça um ajuste no currículo'", descricao: 'Texto do campo vazio.' },
            { nome: 'emptyText', tipo: 'ReactNode', padrao: 'convite a pedir um ajuste', descricao: 'Texto no meio do painel enquanto a conversa está vazia.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo e os atalhos.' },
            { nome: 'height', tipo: 'number', padrao: '440', descricao: 'Altura da área de mensagens, em px.' },
            { nome: 'headerAction', tipo: 'ReactNode', descricao: 'Conteúdo à direita do cabeçalho.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
        <Props
          titulo="MensagemChat"
          linhas={[
            { nome: 'id', tipo: 'string', obrigatoria: true, descricao: 'Identificador, devolvido em onApply e onReject.' },
            { nome: 'author', tipo: "'user' | 'assistant'", obrigatoria: true, descricao: 'Quem escreveu.' },
            { nome: 'text', tipo: 'ReactNode', descricao: 'Texto do balão.' },
            { nome: 'time', tipo: 'string', descricao: 'Hora já formatada.' },
            { nome: 'suggestion', tipo: "{ before: string; after: string; status?: 'pendente' | 'aplicada' | 'recusada' }", descricao: 'Proposta de alteração mostrada abaixo do balão.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Comparação de currículos ---------- */

const PALAVRAS_DA_VAGA = ['Figma', 'Pesquisa com usuários', 'Design system', 'Métricas de produto', 'Testes A/B', 'Acessibilidade']

function PaginaComparacao() {
  const [rodada, setRodada] = useState(0)

  return (
    <>
      <Exemplo
        disposicao="livre"
        fundo="suave"
        descricao="Com animated, o feixe de leitura varre o painel genérico e depois o ajustado quando a comparação entra na tela. Cada palavra ganha o seu status quando o feixe passa."
        codigo={`
import { ComparacaoCurriculos } from '@/ds/patterns/ComparacaoCurriculos'

<ComparacaoCurriculos
  animated
  keywords={[
    'Figma',
    'Pesquisa com usuários',
    'Design system',
    'Métricas de produto',
    'Testes A/B',
    'Acessibilidade',
  ]}
  genericMatches={['Figma', 'Design system']}
  genericMeta="CV-0427 · v1"
  fitcheckMeta="CV-0427 · v3"
/>
`}
      >
        <div className="flex flex-col gap-16">
          <Button variant="tertiary" size="sm" leftIcon={Refresh2} onClick={() => setRodada((atual) => atual + 1)} className="self-start">
            Repetir leitura
          </Button>
          <ComparacaoCurriculos
            key={rodada}
            animated
            keywords={PALAVRAS_DA_VAGA}
            genericMatches={['Figma', 'Design system']}
            genericMeta="CV-0427 · v1"
            fitcheckMeta="CV-0427 · v3"
          />
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Sem animated, a comparação já nasce no estado final. É também o que aparece com a preferência por menos movimento.">
        <Exemplo
          titulo="Estática, com textos próprios"
          disposicao="livre"
          fundo="suave"
          codigo={`
<ComparacaoCurriculos
  keywords={['SQL', 'Python', 'Power BI', 'Estatística']}
  genericMatches={['SQL']}
  genericTitle="Antes"
  fitcheckTitle="Depois"
  genericDescription="O currículo que você já enviava."
  fitcheckDescription="A versão desta vaga."
/>
`}
        >
          <ComparacaoCurriculos
            keywords={['SQL', 'Python', 'Power BI', 'Estatística']}
            genericMatches={['SQL']}
            genericTitle="Antes"
            fitcheckTitle="Depois"
            genericDescription="O currículo que você já enviava."
            fitcheckDescription="A versão desta vaga."
          />
        </Exemplo>
        <Exemplo titulo="Em contêiner estreito" descricao="Abaixo de 680px os painéis empilham e o divisor tracejado deita." fundo="suave">
          <div className="w-full max-w-ds-prosa" style={{ maxWidth: 380 }}>
            <ComparacaoCurriculos keywords={PALAVRAS_DA_VAGA} genericMatches={['Figma', 'Design system']} />
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Composição">
        <Composicao
          pecas={[
            { nome: 'Card', slug: 'card', papel: 'Painel simples no genérico e destaque, com borda vinho, no Fitcheck.' },
            { nome: 'TagEtiqueta', slug: 'tag-etiqueta', papel: 'As mesmas palavras nos dois lados: neutras antes da leitura, depois com status.' },
            { nome: 'Badge', slug: 'badge', papel: 'Os selos de resultado: "Barrado · 2 de 6" em vermelho e "Aprovado · 6 de 6" em verde.' },
            { nome: 'Progress', slug: 'progress', papel: 'Quanto da vaga cada currículo cobre.' },
            { nome: 'Cores', slug: 'cores', papel: 'Mostarda no feixe de leitura e vinho na borda do painel ajustado.' },
          ]}
        />
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'keywords', tipo: 'string[]', obrigatoria: true, descricao: 'Palavras-chave da vaga, as mesmas nos dois lados.' },
            { nome: 'genericMatches', tipo: 'string[]', obrigatoria: true, descricao: 'Quais delas o currículo genérico já traz.' },
            { nome: 'animated', tipo: 'boolean', padrao: 'false', descricao: 'O feixe de leitura varre um painel e depois o outro ao entrar na tela, uma única vez.' },
            { nome: 'genericTitle', tipo: 'string', padrao: "'Currículo genérico'", descricao: 'Título do painel da esquerda.' },
            { nome: 'fitcheckTitle', tipo: 'string', padrao: "'Com o Fitcheck'", descricao: 'Título do painel da direita.' },
            { nome: 'genericDescription', tipo: 'string', padrao: "'O mesmo arquivo para todas as vagas.'", descricao: 'Apoio do painel da esquerda.' },
            { nome: 'fitcheckDescription', tipo: 'string', padrao: "'Uma versão ajustada para esta vaga.'", descricao: 'Apoio do painel da direita.' },
            { nome: 'genericMeta', tipo: 'string', padrao: "'Versão base'", descricao: 'Metadado acima do título da esquerda.' },
            { nome: 'fitcheckMeta', tipo: 'string', padrao: "'Versão da vaga'", descricao: 'Metadado acima do título da direita.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Card de plano ---------- */

const RECURSOS = ['Análises ilimitadas', 'Edição por chat', 'Uma versão do currículo por vaga', { label: 'Carta de apresentação', included: false }]

function PaginaCardPlano() {
  const [periodo, setPeriodo] = useState<PeriodoPlano>('mensal')
  const [escolha, setEscolha] = useState<string | null>(null)

  return (
    <>
      <Exemplo
        disposicao="livre"
        fundo="suave"
        descricao="Troque o período: o preço desliza para o novo valor e o plano anual mostra a economia."
        codigo={`
import { GradePlanos } from '@/ds/patterns/CardPlano'

const [periodo, setPeriodo] = useState<PeriodoPlano>('mensal')

<GradePlanos period={periodo} onPeriodChange={setPeriodo} onSelect={(id, periodo) => assinar(id, periodo)} />
`}
      >
        <div className="flex flex-col gap-16">
          <GradePlanos period={periodo} onPeriodChange={setPeriodo} onSelect={(id, escolhido) => setEscolha(`${id}, ${escolhido}`)} />
          <p aria-live="polite" className="min-h-20 text-center text-ds-footnote text-ds-fg-muted">
            {escolha ? `Plano escolhido: ${escolha}` : ''}
          </p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O plano recomendado se destaca pela borda sólida vinho, pelo selo vinho e pelo CTA principal. Só um plano por grade deve ser recomendado.">
        <Exemplo
          disposicao="livre"
          fundo="suave"
          codigo={`
import { CardPlano } from '@/ds/patterns/CardPlano'

<CardPlano name="Sob medida" description="Para quem se candidata toda semana." priceMonthly={29} priceYearly={19} features={recursos} ctaLabel="Assinar" />
<CardPlano recommended … />
`}
        >
          <div className="grid grid-cols-1 gap-20 md:grid-cols-2">
            <CardPlano name="Sob medida" description="Padrão, sem destaque." priceMonthly={29} priceYearly={19} features={RECURSOS} ctaLabel="Assinar" />
            <CardPlano recommended name="Sob medida" description="Recomendado, com borda vinho e selo." priceMonthly={29} priceYearly={19} features={RECURSOS} ctaLabel="Assinar" />
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Exemplo disposicao="livre" fundo="suave" codigo={`<CardPlano period="anual" … />\n<CardPlano current … />\n<CardPlano loading … />`}>
          <div className="grid grid-cols-1 gap-20 md:grid-cols-3">
            <CardPlano period="anual" name="Anual" description="Preço por mês, cobrado uma vez por ano." priceMonthly={29} priceYearly={19} features={RECURSOS.slice(0, 2)} ctaLabel="Assinar" />
            <CardPlano current name="Plano atual" description="O CTA fica desabilitado." priceMonthly={0} priceYearly={0} features={RECURSOS.slice(0, 2)} ctaLabel="Começar" />
            <CardPlano loading name="Processando" description="Enquanto a assinatura é criada." priceMonthly={59} priceYearly={39} features={RECURSOS.slice(0, 2)} ctaLabel="Assinar" />
          </div>
        </Exemplo>
      </Secao>

      <Secao
        titulo="Linha de apoio e desconto"
        descricao="Por padrão o card descreve a cobrança e calcula a economia do anual. Com note e savings o texto vem do produto, e yearlyBadge repete a vantagem ao lado do seletor."
      >
        <Exemplo
          disposicao="livre"
          fundo="suave"
          codigo={`
import { GradePlanos } from '@/ds/patterns/CardPlano'

<GradePlanos
  yearlyBadge="−20%"
  plans={[
    { id: 'gratis', name: 'Grátis', description: 'Seus currículos salvos, sempre à mão.', priceMonthly: 0, priceYearly: 0, note: 'Com a sua conta', ctaLabel: 'Criar conta', features: recursos, recommended: true },
    { id: 'pro', name: 'Pro', description: 'Para quem está buscando vaga a sério.', priceMonthly: 24, priceYearly: 19, note: { mensal: 'Cancele quando quiser', anual: 'No plano anual' }, savings: '−20%', ctaLabel: 'Assinar o Pro', features: recursos },
  ]}
/>
`}
        >
          <GradePlanos
            defaultPeriod="anual"
            yearlyBadge="−20%"
            plans={[
              { id: 'visitante', name: 'Visitante', description: 'Para testar agora, sem cadastro.', priceMonthly: 0, priceYearly: 0, note: 'Sem criar conta', ctaLabel: 'Começar agora', features: RECURSOS.slice(0, 2) },
              { id: 'gratis', name: 'Grátis', description: 'Seus currículos salvos, sempre à mão.', priceMonthly: 0, priceYearly: 0, note: 'Com a sua conta', ctaLabel: 'Criar conta', features: RECURSOS.slice(0, 2), recommended: true },
              { id: 'pro', name: 'Pro', description: 'Para quem está buscando vaga a sério.', priceMonthly: 24, priceYearly: 19, note: { mensal: 'Cancele quando quiser', anual: 'No plano anual' }, savings: '−20%', ctaLabel: 'Assinar o Pro', features: RECURSOS.slice(0, 3) },
            ]}
          />
        </Exemplo>
      </Secao>

      <Secao titulo="Composição">
        <Composicao
          pecas={[
            { nome: 'Card', slug: 'card', papel: 'Simples nos planos comuns, destaque com borda vinho no recomendado.' },
            { nome: 'Button', slug: 'button', papel: 'CTA: tertiary, ou primary no plano recomendado.' },
            { nome: 'SegmentedControl', slug: 'segmented-control', papel: 'Mensal ou anual, na GradePlanos.' },
            { nome: 'Tipografia', slug: 'tipografia', papel: 'Preço com algarismos tabulares; selo e contador de recursos em rótulo de caixa alta.' },
            { nome: 'Icon', slug: 'visao-geral', papel: 'A marca de cada recurso.' },
          ]}
        />
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="CardPlano"
          linhas={[
            { nome: 'name', tipo: 'string', obrigatoria: true, descricao: 'Nome do plano.' },
            { nome: 'description', tipo: 'string', obrigatoria: true, descricao: 'Para quem o plano serve, em uma frase.' },
            { nome: 'priceMonthly', tipo: 'number', obrigatoria: true, descricao: 'Preço por mês no pagamento mensal, em reais.' },
            { nome: 'priceYearly', tipo: 'number', obrigatoria: true, descricao: 'Preço por mês no pagamento anual, em reais.' },
            { nome: 'period', tipo: "'mensal' | 'anual'", padrao: "'mensal'", descricao: 'Qual preço mostrar.' },
            { nome: 'note', tipo: "string | { mensal?: string; anual?: string }", padrao: 'descrição da cobrança', descricao: 'Linha de apoio sob o preço, igual nos dois períodos ou uma por período.' },
            { nome: 'savings', tipo: 'string', padrao: 'calculada dos preços', descricao: 'Economia do anual, como "−20%". Aparece em verde ao lado da linha de apoio.' },
            { nome: 'features', tipo: '(string | { label: string; included?: boolean })[]', obrigatoria: true, descricao: 'Recursos. Com included false, o item aparece apagado.' },
            { nome: 'ctaLabel', tipo: 'string', obrigatoria: true, descricao: 'Texto do botão.' },
            { nome: 'onSelect', tipo: '() => void', descricao: 'Clique no botão.' },
            { nome: 'recommended', tipo: 'boolean', padrao: 'false', descricao: 'Borda sólida vinho, selo vinho e CTA primary.' },
            { nome: 'badge', tipo: 'string', padrao: "'Recomendado'", descricao: 'Texto do selo do recomendado.' },
            { nome: 'current', tipo: 'boolean', padrao: 'false', descricao: 'Plano que a pessoa já tem: desabilita o CTA.' },
            { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Indicador no CTA.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do card.' },
          ]}
        />
        <Props
          titulo="GradePlanos"
          linhas={[
            { nome: 'plans', tipo: 'PlanoDaGrade[]', padrao: '3 planos de exemplo', descricao: 'Os planos: as props do CardPlano mais um id.' },
            { nome: 'period', tipo: "'mensal' | 'anual'", descricao: 'Período, no modo controlado.' },
            { nome: 'defaultPeriod', tipo: "'mensal' | 'anual'", padrao: "'mensal'", descricao: 'Período inicial no modo não controlado.' },
            { nome: 'onPeriodChange', tipo: '(periodo: PeriodoPlano) => void', descricao: 'Chamado ao trocar o período.' },
            { nome: 'onSelect', tipo: '(id: string, periodo: PeriodoPlano) => void', descricao: 'Clique no CTA de um plano.' },
            { nome: 'currentPlan', tipo: 'string', descricao: 'Id do plano que a pessoa já tem.' },
            { nome: 'yearlyBadge', tipo: 'string', descricao: 'Selo ao lado do seletor com a vantagem do anual, como "−20%".' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- FAQ ---------- */

const PERGUNTAS: PerguntaFAQ[] = [
  {
    question: 'O Fitcheck inventa experiência no meu currículo?',
    answer: 'Não. Cada ajuste parte de algo que você já escreveu ou confirmou no chat. Quando a vaga pede algo que não está no seu histórico, o Fitcheck pergunta antes de incluir.',
  },
  {
    question: 'Como a nota de aderência é calculada?',
    answer: 'A nota compara as palavras-chave e os requisitos da vaga com o que aparece no seu currículo, e pesa mais o que a vaga marca como obrigatório.',
  },
  {
    question: 'Preciso de um currículo diferente para cada vaga?',
    answer: 'Você mantém um currículo base. Para cada vaga, o Fitcheck guarda uma versão ajustada, que você pode baixar em PDF ou voltar a editar.',
  },
  {
    question: 'O PDF passa nos sistemas de triagem?',
    answer: 'Sim. O arquivo sai em uma coluna, com texto selecionável e títulos padrão, que é o formato lido sem erro pelos sistemas de triagem mais usados.',
  },
  {
    question: 'Posso cancelar quando quiser?',
    answer: 'Pode. O plano gratuito não pede cartão, e os pagos são cancelados em dois toques, sem multa. As versões que você já criou continuam disponíveis.',
  },
]

const CONTATO = {
  title: 'Não achou a resposta?',
  description: 'A equipe responde em até um dia útil.',
  actionLabel: 'Falar com a gente',
  people: [
    { name: 'Camila Rocha', src: '/avatares/camila.webp' },
    { name: 'Lucas Prado', src: '/avatares/lucas.webp' },
    { name: 'Marina Costa', src: '/avatares/marina.webp' },
  ],
}

function PaginaFAQ() {
  const [chamado, setChamado] = useState(false)

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { FAQ } from '@/ds/patterns/FAQ'

<FAQ
  title="Perguntas frequentes"
  highlight="frequentes"
  description="O que as pessoas mais perguntam antes de ajustar o primeiro currículo."
  items={[
    {
      question: 'O Fitcheck inventa experiência no meu currículo?',
      answer: 'Não. Cada ajuste parte de algo que você já escreveu.',
    },
  ]}
  contact={{
    title: 'Não achou a resposta?',
    actionLabel: 'Falar com a gente',
    onAction: abrirContato,
  }}
/>
`}
      >
        <div className="flex flex-col gap-12">
          <FAQ
            description="O que as pessoas mais perguntam antes de ajustar o primeiro currículo."
            items={PERGUNTAS}
            contact={{ ...CONTATO, onAction: () => setChamado(true) }}
          />
          <p aria-live="polite" className="min-h-20 text-ds-footnote text-ds-fg-muted">
            {chamado ? 'Ação disparada: contact.onAction()' : ''}
          </p>
        </div>
      </Exemplo>

      <Secao
        titulo="Variantes"
        descricao="Lado a lado para páginas largas; empilhado para colunas de texto e telas pequenas; colunas para dividir muitas perguntas em duas listas. Lado a lado e colunas viram uma coluna só abaixo de 760px."
      >
        <Exemplo
          titulo="Colunas"
          descricao="As duas colunas são um acordeão só: as setas passam de uma para a outra e, sem multiple, abrir uma pergunta fecha a anterior."
          disposicao="livre"
          codigo={`<FAQ layout="colunas" title="Perguntas frequentes" highlight="frequentes" items={perguntas} defaultOpen={null} />`}
        >
          <FAQ layout="colunas" items={[...PERGUNTAS, { question: 'Em quanto tempo fica pronto?', answer: 'A nota e a análise saem em cerca de 10 segundos. O ajuste por chat é feito na hora.' }]} defaultOpen={null} />
        </Exemplo>
        <Exemplo
          titulo="Sem cabeçalho"
          descricao="Quando a página já dá o título da seção (com o SecaoPagina, por exemplo), header false deixa só as perguntas. Ligue as duas partes com aria-labelledby."
          disposicao="livre"
          codigo={`
<SecaoPagina id="perguntas" eyebrow="Perguntas" title="Perguntas frequentes">
  <FAQ layout="colunas" header={false} aria-labelledby="perguntas-titulo" items={perguntas} defaultOpen={null} />
</SecaoPagina>
`}
        >
          <FAQ layout="colunas" header={false} aria-label="Perguntas sobre os planos" items={PERGUNTAS.slice(1)} defaultOpen={null} />
        </Exemplo>
        <Exemplo
          titulo="Empilhado"
          disposicao="livre"
          codigo={`<FAQ layout="empilhado" title="Dúvidas sobre os planos" highlight="planos" items={perguntas} contact={contato} />`}
        >
          <div className="mx-auto w-full max-w-ds-prosa">
            <FAQ layout="empilhado" title="Dúvidas sobre os planos" highlight="planos" items={PERGUNTAS.slice(2)} contact={CONTATO} defaultOpen={null} />
          </div>
        </Exemplo>
        <Exemplo titulo="Só as perguntas, abrindo várias" disposicao="livre" codigo={`<FAQ multiple layout="empilhado" title="Antes de começar" highlight="começar" items={perguntas} />`}>
          <div className="mx-auto w-full max-w-ds-prosa">
            <FAQ multiple layout="empilhado" title="Antes de começar" highlight="começar" items={PERGUNTAS.slice(0, 3)} />
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Composição">
        <Composicao
          pecas={[
            { nome: 'Accordion', slug: 'accordion', papel: 'As perguntas, numeradas.' },
            { nome: 'Card', slug: 'card', papel: 'A chamada de contato.' },
            { nome: 'AvatarGroup', slug: 'avatar-group', papel: 'Quem responde.' },
            { nome: 'Button', slug: 'button', papel: 'A ação de contato.' },
          ]}
        />
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'items', tipo: '{ question: string; answer: ReactNode }[]', obrigatoria: true, descricao: 'Perguntas e respostas.' },
            { nome: 'title', tipo: 'string', padrao: "'Perguntas frequentes'", descricao: 'Título da seção.' },
            { nome: 'eyebrow', tipo: 'string', padrao: 'contagem de perguntas', descricao: 'Rótulo pequeno acima do título, como "FAQ · 5 perguntas".' },
            { nome: 'highlight', tipo: 'string', padrao: "'frequentes'", descricao: 'Trecho do título que recebe o destaque. Precisa estar contido no título.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de apoio abaixo do título.' },
            { nome: 'contact', tipo: '{ title: string; description?: string; actionLabel: string; onAction?: () => void; people?: { name: string; src?: string }[] }', descricao: 'Chamada de contato. Sem ela, só as perguntas aparecem.' },
            { nome: 'layout', tipo: "'lado' | 'empilhado' | 'colunas'", padrao: "'lado'", descricao: 'Título ao lado das perguntas, tudo em uma coluna, ou título em cima e perguntas em duas colunas.' },
            { nome: 'header', tipo: 'boolean', padrao: 'true', descricao: 'Com false, sai rótulo, título e descrição: a página dá o título.' },
            { nome: 'aria-label / aria-labelledby', tipo: 'string', descricao: 'Nome da seção quando header é false.' },
            { nome: 'defaultOpen', tipo: 'number | null', padrao: '0', descricao: 'Posição da pergunta que começa aberta.' },
            { nome: 'multiple', tipo: 'boolean', padrao: 'false', descricao: 'Deixa abrir várias respostas ao mesmo tempo.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Faixa de CTA ---------- */

const NOMES_DAS_FAIXAS: Record<FaixaCTAVariant, string> = { clara: 'Clara', creme: 'Creme', vinho: 'Vinho', marinho: 'Marinho' }

function PaginaFaixaCTA() {
  const [variante, setVariante] = useState<FaixaCTAVariant>('clara')
  const [cliques, setCliques] = useState(0)

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { FaixaCTA } from '@/ds/patterns/FaixaCTA'

<FaixaCTA
  variant="${variante}"
  eyebrow="Análise grátis · 10 s"
  title="Seu currículo, sob medida para cada vaga"
  highlight="sob medida"
  description="Cole a vaga, envie o currículo e veja a nota de aderência em 10 segundos."
  primaryLabel="Analisar meu currículo"
  secondaryLabel="Ver um exemplo"
  note="Grátis para começar, sem cartão."
  onPrimaryClick={comecar}
/>
`}
      >
        <div className="flex flex-col gap-16">
          <SegmentedControl
            aria-label="Variante"
            size="sm"
            value={variante}
            onValueChange={(valor) => setVariante(valor as FaixaCTAVariant)}
            options={(Object.keys(NOMES_DAS_FAIXAS) as FaixaCTAVariant[]).map((valor) => ({ value: valor, label: NOMES_DAS_FAIXAS[valor] }))}
            className="self-start"
          />
          <FaixaCTA
            variant={variante}
            eyebrow="Análise grátis · 10 s"
            title="Seu currículo, sob medida para cada vaga"
            highlight="sob medida"
            description="Cole a vaga, envie o currículo e veja a nota de aderência em 10 segundos."
            primaryLabel="Analisar meu currículo"
            secondaryLabel="Ver um exemplo"
            note={cliques > 0 ? `Clique registrado ${cliques} ${cliques === 1 ? 'vez' : 'vezes'}.` : 'Grátis para começar, sem cartão.'}
            onPrimaryClick={() => setCliques((atual) => atual + 1)}
          />
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Clara (papel) e creme para o meio da página; vinho e marinho, blocos de cor sólidos, para o fechamento. Nos blocos o botão principal é o claro, e o destaque do título segue em tom mais baixo.">
        <div className="flex flex-col gap-16">
          {(Object.keys(NOMES_DAS_FAIXAS) as FaixaCTAVariant[]).map((valor) => (
            <Exemplo key={valor} titulo={NOMES_DAS_FAIXAS[valor]} disposicao="livre" codigo={`
<FaixaCTA
  variant="${valor}"
  title="Pronto para tirar as medidas?"
  highlight="medidas"
  primaryLabel="Começar agora"
  secondaryLabel="Ver planos"
/>
`}>
              <FaixaCTA
                variant={valor}
                title="Pronto para tirar as medidas?"
                highlight="medidas"
                description="A primeira análise leva menos tempo que ler esta frase duas vezes."
                primaryLabel="Começar agora"
                secondaryLabel="Ver planos"
              />
            </Exemplo>
          ))}
          <Exemplo titulo="Alinhada à esquerda, sem secundário" disposicao="livre" codigo={`<FaixaCTA align="esquerda" title="Uma versão por vaga" highlight="por vaga" primaryLabel="Criar a primeira" />`}>
            <FaixaCTA
              align="esquerda"
              title="Uma versão por vaga"
              highlight="por vaga"
              description="Guarde um currículo para cada candidatura e volte a ele quando o recrutador ligar."
              primaryLabel="Criar a primeira"
            />
          </Exemplo>
        </div>
      </Secao>

      <Secao titulo="Composição">
        <Composicao
          pecas={[
            { nome: 'Button', slug: 'button', papel: 'O principal é primary e o secundário, tertiary.' },
            { nome: 'Tipografia', slug: 'tipografia', papel: 'Título em h2 com o trecho de destaque em cinza quente, rótulo em caixa alta e nota pequena.' },
            { nome: 'Cores', slug: 'cores', papel: 'Papel, creme ou um bloco sólido (vinho, marinho), iguais nos dois temas. Nunca gradiente.' },
          ]}
        />
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'title', tipo: 'string', obrigatoria: true, descricao: 'A frase da faixa.' },
            { nome: 'primaryLabel', tipo: 'string', obrigatoria: true, descricao: 'Texto do botão principal.' },
            { nome: 'variant', tipo: "'clara' | 'creme' | 'vinho' | 'marinho'", padrao: "'clara'", descricao: 'Fundo da faixa: papel, creme ou um bloco de cor sólido.' },
            { nome: 'eyebrow', tipo: 'string', descricao: 'Rótulo pequeno acima do título.' },
            { nome: 'highlight', tipo: 'string', descricao: 'Trecho do título que recebe o destaque. Precisa estar contido no título.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de apoio.' },
            { nome: 'onPrimaryClick', tipo: '() => void', descricao: 'Clique no botão principal.' },
            { nome: 'secondaryLabel', tipo: 'string', descricao: 'Texto do botão secundário. Sem ele, o botão não aparece.' },
            { nome: 'onSecondaryClick', tipo: '() => void', descricao: 'Clique no botão secundário.' },
            { nome: 'note', tipo: 'ReactNode', descricao: 'Linha pequena abaixo dos botões.' },
            { nome: 'align', tipo: "'centro' | 'esquerda'", padrao: "'centro'", descricao: 'Alinhamento do conteúdo.' },
            { nome: 'headingLevel', tipo: '2 | 3 | 4', padrao: '2', descricao: 'Nível do título.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes da faixa.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Depoimento ---------- */

const DEPOIMENTOS = [
  {
    quote: 'Eu mandava o mesmo PDF para tudo. Na primeira vaga que ajustei pelo Fitcheck, me chamaram para entrevista em quatro dias.',
    name: 'Júlia Andrade',
    role: 'Designer de produto',
    avatar: '/avatares/julia.webp',
    result: 'Aderência 54 → 88',
  },
  {
    quote: 'O que me ganhou foi não inventar nada. Ele perguntou se eu já tinha feito teste A/B antes de escrever.',
    name: 'Rafael Moura',
    role: 'Analista de dados',
    avatar: '/avatares/rafael.webp',
    result: '3 entrevistas em um mês',
  },
  {
    quote: 'As tags mostram na hora o que falta. Parei de adivinhar o que o recrutador queria ler.',
    name: 'Camila Rocha',
    role: 'Gerente de marketing',
    avatar: '/avatares/camila.webp',
  },
  {
    quote: 'Pedi no chat para encurtar o resumo e ele me mostrou o antes e o depois. Aceitei duas trocas e recusei uma. Simples assim.',
    name: 'Lucas Prado',
    role: 'Desenvolvedor front-end',
    avatar: '/avatares/lucas.webp',
    result: 'Aderência 61 → 92',
  },
  {
    quote: 'Estava mudando de área e não sabia como contar a minha história. Hoje tenho uma versão para cada tipo de vaga.',
    name: 'Marina Costa',
    role: 'Em transição para UX',
    avatar: '/avatares/marina.webp',
    result: '5 versões criadas',
  },
  {
    quote: 'Dez segundos para saber se vale a pena me candidatar. Economizei muitas noites.',
    name: 'Pedro Lima',
    role: 'Engenheiro de produção',
    avatar: '/avatares/pedro.webp',
  },
]

function PaginaDepoimento() {
  const [atual, setAtual] = useState(0)
  const pessoa = DEPOIMENTOS[atual]

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { Depoimento } from '@/ds/patterns/Depoimento'

<Depoimento
  variant="destaque"
  quote="Eu mandava o mesmo PDF para tudo. Na primeira vaga que ajustei, me chamaram em quatro dias."
  name="Júlia Andrade"
  role="Designer de produto"
  avatar="/avatares/julia.webp"
  result="Aderência 54 → 88"
/>
`}
      >
        <div className="flex flex-col gap-16">
          <SegmentedControl
            aria-label="Pessoa"
            size="sm"
            value={String(atual)}
            onValueChange={(valor) => setAtual(Number(valor))}
            options={[0, 1, 3].map((indice) => ({ value: String(indice), label: DEPOIMENTOS[indice].name.split(' ')[0] }))}
            className="self-start"
          />
          <Depoimento variant="destaque" {...pessoa} />
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Card para grades e murais; destaque para abrir uma seção. Os dois são neutros, e o resultado entra como metadado em rótulo.">
        <Exemplo
          titulo="Card"
          disposicao="livre"
          fundo="suave"
          codigo={`
<Depoimento
  quote="O que me ganhou foi não inventar nada."
  name="Rafael Moura"
  role="Analista de dados"
  avatar="/avatares/rafael.webp"
  result="3 entrevistas em um mês"
/>
`}
        >
          <div className="grid grid-cols-1 gap-20 md:grid-cols-2">
            <Depoimento {...DEPOIMENTOS[1]} />
            <Depoimento {...DEPOIMENTOS[2]} />
          </div>
        </Exemplo>
        <Exemplo
          titulo="Mural"
          descricao="Colunas de alturas livres. Passe o mouse: o cartão sobe 2px e ganha sombra."
          disposicao="livre"
          fundo="suave"
          codigo={`
import { MuralDepoimentos } from '@/ds/patterns/Depoimento'

<MuralDepoimentos items={depoimentos} columns={3} />
`}
        >
          <MuralDepoimentos items={DEPOIMENTOS} />
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Exemplo titulo="Sem foto e sem selo" disposicao="livre" fundo="suave" codigo={`<Depoimento quote="…" name="Ana Beatriz Souza" role="Recrutadora" />`}>
          <div className="grid grid-cols-1 gap-20 md:grid-cols-2">
            <Depoimento quote="Recebo currículos mais fáceis de ler. Dá para ver em segundos se a pessoa atende a vaga." name="Ana Beatriz Souza" role="Recrutadora" />
            <Depoimento variant="destaque" quote="Recebo currículos mais fáceis de ler." name="Ana Beatriz Souza" role="Recrutadora" />
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Composição">
        <Composicao
          pecas={[
            { nome: 'Avatar', slug: 'avatar', papel: 'A foto de quem fala, com iniciais de reserva.' },
            { nome: 'Tipografia', slug: 'tipografia', papel: 'A fala em corpo de texto e o resultado em rótulo, caixa alta.' },
            { nome: 'Movimento', slug: 'movimento', papel: 'Mola suave na elevação do hover, desligada com menos movimento.' },
          ]}
        />
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="Depoimento"
          linhas={[
            { nome: 'quote', tipo: 'string', obrigatoria: true, descricao: 'A fala, sem aspas.' },
            { nome: 'name', tipo: 'string', obrigatoria: true, descricao: 'Nome de quem fala.' },
            { nome: 'role', tipo: 'string', obrigatoria: true, descricao: 'Cargo, e empresa se fizer sentido.' },
            { nome: 'variant', tipo: "'card' | 'destaque'", padrao: "'card'", descricao: 'Cartão de mural ou bloco grande.' },
            { nome: 'avatar', tipo: 'string', descricao: 'Endereço da foto.' },
            { nome: 'result', tipo: 'string', descricao: 'Resultado medido, mostrado como metadado: "Aderência 54 → 88".' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
        <Props
          titulo="MuralDepoimentos"
          linhas={[
            { nome: 'items', tipo: 'DepoimentoProps[]', obrigatoria: true, descricao: 'Os depoimentos, sem variant.' },
            { nome: 'columns', tipo: '2 | 3', padrao: '3', descricao: 'Colunas na largura máxima. Cai para 2 e 1 conforme o contêiner.' },
            { nome: 'aria-label', tipo: 'string', padrao: "'Depoimentos'", descricao: 'Nome da lista para leitores de tela.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Grid bento ---------- */

function PaginaGridBento() {
  const [comecou, setComecou] = useState(false)

  return (
    <>
      <Exemplo
        disposicao="livre"
        descricao="Passe o mouse em cada célula: ela sobe 2px e o objeto de dentro vai para o estado final. Os loops só rodam com a célula na tela."
        codigo={`
import { BentoFitcheck } from '@/ds/patterns/GridBento'

<BentoFitcheck onStart={comecar} />
`}
      >
        <div className="flex flex-col gap-12">
          <BentoFitcheck onStart={() => setComecou(true)} />
          <p aria-live="polite" className="min-h-20 text-ds-footnote text-ds-fg-muted">
            {comecou ? 'Ação disparada: onStart()' : ''}
          </p>
        </div>
      </Exemplo>

      <Secao
        titulo="Montando uma grade"
        descricao="A grade segue a largura do contêiner: 1 coluna abaixo de 520px, 2 colunas até 760px e 4 ou 6 colunas acima disso. Cada célula diz quantas colunas e linhas ocupa."
      >
        <Exemplo
          disposicao="livre"
          codigo={`
import { GridBento, CelulaBento } from '@/ds/patterns/GridBento'
import { BarrasSubindo, ReguaMedindo } from '@/ds/patterns/bentoAnimacoes'

<GridBento columns={6} rowHeight={200}>
  <CelulaBento colSpan={3} label="01 · Nota" title="Nota em 10 segundos" visual={<BarrasSubindo />} />
  <CelulaBento colSpan={3} tone="creme" label="02 · Aderência" title="Medida de aderência" visual={<ReguaMedindo />} />
  <CelulaBento colSpan={3} tone="vinho" title="Tom vinho" />
  <CelulaBento colSpan={3} tone="marinho" title="Tom marinho" />
  <CelulaBento colSpan={3} tone="musgo" title="Tom musgo" />
  <CelulaBento colSpan={3} tone="mostarda" title="Tom mostarda" />
</GridBento>
`}
        >
          <GridBento columns={6} rowHeight={200}>
            <CelulaBento colSpan={3} label="01 · Nota" title="Nota em 10 segundos" description="colSpan 3, com BarrasSubindo." visual={<BarrasSubindo />} />
            <CelulaBento colSpan={3} tone="creme" label="02 · Aderência" title="Medida de aderência" description="colSpan 3, tom creme, com ReguaMedindo." visual={<ReguaMedindo />} />
            <CelulaBento colSpan={3} tone="vinho" label="03 · Bloco" title="Tom vinho" description="Bloco sólido: texto, rótulo e bordas passam a ler a cor de texto do bloco." />
            <CelulaBento colSpan={3} tone="marinho" label="04 · Bloco" title="Tom marinho" description="O mesmo bloco nos dois temas." />
            <CelulaBento colSpan={3} tone="musgo" label="05 · Bloco" title="Tom musgo" description="Use um bloco por assunto, nunca dois em gradiente." />
            <CelulaBento colSpan={3} tone="mostarda" label="06 · Bloco" title="Tom mostarda" description="O único bloco com texto em tinta." />
          </GridBento>
        </Exemplo>
      </Secao>

      <Secao
        titulo="Microanimações"
        descricao="Cinco objetos prontos, cada um com o seu loop e a sua reação ao hover. Barras e linhas são neutras; o vinho marca a nota e as tags adicionadas pelo Fitcheck, e a mostarda, o feixe de leitura e o trecho reescrito. Com a preferência por menos movimento, todos ficam parados no estado final."
      >
        <GridBento columns={6} rowHeight={220}>
          <CelulaBento colSpan={2} title="BarrasSubindo" description="Sobem em sequência; a última é a nota. No hover, ficam no topo." visual={<BarrasSubindo />} />
          <CelulaBento colSpan={2} title="TagsEntrando" description="Entram uma a uma, com o contador. No hover, todas à mostra." visual={<TagsEntrando size="sm" tags={[{ label: 'Figma' }, { label: 'SQL' }, { label: 'Métricas', added: true }]} />} />
          <CelulaBento colSpan={2} title="ReguaMedindo" description="O ponteiro para em valores diferentes. No hover, vai à maior medida." visual={<ReguaMedindo />} />
          <CelulaBento colSpan={3} title="FeixeLendo" description="O feixe desce pelas linhas e marca as reescritas. No hover, a leitura fica completa." visual={<FeixeLendo />} />
          <CelulaBento colSpan={3} title="DiffReescrevendo" description="O trecho antigo é riscado e o novo entra marcado. No hover, a troca fica à mostra." visual={<DiffReescrevendo className="w-full" />} />
        </GridBento>
      </Secao>

      <Secao titulo="Composição">
        <Composicao
          pecas={[
            { nome: 'TagEtiqueta', slug: 'tag-etiqueta', papel: 'As tags que entram uma a uma, com as adicionadas pelo Fitcheck em vinho.' },
            { nome: 'MedidorFita', slug: 'medidor-fita', papel: 'A régua cujo ponteiro vai de uma medida a outra.' },
            { nome: 'CartaoCurriculo3D', slug: 'cartao-curriculo-3d', papel: 'O objeto da célula marinho "Uma versão por vaga", no acabamento papel.' },
            { nome: 'ChatBubble', slug: 'chat-bubble', papel: 'Os balões da célula "Edição por chat".' },
            { nome: 'Button', slug: 'button', papel: 'O CTA primary da célula "R$ 0 para começar".' },
            { nome: 'Movimento', slug: 'movimento', papel: 'Mola suave na elevação do hover das células.' },
          ]}
        />
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          As microanimações são decorativas e ficam fora da leitura de tela: o que conta está no título e na descrição de cada célula. Os loops param
          quando a célula sai da tela e não rodam com a preferência por menos movimento, caso em que a célula também não se eleva no hover.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="GridBento"
          linhas={[
            { nome: 'columns', tipo: '4 | 6', padrao: '4', descricao: 'Colunas na largura cheia.' },
            { nome: 'rowHeight', tipo: 'number', padrao: '232', descricao: 'Altura mínima de cada linha, em px.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'As células.' },
          ]}
        />
        <Props
          titulo="CelulaBento"
          linhas={[
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título da célula.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de apoio.' },
            { nome: 'colSpan', tipo: '1 | 2 | 3 | 4 | 6', padrao: '1', descricao: 'Colunas ocupadas na largura cheia.' },
            { nome: 'rowSpan', tipo: '1 | 2', padrao: '1', descricao: 'Linhas ocupadas, a partir de 2 colunas.' },
            { nome: 'tabletColSpan', tipo: '1 | 2', descricao: 'Colunas na grade de 2 colunas. Por padrão, 2 quando colSpan passa de 1.' },
            { nome: 'tone', tipo: "'papel' | 'creme' | 'vinho' | 'marinho' | 'musgo' | 'mostarda'", padrao: "'papel'", descricao: 'Fundo da célula: papel, creme ou um dos quatro blocos sólidos, iguais nos dois temas.' },
            { nome: 'label', tipo: 'string', descricao: 'Rótulo pequeno acima do título, como "01 · Nota".' },
            { nome: 'visual', tipo: 'ReactNode', descricao: 'O objeto da célula: uma microanimação, uma ilustração, um número.' },
            { nome: 'visualPosition', tipo: "'base' | 'topo' | 'lado'", padrao: "'base'", descricao: 'Onde o objeto fica em relação ao texto.' },
            { nome: 'headingLevel', tipo: '2 | 3 | 4', padrao: '3', descricao: 'Nível do título.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Conteúdo extra abaixo da descrição, como um botão.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes da célula.' },
          ]}
        />
        <Props
          titulo="Microanimações"
          linhas={[
            { nome: 'BarrasSubindo.bars', tipo: 'number', padrao: '7', descricao: 'Quantidade de barras, de 3 a 9.' },
            { nome: 'BarrasSubindo.value', tipo: 'number', padrao: '88', descricao: 'Nota mostrada sobre a última barra.' },
            { nome: 'TagsEntrando.tags', tipo: '{ label: string; added?: boolean }[]', padrao: '5 palavras de exemplo', descricao: 'Palavras da vaga, na ordem em que entram. Com added, a tag entra com o contorno vinho.' },
            { nome: 'TagsEntrando.interval', tipo: 'number', padrao: '700', descricao: 'Tempo entre uma tag e a próxima, em ms.' },
            { nome: 'TagsEntrando.size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Tamanho das tags.' },
            { nome: 'ReguaMedindo.values', tipo: 'number[]', padrao: '[62, 88, 47, 94, 76]', descricao: 'Valores em que o ponteiro para.' },
            { nome: 'ReguaMedindo.interval', tipo: 'number', padrao: '2400', descricao: 'Tempo parado em cada valor, em ms.' },
            { nome: 'FeixeLendo.lines', tipo: 'number[]', padrao: '[0.92, 0.74, 0.86, 0.6, 0.8]', descricao: 'Largura de cada linha do documento, de 0 a 1.' },
            { nome: 'FeixeLendo.rewritten', tipo: 'number[]', padrao: '[1, 3]', descricao: 'Posições das linhas reescritas, que ficam marcadas em mostarda.' },
            { nome: 'FeixeLendo.interval', tipo: 'number', padrao: '520', descricao: 'Tempo de leitura de cada linha, em ms.' },
            { nome: 'DiffReescrevendo.swaps', tipo: '{ before: string; after: string; rest: string }[]', padrao: '3 trocas de exemplo', descricao: 'Trocas mostradas em sequência.' },
            { nome: 'DiffReescrevendo.interval', tipo: 'number', padrao: '1700', descricao: 'Tempo de cada passo, em ms.' },
            { nome: 'BentoFitcheck.onStart', tipo: '() => void', descricao: 'Clique no botão da célula "R$ 0 para começar".' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'card-analise',
    titulo: 'Card de análise',
    grupo: 'Patterns',
    descricao: 'Resume uma análise: nota de aderência, palavras da vaga com status e os pontos a ajustar, numerados.',
    Conteudo: PaginaCardAnalise,
  },
  {
    slug: 'preview-curriculo',
    titulo: 'Preview de currículo',
    grupo: 'Patterns',
    descricao: 'A folha do currículo em miniatura fiel, com os trechos reescritos marcados e a origem de cada mudança na margem.',
    Conteudo: PaginaPreviewCurriculo,
  },
  {
    slug: 'painel-chat',
    titulo: 'Painel de chat de edição',
    grupo: 'Patterns',
    descricao: 'Conversa para ajustar o currículo: a pessoa pede, o assistente propõe e nada muda antes do Aplicar.',
    Conteudo: PaginaPainelChat,
  },
  {
    slug: 'comparacao-curriculos',
    titulo: 'Comparação de currículos',
    grupo: 'Patterns',
    descricao: 'O currículo genérico e a versão do Fitcheck lado a lado, varridos pelo mesmo feixe de leitura.',
    Conteudo: PaginaComparacao,
  },
  {
    slug: 'card-plano',
    titulo: 'Card de plano',
    grupo: 'Patterns',
    descricao: 'Um plano com preço mensal ou anual, recursos e CTA, e a grade que reúne os três.',
    Conteudo: PaginaCardPlano,
  },
  {
    slug: 'faq',
    titulo: 'FAQ',
    grupo: 'Patterns',
    descricao: 'Perguntas frequentes em acordeão, com uma chamada de contato para quem não achou a resposta.',
    Conteudo: PaginaFAQ,
  },
  {
    slug: 'faixa-cta',
    titulo: 'Faixa de CTA',
    grupo: 'Patterns',
    descricao: 'Fecha uma página com uma frase e um botão principal, sobre papel, creme ou um bloco de cor sólido.',
    Conteudo: PaginaFaixaCTA,
  },
  {
    slug: 'depoimento',
    titulo: 'Depoimento',
    grupo: 'Patterns',
    descricao: 'A fala de quem usou o Fitcheck, com foto, cargo e o resultado medido em destaque.',
    Conteudo: PaginaDepoimento,
  },
  {
    slug: 'grid-bento',
    titulo: 'Grid bento',
    grupo: 'Patterns',
    descricao: 'Grade de células de tamanhos variados, em papel ou em bloco de cor sólido, cada uma com a sua microanimação em loop.',
    Conteudo: PaginaGridBento,
  },
]
