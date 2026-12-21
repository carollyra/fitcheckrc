import { useMotionValue } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { CampoAnalise } from '../../components/CampoAnalise'
import { SegmentedControl } from '../../components/SegmentedControl'
import { Slider } from '../../components/Slider'
import { VideoVisivel } from '../../midia/VideoVisivel'
import { Nuvem3D } from '../../patterns/Nuvem3D'
import { MiniArquivo, MiniChipAcao, MiniContagem, MiniCurriculo, MiniNota, MiniVaga, type MiniCurriculoFinish } from '../../patterns/NuvemMiniaturas'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

const FONTES = [
  { src: '/por-que-video.webm', type: 'video/webm' },
  { src: '/por-que-video.mp4', type: 'video/mp4' },
]
const POSTER = '/por-que-video-poster.webp'
const ALT = 'Pessoa candidata conversando com quem recruta, numa entrevista de emprego.'

/* ---------- Campo de análise ---------- */

function PaginaCampoAnalise() {
  const [enviado, setEnviado] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(false)

  const simular = (texto: string) => {
    setCarregando(true)
    window.setTimeout(() => {
      setCarregando(false)
      setEnviado(texto)
    }, 1400)
  }

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { CampoAnalise } from '@/ds/components/CampoAnalise'

<CampoAnalise
  attach
  emptyError="Cole a descrição da vaga para continuar."
  hint="3 análises grátis por dia"
  onSubmit={({ text, file }) => analisar(text, file)}
/>
`}
      >
        <div className="mx-auto flex w-full max-w-ds-prosa flex-col gap-12">
          <CampoAnalise
            attach
            loading={carregando}
            emptyError="Cole a descrição da vaga para continuar."
            hint={enviado ? `Enviado: ${enviado.slice(0, 48)}${enviado.length > 48 ? '…' : ''}` : 'Enter envia. Shift + Enter quebra a linha.'}
            onSubmit={({ text }) => simular(text)}
          />
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Com ou sem o anexo do currículo, e com o texto do botão trocado.">
        <Variantes colunas={2}>
          <Variante rotulo="padrão">
            <CampoAnalise />
          </Variante>
          <Variante rotulo="attach">
            <CampoAnalise attach />
          </Variante>
          <Variante rotulo="submitLabel + hint">
            <CampoAnalise submitLabel="Comparar" hint="Aceita link ou texto" />
          </Variante>
          <Variante rotulo="attachLabel">
            <CampoAnalise attach attachLabel="Anexar PDF" placeholder="Cole o texto da vaga" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos" descricao="`lg` é o do hero. `md` cabe em cards e barras.">
        <Variantes colunas={2}>
          <Variante rotulo="md">
            <CampoAnalise size="md" attach />
          </Variante>
          <Variante rotulo="lg">
            <CampoAnalise size="lg" attach />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="O contorno em espectro aparece com o foco dentro do campo. O erro de campo vazio some ao digitar.">
        <Variantes colunas={2}>
          <Variante rotulo="default">
            <CampoAnalise attach />
          </Variante>
          <Variante rotulo="preenchido">
            <CampoAnalise attach defaultValue="Product Designer Pleno. Figma, design system, métricas e pesquisa com usuários." />
          </Variante>
          <Variante rotulo="focus-within">
            <CampoAnalise attach className="[&_.ds-espectro-borda]:opacity-100" />
          </Variante>
          <Variante rotulo="erro">
            <CampoAnalise attach error="Cole a descrição da vaga para continuar." />
          </Variante>
          <Variante rotulo="loading">
            <CampoAnalise attach loading defaultValue="https://vagas.exemplo.com/product-designer" />
          </Variante>
          <Variante rotulo="disabled">
            <CampoAnalise attach disabled />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O campo é um formulário nativo: Enter envia, Shift + Enter quebra a linha e o botão é do tipo submit. O rótulo fica só para leitores de tela. A mensagem
          de erro usa role alert e fica ligada ao campo por aria-describedby, junto com aria-invalid. O anexo é um botão que abre o seletor de arquivos e passa a
          mostrar o nome do arquivo, com um botão próprio para remover.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'value', tipo: 'string', descricao: 'Texto do campo, no modo controlado.' },
            { nome: 'defaultValue', tipo: 'string', padrao: "''", descricao: 'Texto inicial, no modo não controlado.' },
            { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado a cada mudança no texto.' },
            { nome: 'onSubmit', tipo: '({ text, file }) => void', descricao: 'Chamado só com texto preenchido. Recebe o texto sem espaços nas pontas e o arquivo anexado.' },
            { nome: 'label', tipo: 'string', padrao: "'Vaga'", descricao: 'Nome do campo para leitores de tela.' },
            { nome: 'placeholder', tipo: 'string', padrao: "'Cole o link ou o texto da vaga'", descricao: 'Texto de apoio dentro do campo.' },
            { nome: 'submitLabel', tipo: 'ReactNode', padrao: "'Analisar'", descricao: 'Texto do botão de enviar.' },
            { nome: 'emptyError', tipo: 'ReactNode', descricao: 'Mensagem mostrada ao tentar enviar com o campo vazio.' },
            { nome: 'error', tipo: 'ReactNode', descricao: 'Erro vindo de fora. Tem prioridade sobre o de campo vazio.' },
            { nome: 'hint', tipo: 'ReactNode', descricao: 'Linha de apoio abaixo do campo. Dá lugar à mensagem de erro.' },
            { nome: 'attach', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o botão de anexar currículo dentro do campo.' },
            { nome: 'attachLabel', tipo: 'string', padrao: "'Anexar currículo'", descricao: 'Texto do botão de anexo enquanto não há arquivo.' },
            { nome: 'accept', tipo: 'string', padrao: "'.pdf,.doc,.docx'", descricao: 'Tipos de arquivo aceitos no anexo.' },
            { nome: 'onFileChange', tipo: '(file: File | null) => void', descricao: 'Chamado ao anexar ou remover o arquivo.' },
            { nome: 'size', tipo: "'md' | 'lg'", padrao: "'lg'", descricao: 'Tamanho da caixa, do texto e do botão.' },
            { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Trava o envio e mostra o indicador no botão.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Desabilita o campo, o anexo e o botão.' },
            { nome: 'id', tipo: 'string', descricao: 'Id do elemento de texto, para levar o foco até ele.' },
            { nome: 'name', tipo: 'string', descricao: 'Nome do campo no formulário.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do formulário.' },
            { nome: 'ref', tipo: 'Ref<HTMLTextAreaElement>', descricao: 'Referência do elemento de texto.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Nuvem 3D ---------- */

function Palco({ children, alto = false }: { children: ReactNode; alto?: boolean }) {
  return (
    <div className="ds-grade relative w-full overflow-hidden" style={{ height: alto ? 480 : 280 }}>
      {children}
    </div>
  )
}

function Centro({ texto }: { texto: string }) {
  return (
    <div className="flex flex-col items-center gap-8 px-20 text-center">
      <span className="ds-rotulo">Centro livre</span>
      <span className="text-ds-title2 text-ds-fg md:text-ds-h4">{texto}</span>
    </div>
  )
}

const ACABAMENTOS: MiniCurriculoFinish[] = ['claro', 'escuro', 'vidro', 'espectro', 'blueprint']

function PaginaNuvem3D() {
  const [quantidade, setQuantidade] = useState('36')
  const [dispersao, setDispersao] = useState(0)
  const valor = useMotionValue(0)

  return (
    <>
      <Exemplo
        disposicao="livre"
        className="p-0 md:p-0"
        codigo={`
import { useMotionValue } from 'framer-motion'
import { Nuvem3D } from '@/ds/patterns/Nuvem3D'

const dispersao = useMotionValue(0) // ligue ao progresso da rolagem

<div className="relative h-dvh overflow-hidden">
  <Nuvem3D count={36} dispersion={dispersao} className="size-full">
    <h1>Seu currículo, na medida da vaga.</h1>
  </Nuvem3D>
</div>
`}
      >
        <Palco alto>
          <Nuvem3D count={Number(quantidade)} dispersion={valor} itemScale={0.8} className="size-full">
            <Centro texto="Na medida da vaga." />
          </Nuvem3D>
        </Palco>
        <div className="flex flex-wrap items-end gap-24 border-t border-ds-border p-20">
          <div className="flex flex-col gap-6">
            <span className="ds-rotulo">count</span>
            <SegmentedControl
              aria-label="Quantidade de objetos"
              size="sm"
              value={quantidade}
              onValueChange={setQuantidade}
              options={[
                { value: '36', label: '36' },
                { value: '20', label: '20' },
                { value: '12', label: '12' },
              ]}
            />
          </div>
          <Slider
            label="dispersion"
            className="max-w-240 flex-1"
            min={0}
            max={100}
            value={dispersao}
            formatValue={(v) => (v / 100).toFixed(2)}
            onValueChange={(v) => {
              setDispersao(v)
              valor.set(v / 100)
            }}
          />
        </div>
      </Exemplo>

      <Secao
        titulo="Variantes"
        descricao="A quantidade corta a lista a partir do primeiro objeto: 36 no desktop, 20 no tablet e 12 no celular. O parallax segue o mouse, os da frente mais que os do fundo. Parada, a nuvem não voa, não flutua e não segue o mouse."
      >
        <div className="grid gap-16 md:grid-cols-2">
          {(
            [
              ['count={36}', { count: 36 }],
              ['count={20}', { count: 20 }],
              ['count={12}', { count: 12 }],
              ['parallax={false}', { count: 20, parallax: false }],
              ['paused', { count: 20, paused: true }],
              ['itemScale={0.5}', { count: 36, itemScale: 0.5 }],
            ] as const
          ).map(([rotulo, props]) => (
            <div key={rotulo} className="flex flex-col gap-8">
              <div className="overflow-hidden rounded-ds-md border border-ds-border bg-ds-bg">
                <Palco>
                  <Nuvem3D itemScale={0.62} {...props} className="size-full">
                    <Centro texto="Centro" />
                  </Nuvem3D>
                </Palco>
              </div>
              <span className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">{rotulo}</span>
            </div>
          ))}
        </div>
      </Secao>

      <Secao titulo="Miniaturas" descricao="Os objetos da lista padrão. A maioria é neutra; o espectro entra em poucos, como acento. Tags e anel são os componentes TagEtiqueta e ScoreRing.">
        <Exemplo
          codigo={`
import { MiniCurriculo, MiniVaga, MiniChipAcao, MiniArquivo, MiniContagem, MiniNota } from '@/ds/patterns/NuvemMiniaturas'

<MiniCurriculo finish="blueprint" docId="CV-0502" score={88} />
<MiniVaga title="Product Designer" detail="Pleno · Remoto" />
<MiniChipAcao>ajustando 'métricas'</MiniChipAcao>
<MiniArquivo name="curriculo-v3.pdf" />
<MiniContagem>6/6 palavras</MiniContagem>
<MiniNota value={92} />
`}
        >
          {ACABAMENTOS.map((acabamento) => (
            <MiniCurriculo key={acabamento} finish={acabamento} />
          ))}
        </Exemplo>
        <Exemplo>
          <MiniVaga title="Product Designer" detail="Pleno · Remoto" />
          <MiniChipAcao>ajustando 'métricas'</MiniChipAcao>
          <MiniArquivo name="curriculo-v3.pdf" />
          <MiniContagem>6/6 palavras</MiniContagem>
          <MiniNota value={92} />
        </Exemplo>
      </Secao>

      <Secao titulo="Lista própria" descricao="Cada item informa a medida nominal, usada para não encostar no centro nem nos vizinhos. As posições saem de uma sequência fixa: a mesma lista, no mesmo espaço, cai sempre no mesmo lugar.">
        <Exemplo
          codigo={`
import type { NuvemItem } from '@/ds/patterns/nuvemItens'

const itens: NuvemItem[] = [
  { id: 'vaga', width: 160, height: 84, node: <MiniVaga title="UX Writer" detail="Júnior" /> },
  { id: 'nota', width: 62, height: 62, node: <MiniNota value={86} /> },
]

<Nuvem3D items={itens}>…</Nuvem3D>
`}
        >
          <span className="text-ds-subheadline text-ds-fg-muted">A lista padrão é `itensDaNuvem`, com 36 objetos.</span>
        </Exemplo>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          A nuvem é decorativa: fica fora da leitura de tela e não recebe cliques. Só transform e opacity se movem. Com movimento reduzido os objetos nascem no
          lugar, sem voo, flutuação, parallax nem dispersão.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'items', tipo: 'NuvemItem[]', padrao: 'itensDaNuvem', descricao: 'Objetos da nuvem: id, width, height e node.' },
            { nome: 'count', tipo: 'number', padrao: 'todos', descricao: 'Quantos objetos da lista entram, a partir do primeiro.' },
            { nome: 'parallax', tipo: 'boolean', padrao: 'true', descricao: 'Os objetos seguem o mouse conforme a profundidade. Não vale em telas de toque.' },
            { nome: 'dispersion', tipo: 'MotionValue<number>', descricao: 'De 0 a 1: os objetos fogem do centro e passam pela câmera.' },
            { nome: 'paused', tipo: 'boolean', padrao: 'false', descricao: 'Nuvem parada: sem voo de entrada, flutuação ou parallax.' },
            { nome: 'itemScale', tipo: 'number', padrao: '1', descricao: 'Escala geral dos objetos, para telas menores.' },
            { nome: 'insetTop', tipo: 'number', padrao: '0', descricao: 'Faixa no topo, em px, que fica sem objetos.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do palco. Dê a ele uma altura.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Conteúdo do centro. A nuvem mede esta área e a deixa livre.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Abertura com nuvem ---------- */

function PaginaAberturaNuvem() {
  return (
    <>
      <Exemplo
        disposicao="livre"
        descricao="O pattern usa a rolagem da janela e um palco preso com a altura da tela, então o exemplo vivo é a própria página inicial. Aqui embaixo, os três momentos da rolagem."
        codigo={`
import { AberturaNuvem } from '@/ds/patterns/AberturaNuvem'
import { VideoVisivel } from '@/ds/midia/VideoVisivel'

<AberturaNuvem
  offsetTop={72}
  caption="Da vaga à entrevista."
  background={<FundoGrade fade="radial" />}
  media={(ativa) => <VideoVisivel sources={fontes} poster={poster} alt="Entrevista de emprego." active={ativa} />}
>
  <h1>Seu currículo, na medida da vaga.</h1>
  <CampoAnalise />
</AberturaNuvem>
`}
      >
        <ol role="list" className="grid gap-16 md:grid-cols-3">
          {[
            ['01', 'Repouso', 'A nuvem flutua em volta do centro e segue o mouse.'],
            ['02', 'Dispersão', 'Os objetos passam pela câmera, o centro sobe e some, a mídia nasce pequena no meio.'],
            ['03', 'Mídia', 'A mídia ocupa quase a largura da tela e a legenda aparece. Ao subir, tudo volta pelo mesmo caminho.'],
          ].map(([numero, titulo, texto]) => (
            <li key={numero} className="flex flex-col gap-6 rounded-ds-md border border-ds-border bg-ds-surface p-16">
              <span className="ds-rotulo">{numero}</span>
              <span className="text-ds-headline text-ds-fg">{titulo}</span>
              <span className="text-ds-subheadline text-ds-fg-muted">{texto}</span>
            </li>
          ))}
        </ol>
      </Exemplo>

      <Secao titulo="Variantes" descricao="A quantidade de objetos e a escala acompanham a largura da janela. No celular não há parallax de mouse; a dispersão pela rolagem continua.">
        <Variantes colunas={3}>
          <Variante rotulo="desktop, 1024px ou mais">
            <span className="font-ds-mono text-ds-title2 text-ds-fg">36</span>
          </Variante>
          <Variante rotulo="tablet, 768px ou mais">
            <span className="font-ds-mono text-ds-title2 text-ds-fg">20</span>
          </Variante>
          <Variante rotulo="celular">
            <span className="font-ds-mono text-ds-title2 text-ds-fg">12</span>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="Com movimento reduzido não há trilho nem palco preso: a nuvem fica parada em volta do centro e a mídia vem logo abaixo, com a legenda.">
        <Variantes colunas={2}>
          <Variante rotulo="rolagem guiada">
            <span className="text-ds-subheadline text-ds-fg-muted">Trilho de 280% da janela, palco preso de 100svh.</span>
          </Variante>
          <Variante rotulo="movimento reduzido">
            <span className="text-ds-subheadline text-ds-fg-muted">Bloco comum de 100svh e a mídia embaixo.</span>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O centro continua no teclado mesmo depois de sumir: ao receber foco com a abertura já rolada, a página volta ao começo, onde ele está visível. Invisível,
          o centro deixa de segurar cliques. A mídia recebe um sinal para só tocar enquanto aparece.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Conteúdo do centro. Some subindo quando a rolagem começa.' },
            { nome: 'media', tipo: '(active: boolean) => ReactNode', obrigatoria: true, descricao: 'Mídia que cresce do centro. Recebe true enquanto está aparecendo.' },
            { nome: 'caption', tipo: 'ReactNode', descricao: 'Legenda da mídia, em mono.' },
            { nome: 'mediaRatio', tipo: 'number', padrao: '16 / 9', descricao: 'Proporção da mídia, largura dividida pela altura.' },
            { nome: 'items', tipo: 'NuvemItem[]', padrao: 'itensDaNuvem', descricao: 'Objetos da nuvem.' },
            { nome: 'counts', tipo: '{ mobile, tablet, desktop }', padrao: '12, 20, 36', descricao: 'Quantos objetos entram em cada porte de tela.' },
            { nome: 'length', tipo: 'number', padrao: '280', descricao: 'Comprimento do trilho de rolagem, em % da altura da janela.' },
            { nome: 'offsetTop', tipo: 'number', padrao: '0', descricao: 'Espaço no topo, em px, para uma barra de navegação por cima do palco.' },
            { nome: 'background', tipo: 'ReactNode', descricao: 'Fundo do palco, atrás de tudo.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do trilho.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Vídeo visível ---------- */

function PaginaVideoVisivel() {
  const [ativo, setAtivo] = useState('sim')

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { VideoVisivel } from '@/ds/midia/VideoVisivel'

<div className="aspect-video overflow-hidden rounded-ds-xl">
  <VideoVisivel
    sources={[
      { src: '/por-que-video.webm', type: 'video/webm' },
      { src: '/por-que-video.mp4', type: 'video/mp4' },
    ]}
    poster="/por-que-video-poster.webp"
    alt="Pessoa candidata numa entrevista de emprego."
  />
</div>
`}
      >
        <div className="mx-auto flex w-full max-w-ds-prosa flex-col items-center gap-16">
          <div className="aspect-video w-full overflow-hidden rounded-ds-xl border border-ds-border bg-ds-bg-muted">
            <VideoVisivel sources={FONTES} poster={POSTER} alt={ALT} active={ativo === 'sim'} />
          </div>
          <SegmentedControl
            aria-label="Trava externa"
            size="sm"
            value={ativo}
            onValueChange={setAtivo}
            options={[
              { value: 'sim', label: 'active' },
              { value: 'nao', label: 'active={false}' },
            ]}
          />
        </div>
      </Exemplo>

      <Secao titulo="Estados" descricao="O vídeo toca quando pelo menos um quarto dele está na tela e `active` é verdadeiro. Fora disso, pausa. Com movimento reduzido, vira a imagem do poster.">
        <Variantes colunas={2}>
          <Variante rotulo="pausado (active={false})">
            <div className="aspect-video w-full overflow-hidden rounded-ds-md">
              <VideoVisivel sources={FONTES} poster={POSTER} alt={ALT} active={false} />
            </div>
          </Variante>
          <Variante rotulo="movimento reduzido (poster)">
            <div className="aspect-video w-full overflow-hidden rounded-ds-md">
              <img src={POSTER} alt={ALT} width={1280} height={720} loading="lazy" className="block size-full object-cover" />
            </div>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O vídeo é mudo, sem controles e em laço, então serve só de ambiente: nada essencial pode estar nele. A descrição em `alt` vale para o vídeo e para a
          imagem. O carregamento é só de metadados até ele aparecer.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'sources', tipo: '{ src: string; type: string }[]', obrigatoria: true, descricao: 'Fontes do vídeo, na ordem de preferência.' },
            { nome: 'poster', tipo: 'string', obrigatoria: true, descricao: 'Imagem mostrada antes de carregar e com movimento reduzido.' },
            { nome: 'alt', tipo: 'string', obrigatoria: true, descricao: 'Descrição do que o vídeo mostra.' },
            { nome: 'width', tipo: 'number', padrao: '1280', descricao: 'Largura do vídeo em px, para reservar o espaço.' },
            { nome: 'height', tipo: 'number', padrao: '720', descricao: 'Altura do vídeo em px.' },
            { nome: 'active', tipo: 'boolean', padrao: 'true', descricao: 'Trava externa: com false o vídeo fica pausado mesmo na tela.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do vídeo ou da imagem.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'campo-analise',
    titulo: 'Campo de análise',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Campo grande e arredondado da vaga, com o anexo do currículo e o botão de analisar do lado de dentro.',
    Conteudo: PaginaCampoAnalise,
  },
  {
    slug: 'nuvem-3d',
    titulo: 'Nuvem 3D',
    grupo: 'Patterns',
    secao: 'Landing',
    descricao: 'Nuvem de objetos da análise em espaço 3D, em volta de um centro livre, que se dispersa por um valor externo.',
    Conteudo: PaginaNuvem3D,
  },
  {
    slug: 'abertura-nuvem',
    titulo: 'Abertura com nuvem',
    grupo: 'Patterns',
    secao: 'Landing',
    descricao: 'Abertura de página guiada pela rolagem: a nuvem passa pela câmera e uma mídia cresce do centro.',
    Conteudo: PaginaAberturaNuvem,
  },
  {
    slug: 'video-visivel',
    titulo: 'Vídeo visível',
    grupo: 'Ilustrações e mídia',
    secao: 'Mídia',
    descricao: 'Vídeo de ambiente, mudo e em laço, que só toca enquanto está à vista.',
    Conteudo: PaginaVideoVisivel,
  },
]
