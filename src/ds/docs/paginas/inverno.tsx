import { CartaoMini } from '../../components/CartaoMini'
import { RodaCartoes, type RodaItem } from '../../patterns/RodaCartoes'
import { Exemplo, Props, Regras, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

/* ---------- Cartão mini ---------- */

function PaginaCartaoMini() {
  return (
    <>
      <Exemplo
        codigo={`
import { CartaoMini } from '@/ds/components/CartaoMini'

<CartaoMini kind="vaga" color="tinta" title="Product Designer · Pleno" tags={['Figma', 'Pesquisa', 'Métricas']} />
<CartaoMini kind="nota" color="vinho" score={74} caption="antes do ajuste" />
<CartaoMini kind="curriculo" name="Júlia Ramos" role="UX Designer" photo="/avatares/julia.webp" />
`}
      >
        <div className="flex flex-wrap items-center justify-center gap-20">
          <CartaoMini kind="vaga" color="tinta" title="Product Designer · Pleno" tags={['Figma', 'Pesquisa', 'Métricas']} />
          <CartaoMini kind="nota" color="vinho" score={74} caption="antes do ajuste" />
          <CartaoMini kind="curriculo" name="Júlia Ramos" role="UX Designer" photo="/avatares/julia.webp" />
        </div>
      </Exemplo>

      <Secao titulo="Superfícies" descricao="Três, e só três. A mostarda entra como detalhe: o número da nota em papel e tinta, e o ponto antes de cada tag.">
        <Variantes colunas={3}>
          <Variante rotulo="papel">
            <CartaoMini kind="nota" color="papel" score={86} caption="Analista de Dados · v2" />
          </Variante>
          <Variante rotulo="vinho">
            <CartaoMini kind="nota" color="vinho" score={88} caption="Customer Success · v1" />
          </Variante>
          <Variante rotulo="tinta">
            <CartaoMini kind="nota" color="tinta" score={92} caption="Product Designer · v3" />
          </Variante>
          <Variante rotulo="papel">
            <CartaoMini kind="vaga" color="papel" title="UX Writer · Júnior" tags={['Clareza', 'Testes']} />
          </Variante>
          <Variante rotulo="vinho">
            <CartaoMini kind="vaga" color="vinho" title="Customer Success" tags={['Atendimento', 'CRM', 'Retenção']} />
          </Variante>
          <Variante rotulo="tinta">
            <CartaoMini kind="vaga" color="tinta" title="Analista de Dados · Jr" tags={['SQL', 'Python', 'Dashboards']} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Variantes colunas={2}>
          <Variante rotulo="sm · 192×126">
            <CartaoMini kind="curriculo" name="Lucas Melo" role="Transição para Produto" photo="/avatares/lucas.webp" />
          </Variante>
          <Variante rotulo="md · 248×164">
            <CartaoMini size="md" kind="curriculo" name="Marina Alves" role="Product Designer" photo="/avatares/marina.webp" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Regras de uso">
        <Regras
          pode={[
            'Alternar papel, vinho e tinta num conjunto, de forma equilibrada.',
            'Usar a mostarda só no número da nota e no ponto das tags.',
          ]}
          naoPode={[
            'Colocar dois cards escuros da mesma superfície lado a lado.',
            'Criar outras superfícies ou fundos em gradiente.',
            'Usar a mostarda como fundo do card.',
          ]}
        />
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'kind', tipo: "'vaga' | 'nota' | 'curriculo'", obrigatoria: true, descricao: 'O que o card mostra. Define as demais props de conteúdo.' },
            { nome: 'title, tags', tipo: 'string, string[]', descricao: 'Para `vaga`: o cargo e as palavras da vaga.' },
            { nome: 'score, caption', tipo: 'number, string', descricao: 'Para `nota`: a aderência de 0 a 100 e a linha de apoio.' },
            { nome: 'name, role, photo', tipo: 'string', descricao: 'Para `curriculo`: nome, cargo e endereço da foto. O currículo é sempre em papel.' },
            { nome: 'color', tipo: "'papel' | 'vinho' | 'tinta'", padrao: "'papel'", descricao: 'Superfície do card.' },
            { nome: 'size', tipo: "'sm' | 'md'", padrao: "'sm'", descricao: '192×126 para a roda, 248×164 para faixas.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na caixa.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Hero em vídeo ---------- */

function PaginaHeroVideo() {
  return (
    <>
      <Secao
        titulo="Como se comporta"
        descricao="O pattern ocupa a janela inteira e depende da rolagem da página, por isso não tem exemplo vivo aqui: veja na página inicial."
      >
        <ol className="flex max-w-ds-prosa list-decimal flex-col gap-8 pl-20 text-ds-subheadline text-ds-fg-muted">
          <li>No topo, o vídeo cobre a tela, com o título em branco, o subtítulo e a chamada por cima.</li>
          <li>O trilho tem 230vh e o palco fica preso. Na rolagem, o vídeo encolhe até 70% e ganha cantos de 36px, enquanto o texto sobe 80px e some.</li>
          <li>Com o vídeo já em card, aparece a legenda manuscrita abaixo dele.</li>
          <li>Tudo acompanha a rolagem, suavizado por mola, e volta igual ao subir. Só transform e opacity mudam, além do raio dos cantos.</li>
        </ol>
      </Secao>

      <Secao titulo="Uso">
        <Exemplo
          codigo={`
import { Button } from '@/ds/components/Button'
import { HeroVideo } from '@/ds/patterns/HeroVideo'

<HeroVideo
  sources={[
    { src: '/hero-video.webm', type: 'video/webm' },
    { src: '/hero-video.mp4', type: 'video/mp4' },
  ]}
  poster="/hero-video-poster.webp"
  title={<>Seu currículo,<br />na medida da vaga.</>}
  description="Cole a vaga, envie seu currículo e veja o que pesa na triagem."
  action={<Button variant="light">Analisar meu currículo grátis</Button>}
  caption="↳ “recebemos seu currículo e gostaríamos de conversar.”"
/>
`}
        >
          <img src="/hero-video-poster.webp" alt="" loading="lazy" className="aspect-video w-full max-w-ds-prosa rounded-[36px] object-cover" />
        </Exemplo>
      </Secao>

      <Secao titulo="Regras de uso">
        <Regras
          pode={['Usar uma vez por página, na abertura.', 'Usar o Button `light` como chamada sobre o vídeo.', 'Escrever a legenda como uma fala curta, na fonte manuscrita.']}
          naoPode={['Vídeo com som ou com controles.', 'Texto longo sobre o vídeo.', 'Outro conteúdo preso ao palco além do texto e da legenda.']}
        />
      </Secao>

      <Secao titulo="Acessibilidade e movimento reduzido">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
          O vídeo é decorativo e fica escondido de leitores de tela; ele só roda enquanto o palco aparece. Com movimento reduzido, o vídeo não é
          carregado: fica o poster parado em tela cheia, com o texto por cima, sem palco preso nem legenda.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'sources', tipo: '{ src: string; type: string }[]', obrigatoria: true, descricao: 'Fontes do vídeo, na ordem de preferência.' },
            { nome: 'poster', tipo: 'string', obrigatoria: true, descricao: 'Imagem enquanto o vídeo carrega e no lugar dele com movimento reduzido.' },
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título em branco sobre o vídeo.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Subtítulo curto.' },
            { nome: 'action', tipo: 'ReactNode', descricao: 'Chamada abaixo do texto.' },
            { nome: 'caption', tipo: 'ReactNode', descricao: 'Legenda manuscrita que aparece quando o vídeo já virou card.' },
            { nome: 'id, titleId', tipo: 'string', descricao: 'Ids da seção e do título.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na seção.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Roda de cartões ---------- */

const ITENS: RodaItem[] = [
  { kind: 'curriculo', name: 'Júlia Ramos', role: 'UX Designer', photo: '/avatares/julia.webp' },
  { kind: 'nota', color: 'vinho', score: 74, caption: 'antes do ajuste' },
  { kind: 'vaga', color: 'tinta', title: 'Product Designer · Pleno', tags: ['Figma', 'Pesquisa', 'Métricas'] },
  { kind: 'curriculo', name: 'Lucas Melo', role: 'Transição para Produto', photo: '/avatares/lucas.webp' },
  { kind: 'nota', color: 'tinta', score: 92, caption: 'Product Designer · v3' },
  { kind: 'vaga', color: 'vinho', title: 'Customer Success', tags: ['Atendimento', 'CRM', 'Retenção'] },
  { kind: 'curriculo', name: 'Pedro Lima', role: 'Dev Front-end', photo: '/avatares/pedro.webp' },
  { kind: 'nota', color: 'vinho', score: 88, caption: 'Customer Success · v1' },
  { kind: 'vaga', color: 'tinta', title: 'Analista de Dados · Jr', tags: ['SQL', 'Python', 'Dashboards'] },
  { kind: 'curriculo', name: 'Marina Alves', role: 'Product Designer', photo: '/avatares/marina.webp' },
  { kind: 'nota', color: 'tinta', score: 86, caption: 'Analista de Dados · v2' },
  { kind: 'vaga', color: 'vinho', title: 'Desenvolvedor · Pleno', tags: ['React', 'Testes', 'APIs'] },
]

function PaginaRodaCartoes() {
  return (
    <>
      <Exemplo
        disposicao="livre"
        descricao="Passe o cursor: os cards inclinam na direção dele, mais os que estão perto, e mover o cursor para um lado empurra o giro para lá."
        codigo={`
import { RodaCartoes, type RodaItem } from '@/ds/patterns/RodaCartoes'

const itens: RodaItem[] = [
  { kind: 'curriculo', name: 'Júlia Ramos', role: 'UX Designer', photo: '/avatares/julia.webp' },
  { kind: 'nota', color: 'vinho', score: 74, caption: 'antes do ajuste' },
  { kind: 'vaga', color: 'tinta', title: 'Product Designer · Pleno', tags: ['Figma', 'Pesquisa', 'Métricas'] },
  // …
]

<RodaCartoes
  title={<>Cada vaga fala uma língua.<br /><span className="ds-destaque">Seu currículo precisa falar a mesma.</span></>}
  description="A triagem procura palavras, resultados e contexto."
  items={itens}
/>
`}
      >
        <RodaCartoes
          headingLevel="h3"
          title={
            <>
              Cada vaga fala uma língua.
              <br />
              <span className="ds-destaque">Seu currículo precisa falar a mesma.</span>
            </>
          }
          description="A triagem procura palavras, resultados e contexto. O Fitcheck mostra o que falta e ajusta com o que você já viveu."
          items={ITENS}
          className="w-full"
        />
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={2}>
          <Variante rotulo="interactive={false}: só o giro">
            <RodaCartoes headingLevel="h3" title="Só o giro" items={ITENS} interactive={false} className="w-full" />
          </Variante>
          <Variante rotulo="lapSeconds={12}: volta mais rápida">
            <RodaCartoes headingLevel="h3" title="Doze segundos" items={ITENS} lapSeconds={12} className="w-full" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Comportamento">
        <ul className="flex max-w-ds-prosa list-disc flex-col gap-8 pl-20 text-ds-subheadline text-ds-fg-muted">
          <li>Uma volta a cada 30 segundos, em velocidade constante. Os cards de baixo ficam maiores e por cima dos de trás.</li>
          <li>Cada card é um objeto com espessura: inclina até 14 graus na direção do cursor, tem uma leve rotação própria e um reflexo que acompanha a inclinação.</li>
          <li>O movimento horizontal do cursor soma ao giro; parado, a roda volta sozinha à velocidade de base.</li>
          <li>A roda encolhe com a largura do contêiner. Abaixo de 768px vira duas faixas deslizando, acima e abaixo do texto, sem reação ao toque.</li>
          <li>Com movimento reduzido, os cards ficam parados e sem inclinação.</li>
        </ul>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
          Os cards são ilustração e ficam escondidos de leitores de tela; o que é lido é o título e o parágrafo. Só transform e opacity mudam a
          cada quadro.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título no centro. A segunda linha vai num span com `ds-destaque`.' },
            { nome: 'items', tipo: 'RodaItem[]', obrigatoria: true, descricao: 'Cards da roda, na ordem em que giram: as props de conteúdo do CartaoMini mais `color`.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Parágrafo abaixo do título.' },
            { nome: 'lapSeconds', tipo: 'number', padrao: '30', descricao: 'Segundos de uma volta completa.' },
            { nome: 'interactive', tipo: 'boolean', padrao: 'true', descricao: 'Inclinação pelo cursor e empurrão no giro.' },
            { nome: 'headingLevel', tipo: "'h2' | 'h3'", padrao: "'h2'", descricao: 'Nível do título.' },
            { nome: 'id, className', tipo: 'string', descricao: 'Id e classes extras da seção.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'cartao-mini',
    titulo: 'Cartão mini',
    grupo: 'Componentes',
    secao: 'Exibição',
    descricao: 'Card pequeno em papel, vinho ou tinta: uma vaga, uma nota ou um currículo.',
    Conteudo: PaginaCartaoMini,
  },
  {
    slug: 'hero-video',
    titulo: 'Hero em vídeo',
    grupo: 'Patterns',
    secao: 'Landing',
    descricao: 'Abertura em vídeo de tela cheia que encolhe até virar card na rolagem.',
    Conteudo: PaginaHeroVideo,
  },
  {
    slug: 'roda-cartoes',
    titulo: 'Roda de cartões',
    grupo: 'Patterns',
    secao: 'Landing',
    descricao: 'Cards em 3D girando numa elipse em volta de um texto, reagindo ao cursor.',
    Conteudo: PaginaRodaCartoes,
  },
]
