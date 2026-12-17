import { Add, Briefcase, Clock, Copy, Edit2, Flash, InfoCircle, Location, MagicStar, Refresh, Send2, TickCircle, Verify, Warning2 } from 'iconsax-react'
import { useState, type ReactNode } from 'react'
import { Avatar, AvatarGroup, type AvatarSize, type AvatarStatus } from '../../components/Avatar'
import { Badge, type BadgeAppearance, type BadgeSize, type BadgeVariant } from '../../components/Badge'
import { Button } from '../../components/Button'
import { Divider, type DividerVariant } from '../../components/Divider'
import { Kbd, type KbdSize } from '../../components/Kbd'
import { MedidorFita, type MedidorFitaSize } from '../../components/MedidorFita'
import { Pill, type PillSize, type PillVariant } from '../../components/Pill'
import { Progress, type ProgressSize, type ProgressTone } from '../../components/Progress'
import { ScoreRing, type ScoreRingSize, type ScoreRingTone } from '../../components/ScoreRing'
import { Skeleton } from '../../components/Skeleton'
import { TagEtiqueta, type TagEtiquetaSize, type TagEtiquetaState } from '../../components/TagEtiqueta'
import { Tooltip, type TooltipPlacement } from '../../components/Tooltip'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

const TAMANHOS = ['sm', 'md', 'lg'] as const
const foto = (nome: string) => `/avatares/${nome}.webp`

/** Grupo de botões para trocar uma opção do preview. */
function Opcoes<T extends string | number>({ rotulo, opcoes, valor, aoMudar }: { rotulo: string; opcoes: readonly T[]; valor: T; aoMudar: (valor: T) => void }) {
  return (
    <div role="group" aria-label={rotulo} className="flex flex-wrap items-center justify-center gap-6">
      {opcoes.map((opcao) => (
        <Button key={opcao} size="sm" variant={opcao === valor ? 'secondary' : 'tertiary'} aria-pressed={opcao === valor} onClick={() => aoMudar(opcao)}>
          {opcao}
        </Button>
      ))}
    </div>
  )
}

/** Palco do preview interativo: a peça em cima, os controles embaixo. */
function Palco({ children, controles }: { children: ReactNode; controles: ReactNode }) {
  return (
    <div className="flex w-full flex-col items-center gap-24">
      <div className="flex min-h-96 w-full flex-wrap items-center justify-center gap-12">{children}</div>
      <div className="flex w-full flex-col items-center gap-12">{controles}</div>
    </div>
  )
}

function Deslizador({ rotulo, valor, aoMudar }: { rotulo: string; valor: number; aoMudar: (valor: number) => void }) {
  return (
    <input
      type="range"
      min={0}
      max={100}
      value={valor}
      aria-label={rotulo}
      onChange={(evento) => aoMudar(Number(evento.target.value))}
      className="ds-foco h-32 w-full max-w-240 cursor-pointer rounded-ds-full accent-ds-brand"
    />
  )
}

/* ------------------------------------------------------------------ Badge */

const BADGES: BadgeVariant[] = ['neutral', 'brand', 'success', 'warning', 'danger', 'info']
const APARENCIAS: BadgeAppearance[] = ['soft', 'solid', 'outline']

function PaginaBadge() {
  const [aparencia, setAparencia] = useState<BadgeAppearance>('soft')
  const [ponto, setPonto] = useState(true)

  return (
    <>
      <Exemplo
        codigo={`
import { Badge } from '@/ds/components/Badge'

<Badge variant="success" dot>Aderência alta</Badge>
<Badge variant="warning" dot>3 ajustes pendentes</Badge>
<Badge variant="brand" icon={MagicStar}>Sugestão do Fitcheck</Badge>
`}
      >
        <Palco
          controles={
            <>
              <Opcoes rotulo="Estilo" opcoes={APARENCIAS} valor={aparencia} aoMudar={setAparencia} />
              <Button size="sm" variant="ghost" aria-pressed={ponto} onClick={() => setPonto(!ponto)}>
                {ponto ? 'Esconder ponto' : 'Mostrar ponto'}
              </Button>
            </>
          }
        >
          <Badge variant="success" appearance={aparencia} dot={ponto}>
            Aderência alta
          </Badge>
          <Badge variant="warning" appearance={aparencia} dot={ponto}>
            3 ajustes pendentes
          </Badge>
          <Badge variant="brand" appearance={aparencia} icon={MagicStar}>
            Sugestão do Fitcheck
          </Badge>
        </Palco>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Seis tons em três estilos. No sólido, verde e âmbar levam texto escuro para manter o contraste.">
        {APARENCIAS.map((estilo) => (
          <Variantes key={estilo} colunas={6}>
            {BADGES.map((variante) => (
              <Variante key={variante} rotulo={`${variante} ${estilo}`}>
                <Badge variant={variante} appearance={estilo}>
                  Palavra-chave
                </Badge>
              </Variante>
            ))}
          </Variantes>
        ))}
      </Secao>

      <Secao titulo="Com ponto de status" descricao="O ponto leva a cor cheia do tom nos estilos soft e outline, e a cor do texto no sólido.">
        <Exemplo
          codigo={`
<Badge variant="success" dot>Tem</Badge>
<Badge variant="warning" dot>Parcial</Badge>
<Badge variant="danger" dot>Falta</Badge>
<Badge variant="neutral" appearance="outline" dot>Não avaliada</Badge>
`}
        >
          <Badge variant="success" dot>
            Tem
          </Badge>
          <Badge variant="warning" dot>
            Parcial
          </Badge>
          <Badge variant="danger" dot>
            Falta
          </Badge>
          <Badge variant="neutral" appearance="outline" dot>
            Não avaliada
          </Badge>
          <Badge variant="success" appearance="solid" dot>
            Análise pronta
          </Badge>
        </Exemplo>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Badge size="sm">Novo</Badge>
<Badge size="md">Novo</Badge>
<Badge size="lg">Novo</Badge>
`}
        >
          {TAMANHOS.map((tamanho: BadgeSize) => (
            <Badge key={tamanho} size={tamanho} variant="brand">
              Novo
            </Badge>
          ))}
          {TAMANHOS.map((tamanho: BadgeSize) => (
            <Badge key={tamanho} size={tamanho} variant="success" dot>
              Analisado
            </Badge>
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="O Badge não é interativo, então não tem hover nem foco. Os estados são as combinações de conteúdo.">
        <Variantes colunas={4}>
          <Variante rotulo="default">
            <Badge>Rascunho</Badge>
          </Variante>
          <Variante rotulo="dot">
            <Badge variant="success" dot>
              Pronto
            </Badge>
          </Variante>
          <Variante rotulo="icon">
            <Badge variant="info" icon={Clock}>
              Há 2 min
            </Badge>
          </Variante>
          <Variante rotulo="contagem">
            <Badge variant="brand" appearance="solid">
              12
            </Badge>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Com ícone">
        <Exemplo
          codigo={`
<Badge variant="success" icon={TickCircle}>Encontrada</Badge>
<Badge variant="danger" icon={Warning2}>Falta no currículo</Badge>
<Badge appearance="solid" icon={Flash}>Pro</Badge>
`}
        >
          <Badge variant="success" icon={TickCircle}>
            Encontrada
          </Badge>
          <Badge variant="danger" icon={Warning2}>
            Falta no currículo
          </Badge>
          <Badge appearance="solid" icon={Flash}>
            Pro
          </Badge>
        </Exemplo>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'variant', tipo: "'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'", padrao: "'neutral'", descricao: 'Tom do selo.' },
            { nome: 'appearance', tipo: "'soft' | 'solid' | 'outline'", padrao: "'soft'", descricao: 'Fundo suave, cor cheia ou só o contorno.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 20, 24 ou 28px.' },
            { nome: 'dot', tipo: 'boolean', padrao: 'false', descricao: 'Ponto de status antes do texto, na cor do tom.' },
            { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Texto do selo.' },
            { nome: '...span', tipo: 'HTMLAttributes', descricao: 'Aceita os atributos nativos de span.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ------------------------------------------------------------------- Pill */

const PILLS: PillVariant[] = ['surface', 'muted', 'brand', 'glass']
const FILTROS = ['Todas', 'Encontradas', 'Faltando', 'Sugeridas']
const HABILIDADES = ['React', 'TypeScript', 'Design system', 'Testes A/B']

function PaginaPill() {
  const [filtro, setFiltro] = useState('Todas')
  const [habilidades, setHabilidades] = useState(HABILIDADES)

  return (
    <>
      <Exemplo
        codigo={`
import { Pill } from '@/ds/components/Pill'

<Pill variant="brand">Por que o Fitcheck</Pill>

<Pill variant="muted" selected={filtro === 'Faltando'} onClick={() => setFiltro('Faltando')}>
  Faltando
</Pill>

<Pill onRemove={() => remover('React')} removeLabel="Remover React">React</Pill>
`}
      >
        <div className="flex w-full flex-col items-center gap-20">
          <Pill variant="brand">Por que o Fitcheck</Pill>
          <div role="group" aria-label="Filtrar etiquetas" className="flex flex-wrap justify-center gap-8">
            {FILTROS.map((nome) => (
              <Pill key={nome} variant="muted" selected={filtro === nome} onClick={() => setFiltro(nome)}>
                {nome}
              </Pill>
            ))}
          </div>
          <div className="flex min-h-32 flex-wrap items-center justify-center gap-8">
            {habilidades.map((nome) => (
              <Pill key={nome} onRemove={() => setHabilidades(habilidades.filter((item) => item !== nome))} removeLabel={`Remover ${nome}`}>
                {nome}
              </Pill>
            ))}
            {habilidades.length < HABILIDADES.length && (
              <Button size="sm" variant="ghost" leftIcon={Refresh} onClick={() => setHabilidades(HABILIDADES)}>
                Restaurar
              </Button>
            )}
          </div>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="A variante glass é para cima de fotos e de fundos com grade. Nas outras superfícies, prefira surface ou muted.">
        <Variantes colunas={4}>
          {PILLS.map((variante) => (
            <Variante key={variante} rotulo={variante} className={variante === 'glass' ? 'ds-grade rounded-ds-sm bg-ds-bg-muted' : undefined}>
              <Pill variant={variante}>Sob medida</Pill>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Pill size="sm">Pequena</Pill>
<Pill size="md">Média</Pill>
<Pill size="lg">Grande</Pill>
`}
        >
          {TAMANHOS.map((tamanho: PillSize) => (
            <Pill key={tamanho} size={tamanho} icon={Briefcase}>
              {{ sm: 'Pequena', md: 'Média', lg: 'Grande' }[tamanho]}
            </Pill>
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="A pílula só ganha hover, pressionado e foco quando é clicável.">
        <Variantes colunas={4}>
          <Variante rotulo="default">
            <Pill variant="muted" onClick={() => {}}>
              Faltando
            </Pill>
          </Variante>
          <Variante rotulo="hover">
            <Pill variant="muted" onClick={() => {}} className="bg-ds-border!">
              Faltando
            </Pill>
          </Variante>
          <Variante rotulo="pressed">
            <Pill variant="muted" onClick={() => {}} className="scale-97 bg-ds-border-strong!">
              Faltando
            </Pill>
          </Variante>
          <Variante rotulo="focus-visible">
            <Pill variant="muted" onClick={() => {}} className="outline-2 outline-offset-2 outline-ds-focus">
              Faltando
            </Pill>
          </Variante>
          <Variante rotulo="selected">
            <Pill variant="muted" selected onClick={() => {}}>
              Faltando
            </Pill>
          </Variante>
          <Variante rotulo="disabled">
            <Pill variant="muted" disabled onClick={() => {}}>
              Faltando
            </Pill>
          </Variante>
          <Variante rotulo="removível">
            <Pill onRemove={() => {}} removeLabel="Remover Figma">
              Figma
            </Pill>
          </Variante>
          <Variante rotulo="removível disabled">
            <Pill disabled onRemove={() => {}} removeLabel="Remover Figma">
              Figma
            </Pill>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Com ícone">
        <Exemplo
          codigo={`
<Pill icon={Location}>São Paulo, híbrido</Pill>
<Pill variant="brand" icon={MagicStar}>Reescrito pelo Fitcheck</Pill>
`}
        >
          <Pill icon={Location}>São Paulo, híbrido</Pill>
          <Pill variant="brand" icon={MagicStar}>
            Reescrito pelo Fitcheck
          </Pill>
          <Pill variant="muted" icon={Briefcase} size="lg">
            Product Designer
          </Pill>
        </Exemplo>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          Com onClick a pílula vira um button de verdade e, se receber selected, anuncia o estado com aria-pressed. O botão de remover tem nome próprio em
          removeLabel: inclua o nome do item, como "Remover React". O alvo de toque do x passa da área visível para chegar a 32px.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'variant', tipo: "'surface' | 'muted' | 'brand' | 'glass'", padrao: "'surface'", descricao: 'Superfície da pílula.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 28, 32 ou 40px.' },
            { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
            { nome: 'onClick', tipo: '(evento) => void', descricao: 'Torna a pílula um botão.' },
            { nome: 'selected', tipo: 'boolean', descricao: 'Marca a pílula clicável como ativa, com aria-pressed.' },
            { nome: 'onRemove', tipo: '() => void', descricao: 'Mostra o botão de remover e avisa o clique.' },
            { nome: 'removeLabel', tipo: 'string', padrao: "'Remover'", descricao: 'Nome acessível do botão de remover.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o clique e a remoção.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na raiz.' },
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Texto da pílula.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------------------------------- Tag-etiqueta */

const ESTADOS_TAG: TagEtiquetaState[] = ['apagada', 'acesa', 'parcial', 'faltando', 'sugerida']
const PALAVRAS_DA_VAGA: { palavra: string; estado: TagEtiquetaState; vezes?: string }[] = [
  { palavra: 'Figma', estado: 'acesa', vezes: '4x' },
  { palavra: 'Design system', estado: 'acesa', vezes: '2x' },
  { palavra: 'Pesquisa com usuários', estado: 'parcial', vezes: '1x' },
  { palavra: 'Acessibilidade', estado: 'faltando' },
  { palavra: 'Prototipagem', estado: 'acesa', vezes: '3x' },
]
const SUGESTOES = ['Testes A/B', 'Métricas de produto', 'Design tokens']
const LEGENDA_TAG: Record<TagEtiquetaState, string> = {
  apagada: 'neutra',
  acesa: 'tem',
  parcial: 'tem em parte',
  faltando: 'falta',
  sugerida: 'sugerida pelo Fitcheck',
}

function PaginaTagEtiqueta() {
  const [estado, setEstado] = useState<TagEtiquetaState>('sugerida')
  const [aceitas, setAceitas] = useState<string[]>([])

  return (
    <>
      <Exemplo
        codigo={`
import { TagEtiqueta } from '@/ds/components/TagEtiqueta'

<TagEtiqueta state="acesa" count="4x">Figma</TagEtiqueta>
<TagEtiqueta state="parcial" count="1x">Pesquisa com usuários</TagEtiqueta>
<TagEtiqueta state="faltando">Acessibilidade</TagEtiqueta>

<TagEtiqueta state={aceita ? 'acesa' : 'sugerida'} onClick={aceitar}>
  Testes A/B
</TagEtiqueta>
`}
      >
        <Palco
          controles={
            <>
              <Opcoes rotulo="Estado da tag grande" opcoes={ESTADOS_TAG} valor={estado} aoMudar={setEstado} />
              <p className="text-center text-ds-footnote text-ds-fg-muted">
                Clique nas sugeridas para aceitar: a borda em espectro some e o ponto vira verde.
              </p>
            </>
          }
        >
          <div className="flex w-full flex-col items-center gap-24">
            <TagEtiqueta size="lg" state={estado} onClick={() => setEstado(ESTADOS_TAG[(ESTADOS_TAG.indexOf(estado) + 1) % ESTADOS_TAG.length])}>
              Design system
            </TagEtiqueta>
            <div className="flex flex-wrap items-center justify-center gap-8">
              {PALAVRAS_DA_VAGA.map((item) => (
                <TagEtiqueta key={item.palavra} state={item.estado} count={item.vezes}>
                  {item.palavra}
                </TagEtiqueta>
              ))}
              {SUGESTOES.map((palavra) => (
                <TagEtiqueta
                  key={palavra}
                  state={aceitas.includes(palavra) ? 'acesa' : 'sugerida'}
                  onClick={() => setAceitas(aceitas.includes(palavra) ? aceitas.filter((item) => item !== palavra) : [...aceitas, palavra])}
                >
                  {palavra}
                </TagEtiqueta>
              ))}
            </div>
          </div>
        </Palco>
      </Exemplo>

      <Secao
        titulo="Variantes"
        descricao="Cada estado é uma leitura da análise: o currículo tem a palavra (acesa), tem em parte (parcial), não tem (faltando), o Fitcheck sugeriu ou adicionou (sugerida), ou ela ainda não foi avaliada (apagada)."
      >
        <Variantes colunas={5}>
          {ESTADOS_TAG.map((nome) => (
            <Variante key={nome} rotulo={`${nome} (${LEGENDA_TAG[nome]})`}>
              <TagEtiqueta state={nome}>Liderança</TagEtiqueta>
            </Variante>
          ))}
          {ESTADOS_TAG.map((nome) => (
            <Variante key={nome} rotulo={`${nome} com count`}>
              <TagEtiqueta state={nome} count={nome === 'faltando' || nome === 'apagada' ? '0x' : '2x'}>
                Liderança
              </TagEtiqueta>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<TagEtiqueta size="sm" state="acesa">SQL</TagEtiqueta>
<TagEtiqueta size="md" state="acesa">SQL</TagEtiqueta>
<TagEtiqueta size="lg" state="acesa">SQL</TagEtiqueta>
`}
        >
          {TAMANHOS.map((tamanho: TagEtiquetaSize) => (
            <TagEtiqueta key={tamanho} size={tamanho} state="acesa" count="3x">
              SQL
            </TagEtiqueta>
          ))}
          {TAMANHOS.map((tamanho: TagEtiquetaSize) => (
            <TagEtiqueta key={tamanho} size={tamanho} state="sugerida" onClick={() => {}}>
              Python
            </TagEtiqueta>
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="Só a tag clicável reage: fundo no hover e um aperto curto, com mola, no clique. Com movimento reduzido, a troca de estado é seca.">
        <Variantes colunas={4}>
          <Variante rotulo="default">
            <TagEtiqueta onClick={() => {}}>Scrum</TagEtiqueta>
          </Variante>
          <Variante rotulo="hover">
            <TagEtiqueta onClick={() => {}} className="border-ds-border-strong! bg-ds-bg-muted!">
              Scrum
            </TagEtiqueta>
          </Variante>
          <Variante rotulo="pressed">
            <TagEtiqueta onClick={() => {}} className="scale-97 border-ds-border-strong! bg-ds-bg-muted!">
              Scrum
            </TagEtiqueta>
          </Variante>
          <Variante rotulo="focus-visible">
            <TagEtiqueta onClick={() => {}} className="outline-2 outline-offset-2 outline-ds-focus">
              Scrum
            </TagEtiqueta>
          </Variante>
          <Variante rotulo="disabled">
            <TagEtiqueta onClick={() => {}} disabled>
              Scrum
            </TagEtiqueta>
          </Variante>
          <Variante rotulo="estática">
            <TagEtiqueta state="acesa">Scrum</TagEtiqueta>
          </Variante>
          <Variante rotulo="sugerida, pronta para aceitar">
            <TagEtiqueta state="sugerida" onClick={() => {}}>
              Scrum
            </TagEtiqueta>
          </Variante>
          <Variante rotulo="texto longo">
            <TagEtiqueta state="faltando" size="sm">
              Gestão de stakeholders
            </TagEtiqueta>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O estado nunca depende só da cor: cada tag leva um texto para leitores de tela ("encontrada", "encontrada em parte", "falta no currículo",
          "sugerida pelo Fitcheck", "não avaliada"), a faltando tem contorno tracejado e a sugerida, borda em espectro. Com onClick a tag é um button
          nativo, com foco visível e alvo de toque de 32px mesmo no tamanho sm. As animações somem com prefers-reduced-motion.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'state', tipo: "'apagada' | 'acesa' | 'parcial' | 'faltando' | 'sugerida'", padrao: "'apagada'", descricao: 'Situação da palavra-chave. A troca entre estados é animada.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 24, 28 ou 32px.' },
            { nome: 'count', tipo: 'ReactNode', descricao: 'Contador ou atalho em mono depois da palavra, como "3x".' },
            { nome: 'onClick', tipo: '(evento) => void', descricao: 'Torna a tag um botão. Na sugerida, mostra o "+" de aceitar.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o clique e desliga o movimento.' },
            { nome: 'cord', tipo: 'boolean', descricao: 'Obsoleta e sem efeito. Continua aceita só para não quebrar usos antigos.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na raiz.' },
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'A palavra-chave.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ------------------------------------------------------------ MedidorFita */

const VALORES_EXEMPLO = [18, 46, 72, 94] as const

function PaginaMedidorFita() {
  const [valor, setValor] = useState(72)

  return (
    <>
      <Exemplo
        codigo={`
import { MedidorFita } from '@/ds/components/MedidorFita'

const [aderencia, setAderencia] = useState(72)

<MedidorFita value={aderencia} size="lg" label="Aderência à vaga" animateOnMount />
`}
      >
        <Palco
          controles={
            <>
              <Deslizador rotulo="Aderência" valor={valor} aoMudar={setValor} />
              <Opcoes rotulo="Valores de exemplo" opcoes={VALORES_EXEMPLO} valor={valor as (typeof VALORES_EXEMPLO)[number]} aoMudar={setValor} />
            </>
          }
        >
          <MedidorFita value={valor} size="lg" label="Aderência à vaga" animateOnMount />
        </Palco>
      </Exemplo>

      <Secao titulo="Variantes" descricao="A faixa é preenchida com o espectro até o valor, e o rótulo ao lado do número diz em que faixa ele caiu, com cor semântica. Os limites padrão são 50 e 75 e podem ser trocados com thresholds.">
        <Variantes colunas={3}>
          <Variante rotulo="baixa (menor que 50)">
            <MedidorFita value={32} size="sm" />
          </Variante>
          <Variante rotulo="média (50 a 74)">
            <MedidorFita value={61} size="sm" />
          </Variante>
          <Variante rotulo="alta (75 ou mais)">
            <MedidorFita value={88} size="sm" />
          </Variante>
          <Variante rotulo="label">
            <MedidorFita value={74} size="sm" label="Aderência" />
          </Variante>
          <Variante rotulo="hideLevel">
            <MedidorFita value={74} size="sm" hideLevel />
          </Variante>
          <Variante rotulo="fullWidth">
            <MedidorFita value={74} size="sm" fullWidth />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<MedidorFita value={64} size="sm" />
<MedidorFita value={64} size="md" />
<MedidorFita value={64} size="lg" />
`}
          className="items-end gap-40"
        >
          {TAMANHOS.map((tamanho: MedidorFitaSize) => (
            <MedidorFita key={tamanho} value={64} size={tamanho} />
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="O ponteiro e o número andam juntos a cada mudança de valor. Com movimento reduzido eles vão direto ao valor, sem deslizar nem contar.">
        <Variantes colunas={3}>
          <Variante rotulo="vazio (0)">
            <MedidorFita value={0} size="sm" />
          </Variante>
          <Variante rotulo="no limite (50)">
            <MedidorFita value={50} size="sm" />
          </Variante>
          <Variante rotulo="cheio (100)">
            <MedidorFita value={100} size="sm" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O medidor usa role="meter" com aria-valuenow, aria-valuemin e aria-valuemax, e descreve o valor em aria-valuetext, por exemplo "72 de 100,
          aderência média". A régua e o número animado são decorativos e ficam fora da leitura. O nome vem de label ou de aria-label.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'value', tipo: 'number', obrigatoria: true, descricao: 'Aderência de 0 a 100.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Largura padrão de 200, 280 ou 360px.' },
            { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo em mono acima do número. Também nomeia o medidor.' },
            { nome: 'thresholds', tipo: '[number, number]', padrao: '[50, 75]', descricao: 'Limites entre aderência baixa, média e alta.' },
            { nome: 'levelLabels', tipo: '[string, string, string]', padrao: "['Aderência baixa', …]", descricao: 'Nome de cada faixa, ao lado do número e em aria-valuetext.' },
            { nome: 'hideLevel', tipo: 'boolean', padrao: 'false', descricao: 'Esconde o nome da faixa.' },
            { nome: 'fullWidth', tipo: 'boolean', padrao: 'false', descricao: 'Ocupa a largura do contêiner.' },
            { nome: 'animateOnMount', tipo: 'boolean', padrao: 'false', descricao: 'Preenche a régua a partir do zero ao aparecer.' },
            { nome: 'aria-label', tipo: 'string', padrao: "'Aderência'", descricao: 'Nome acessível quando não há label em texto.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na raiz.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* -------------------------------------------------------------- ScoreRing */

const TONS_ANEL: ScoreRingTone[] = ['espectro', 'auto', 'neutral', 'brand', 'success', 'warning', 'danger']

function PaginaScoreRing() {
  const [nota, setNota] = useState(82)

  return (
    <>
      <Exemplo
        codigo={`
import { ScoreRing } from '@/ds/components/ScoreRing'

<ScoreRing value={nota} size="lg" showMax label="Nota do currículo" animateOnMount />
`}
      >
        <Palco
          controles={
            <>
              <Deslizador rotulo="Nota" valor={nota} aoMudar={setNota} />
              <Opcoes rotulo="Notas de exemplo" opcoes={VALORES_EXEMPLO} valor={nota as (typeof VALORES_EXEMPLO)[number]} aoMudar={setNota} />
            </>
          }
        >
          <ScoreRing value={nota} size="lg" showMax label="Nota do currículo" animateOnMount />
        </Palco>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O padrão é o espectro, reservado à nota que o Fitcheck calcula. O tom auto escolhe a cor semântica pelo nível, e os tons fixos servem para anéis que não julgam.">
        <Variantes colunas={4}>
          {TONS_ANEL.map((tom) => (
            <Variante key={tom} rotulo={tom}>
              <ScoreRing value={tom === 'auto' ? 64 : 78} tone={tom} />
            </Variante>
          ))}
          <Variante rotulo="showMax">
            <ScoreRing value={78} showMax />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<ScoreRing value={86} size="sm" />
<ScoreRing value={86} size="md" />
<ScoreRing value={86} size="lg" showMax label="Aderência" />
`}
          className="items-end gap-32"
        >
          {TAMANHOS.map((tamanho: ScoreRingSize) => (
            <ScoreRing key={tamanho} value={86} size={tamanho} showMax={tamanho === 'lg'} label={tamanho === 'lg' ? 'Aderência' : undefined} />
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="O arco enche junto com a contagem. No tom auto, abaixo de 50 é perigo, de 50 a 74 é alerta e de 75 em diante é sucesso.">
        <Variantes colunas={5}>
          <Variante rotulo="vazio (0)">
            <ScoreRing value={0} />
          </Variante>
          <Variante rotulo="auto baixo (28)">
            <ScoreRing value={28} tone="auto" />
          </Variante>
          <Variante rotulo="auto médio (61)">
            <ScoreRing value={61} tone="auto" />
          </Variante>
          <Variante rotulo="auto alto (90)">
            <ScoreRing value={90} tone="auto" />
          </Variante>
          <Variante rotulo="cheio (100)">
            <ScoreRing value={100} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O anel usa role="meter" e anuncia "82 de 100". O nome vem de label, quando é texto, ou de aria-label. Com movimento reduzido o arco e o número
          vão direto ao valor.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'value', tipo: 'number', obrigatoria: true, descricao: 'Nota de 0 a 100.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Diâmetro de 48, 80 ou 120px.' },
            { nome: 'tone', tipo: "'espectro' | 'auto' | 'neutral' | 'brand' | 'success' | 'warning' | 'danger'", padrao: "'espectro'", descricao: 'Traço do arco. espectro usa o gradiente; auto escolhe a cor semântica pelo nível.' },
            { nome: 'thresholds', tipo: '[number, number]', padrao: '[50, 75]', descricao: 'Limites entre nível baixo, médio e alto no tom auto.' },
            { nome: 'showMax', tipo: 'boolean', padrao: 'false', descricao: 'Mostra "/100" abaixo do número, nos tamanhos md e lg.' },
            { nome: 'label', tipo: 'ReactNode', descricao: 'Texto abaixo do anel. Também nomeia o medidor.' },
            { nome: 'animateOnMount', tipo: 'boolean', padrao: 'false', descricao: 'Enche o arco a partir do zero ao aparecer.' },
            { nome: 'aria-label', tipo: 'string', padrao: "'Nota'", descricao: 'Nome acessível quando não há label em texto.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na raiz.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* --------------------------------------------------------------- Progress */

const TONS_BARRA: ProgressTone[] = ['neutral', 'brand', 'espectro', 'success', 'warning', 'danger']
const ETAPAS = ['Lendo o currículo', 'Lendo a vaga', 'Comparando palavras-chave', 'Medindo a aderência', 'Análise pronta']

function PaginaProgress() {
  const [passo, setPasso] = useState(2)
  const [valor, setValor] = useState(40)

  return (
    <>
      <Exemplo
        codigo={`
import { Progress } from '@/ds/components/Progress'

<Progress value={valor} label="Enviando o currículo" showValue />

<Progress tone="espectro" steps={5} value={passo} label="Lendo a vaga" showValue />
`}
      >
        <div className="flex w-full max-w-ds-prosa flex-col gap-28">
          <div className="flex flex-col gap-12">
            <Progress value={valor} label="Enviando o currículo" showValue />
            <div className="flex flex-wrap gap-8">
              <Button size="sm" variant="tertiary" onClick={() => setValor(Math.max(0, valor - 20))}>
                Voltar 20%
              </Button>
              <Button size="sm" variant="tertiary" onClick={() => setValor(Math.min(100, valor + 20))}>
                Avançar 20%
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-12">
            <Progress tone="espectro" steps={5} value={passo} label={ETAPAS[Math.max(0, passo - 1)]} showValue />
            <div className="flex flex-wrap gap-8">
              <Button size="sm" variant="tertiary" onClick={() => setPasso(Math.max(0, passo - 1))}>
                Passo anterior
              </Button>
              <Button size="sm" variant="tertiary" onClick={() => setPasso(Math.min(5, passo + 1))}>
                Próximo passo
              </Button>
            </div>
          </div>
        </div>
      </Exemplo>

      <Secao
        titulo="Variantes"
        descricao="A barra é neutra por padrão. O tom espectro fica só para o progresso de uma análise do Fitcheck, e os semânticos para resultado: concluído, atenção, erro."
      >
        <Variantes colunas={3}>
          <Variante rotulo="determinada">
            <Progress value={60} aria-label="Progresso da análise" />
          </Variante>
          <Variante rotulo="indeterminada">
            <Progress aria-label="Carregando análise" />
          </Variante>
          <Variante rotulo="steps">
            <Progress steps={4} value={3} aria-label="Etapas da análise" />
          </Variante>
          {TONS_BARRA.map((tom) => (
            <Variante key={tom} rotulo={`tone ${tom}`}>
              <Progress value={70} tone={tom} aria-label={`Progresso no tom ${tom}`} />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Progress size="sm" value={45} aria-label="Progresso" />
<Progress size="md" value={45} aria-label="Progresso" />
<Progress size="lg" value={45} aria-label="Progresso" />
`}
        >
          <div className="flex w-full max-w-ds-prosa flex-col gap-20">
            {TAMANHOS.map((tamanho: ProgressSize) => (
              <Progress key={tamanho} size={tamanho} value={45} aria-label={`Progresso ${tamanho}`} />
            ))}
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante rotulo="vazia (0%)">
            <Progress value={0} label="Envio" showValue />
          </Variante>
          <Variante rotulo="em andamento">
            <Progress value={45} label="Envio" showValue />
          </Variante>
          <Variante rotulo="completa">
            <Progress value={100} tone="success" label="Envio" showValue />
          </Variante>
          <Variante rotulo="indeterminada com rótulo">
            <Progress label="Gerando PDF" />
          </Variante>
          <Variante rotulo="erro">
            <Progress value={45} tone="danger" label="Envio interrompido" showValue />
          </Variante>
          <Variante rotulo="análise em andamento">
            <Progress tone="espectro" label="Comparando palavras-chave" />
          </Variante>
          <Variante rotulo="análise determinada">
            <Progress tone="espectro" value={64} label="Medindo a aderência" showValue />
          </Variante>
          <Variante rotulo="steps em andamento">
            <Progress tone="espectro" steps={5} value={3} label="Comparando palavras-chave" showValue />
          </Variante>
          <Variante rotulo="steps completo">
            <Progress steps={5} value={5} tone="success" label="Análise pronta" showValue />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          A barra usa role="progressbar". Na versão indeterminada ela não informa aria-valuenow, que é como leitores de tela entendem "em andamento,
          sem previsão". Sem label visível, passe aria-label. Com movimento reduzido a barra indeterminada fica parada.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'value', tipo: 'number', descricao: 'Valor atual. Sem valor, a barra fica indeterminada.' },
            { nome: 'max', tipo: 'number', padrao: '100', descricao: 'Valor máximo.' },
            { nome: 'steps', tipo: 'number', descricao: 'Divide a barra em segmentos. value passa a contar passos concluídos.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Espessura de 4, 8 ou 12px.' },
            { nome: 'tone', tipo: "'neutral' | 'brand' | 'espectro' | 'success' | 'warning' | 'danger'", padrao: "'neutral'", descricao: 'Cor do preenchimento. espectro é só para progresso de análise.' },
            { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo visível acima da barra.' },
            { nome: 'showValue', tipo: 'boolean', padrao: 'false', descricao: 'Mostra em mono a porcentagem, ou "2 de 5" nos passos.' },
            { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível quando não há label.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na raiz.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------------------------------------- Avatar */

const TAMANHOS_AVATAR: AvatarSize[] = ['sm', 'md', 'lg', 'xl']
const STATUS: AvatarStatus[] = ['online', 'busy', 'away', 'offline']
const PESSOAS = [
  { nome: 'Júlia Andrade', foto: foto('julia') },
  { nome: 'Rafael Lima', foto: foto('rafael') },
  { nome: 'Camila Torres', foto: foto('camila') },
  { nome: 'Lucas Prado', foto: foto('lucas') },
  { nome: 'Marina Sato', foto: foto('marina') },
  { nome: 'Pedro Nunes', foto: foto('pedro') },
]

function PaginaAvatar() {
  const [comFoto, setComFoto] = useState(true)
  const [estado, setEstado] = useState<AvatarStatus>('online')

  return (
    <>
      <Exemplo
        codigo={`
import { Avatar } from '@/ds/components/Avatar'

<Avatar name="Júlia Andrade" src="/avatares/julia.webp" size="xl" status="online" />
`}
      >
        <Palco
          controles={
            <>
              <Opcoes rotulo="Status" opcoes={STATUS} valor={estado} aoMudar={setEstado} />
              <Button size="sm" variant="ghost" aria-pressed={!comFoto} onClick={() => setComFoto(!comFoto)}>
                {comFoto ? 'Ver sem foto' : 'Ver com foto'}
              </Button>
            </>
          }
        >
          <Avatar name="Júlia Andrade" src={comFoto ? foto('julia') : undefined} size="xl" status={estado} />
          <div className="flex flex-col">
            <span className="text-ds-headline text-ds-fg">Júlia Andrade</span>
            <span className="text-ds-footnote text-ds-fg-muted">Product Designer, aderência de 86</span>
          </div>
        </Palco>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Sem foto, o avatar mostra as iniciais sobre um de cinco tons neutros. O tom sai do nome, então a mesma pessoa tem sempre o mesmo. Um fio de borda separa o avatar do fundo.">
        <Variantes colunas={6}>
          {PESSOAS.map((pessoa) => (
            <Variante key={pessoa.nome} rotulo="imagem">
              <Avatar name={pessoa.nome} src={pessoa.foto} size="lg" />
            </Variante>
          ))}
          {['Júlia Andrade', 'Rafael Lima', 'Camila Torres', 'Bruno Sá', 'Marina', 'Ana Paula Reis'].map((nome) => (
            <Variante key={nome} rotulo="iniciais">
              <Avatar name={nome} size="lg" />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Avatar name="Rafael Lima" src="/avatares/rafael.webp" size="sm" />
<Avatar name="Rafael Lima" src="/avatares/rafael.webp" size="md" />
<Avatar name="Rafael Lima" src="/avatares/rafael.webp" size="lg" />
<Avatar name="Rafael Lima" src="/avatares/rafael.webp" size="xl" />
`}
        >
          {TAMANHOS_AVATAR.map((tamanho) => (
            <Avatar key={tamanho} name="Rafael Lima" src={foto('rafael')} size={tamanho} status="online" />
          ))}
          {TAMANHOS_AVATAR.map((tamanho) => (
            <Avatar key={tamanho} name="Camila Torres" size={tamanho} />
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={6}>
          {STATUS.map((nome) => (
            <Variante key={nome} rotulo={`status ${nome}`}>
              <Avatar name="Marina Sato" src={foto('marina')} size="lg" status={nome} />
            </Variante>
          ))}
          <Variante rotulo="imagem com erro">
            <Avatar name="Lucas Prado" src="/avatares/nao-existe.webp" size="lg" />
          </Variante>
          <Variante rotulo="sem nome">
            <Avatar name="" size="lg" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O avatar é anunciado como uma imagem com o nome da pessoa e, quando há status, com o status em texto: "Marina Sato, online". O ponto colorido é
          só reforço visual. Se o nome já aparece ao lado, esconda o avatar com aria-hidden no contêiner.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'name', tipo: 'string', obrigatoria: true, descricao: 'Nome da pessoa: texto alternativo, iniciais e tom do fallback.' },
            { nome: 'src', tipo: 'string', descricao: 'Endereço da foto. Se falhar, entram as iniciais.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg' | 'xl'", padrao: "'md'", descricao: 'Diâmetro de 32, 40, 48 ou 64px.' },
            { nome: 'status', tipo: "'online' | 'busy' | 'away' | 'offline'", descricao: 'Indicador no canto inferior direito.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na raiz.' },
          ]}
        />
      </Secao>
    </>
  )
}

function PaginaAvatarGroup() {
  const [maximo, setMaximo] = useState(4)

  return (
    <>
      <Exemplo
        codigo={`
import { Avatar, AvatarGroup } from '@/ds/components/Avatar'

<AvatarGroup max={4} size="lg" aria-label="Quem revisou este currículo">
  <Avatar name="Júlia Andrade" src="/avatares/julia.webp" />
  <Avatar name="Rafael Lima" src="/avatares/rafael.webp" />
  <Avatar name="Camila Torres" src="/avatares/camila.webp" />
  <Avatar name="Lucas Prado" src="/avatares/lucas.webp" />
  <Avatar name="Marina Sato" src="/avatares/marina.webp" />
  <Avatar name="Pedro Nunes" src="/avatares/pedro.webp" />
</AvatarGroup>
`}
      >
        <Palco controles={<Opcoes rotulo="Máximo de avatares" opcoes={[2, 3, 4, 5, 6] as const} valor={maximo as 2 | 3 | 4 | 5 | 6} aoMudar={setMaximo} />}>
          <AvatarGroup max={maximo} size="lg" aria-label="Quem revisou este currículo">
            {PESSOAS.map((pessoa) => (
              <Avatar key={pessoa.nome} name={pessoa.nome} src={pessoa.foto} />
            ))}
          </AvatarGroup>
          <span className="text-ds-footnote text-ds-fg-muted">6 pessoas revisaram este currículo</span>
        </Palco>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={3}>
          <Variante rotulo="com fotos">
            <AvatarGroup aria-label="Recrutadoras">
              {PESSOAS.slice(0, 4).map((pessoa) => (
                <Avatar key={pessoa.nome} name={pessoa.nome} src={pessoa.foto} />
              ))}
            </AvatarGroup>
          </Variante>
          <Variante rotulo="com iniciais">
            <AvatarGroup aria-label="Time de produto">
              {['Bruno Sá', 'Ana Paula Reis', 'Camila Torres', 'Rafael Lima'].map((nome) => (
                <Avatar key={nome} name={nome} />
              ))}
            </AvatarGroup>
          </Variante>
          <Variante rotulo="max={3}">
            <AvatarGroup max={3} aria-label="Candidatos">
              {PESSOAS.map((pessoa) => (
                <Avatar key={pessoa.nome} name={pessoa.nome} src={pessoa.foto} />
              ))}
            </AvatarGroup>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos" descricao="O tamanho do grupo vale para todos os avatares de dentro.">
        <Variantes colunas={2}>
          {TAMANHOS_AVATAR.map((tamanho) => (
            <Variante key={tamanho} rotulo={tamanho}>
              <AvatarGroup size={tamanho} max={3} aria-label={`Grupo ${tamanho}`}>
                {PESSOAS.map((pessoa) => (
                  <Avatar key={pessoa.nome} name={pessoa.nome} src={pessoa.foto} />
                ))}
              </AvatarGroup>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="No hover os avatares se afastam de leve, com mola suave. Com movimento reduzido, ficam parados.">
        <Variantes colunas={3}>
          <Variante rotulo="default">
            <AvatarGroup aria-label="Grupo em repouso">
              {PESSOAS.slice(0, 4).map((pessoa) => (
                <Avatar key={pessoa.nome} name={pessoa.nome} src={pessoa.foto} />
              ))}
            </AvatarGroup>
          </Variante>
          <Variante rotulo="hover">
            <AvatarGroup aria-label="Grupo com o ponteiro em cima" className="gap-6">
              {PESSOAS.slice(0, 4).map((pessoa) => (
                <Avatar key={pessoa.nome} name={pessoa.nome} src={pessoa.foto} />
              ))}
            </AvatarGroup>
          </Variante>
          <Variante rotulo="um só">
            <AvatarGroup aria-label="Grupo de uma pessoa">
              <Avatar name="Pedro Nunes" src={foto('pedro')} />
            </AvatarGroup>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'max', tipo: 'number', descricao: 'Quantos avatares aparecem. O resto vira "+N".' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg' | 'xl'", padrao: "'md'", descricao: 'Tamanho aplicado a todos os avatares do grupo.' },
            { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível do grupo.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na raiz.' },
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Os Avatar do grupo.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* -------------------------------------------------------------------- Kbd */

const ATALHOS = [
  { acao: 'Abrir o chat de edição', mac: ['⌘', 'K'], pc: ['Ctrl', 'K'] },
  { acao: 'Analisar de novo', mac: ['⌘', '↵'], pc: ['Ctrl', 'Enter'] },
  { acao: 'Desfazer ajuste', mac: ['⌘', 'Z'], pc: ['Ctrl', 'Z'] },
  { acao: 'Exportar em PDF', mac: ['⇧', '⌘', 'E'], pc: ['Ctrl', 'Shift', 'E'] },
]

function PaginaKbd() {
  const [sistema, setSistema] = useState<'macOS' | 'Windows'>('macOS')

  return (
    <>
      <Exemplo
        codigo={`
import { Kbd } from '@/ds/components/Kbd'

<Kbd keys={['⌘', 'K']} />
<Kbd keys={['Ctrl', 'K']} separator="+" />
`}
      >
        <Palco controles={<Opcoes rotulo="Sistema" opcoes={['macOS', 'Windows'] as const} valor={sistema} aoMudar={setSistema} />}>
          <ul role="list" className="flex w-full max-w-ds-prosa flex-col">
            {ATALHOS.map((atalho) => (
              <li key={atalho.acao} className="flex items-center justify-between gap-16 border-b border-ds-border py-10 text-ds-subheadline text-ds-fg last:border-b-0">
                {atalho.acao}
                {sistema === 'macOS' ? <Kbd keys={atalho.mac} /> : <Kbd keys={atalho.pc} separator="+" />}
              </li>
            ))}
          </ul>
        </Palco>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={4}>
          <Variante rotulo="tecla">
            <Kbd>Esc</Kbd>
          </Variante>
          <Variante rotulo="símbolo">
            <Kbd>⌘</Kbd>
          </Variante>
          <Variante rotulo="keys">
            <Kbd keys={['⌘', 'K']} />
          </Variante>
          <Variante rotulo="keys + separator">
            <Kbd keys={['Ctrl', 'Shift', 'P']} separator="+" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Kbd size="sm" keys={['⌘', 'K']} />
<Kbd size="md" keys={['⌘', 'K']} />
<Kbd size="lg" keys={['⌘', 'K']} />
`}
        >
          {TAMANHOS.map((tamanho: KbdSize) => (
            <Kbd key={tamanho} size={tamanho} keys={['⌘', 'K']} />
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="A tecla é só leitura, em mono, sem hover nem foco. O que muda é o contexto em que aparece.">
        <Variantes colunas={3}>
          <Variante rotulo="no texto">
            <p className="text-ds-subheadline text-ds-fg-secondary">
              Aperte <Kbd size="sm">Esc</Kbd> para fechar.
            </p>
          </Variante>
          <Variante rotulo="em um botão">
            <Button variant="tertiary">
              Buscar vaga <Kbd size="sm" keys={['⌘', 'K']} />
            </Button>
          </Variante>
          <Variante rotulo="setas">
            <Kbd keys={['↑', '↓', '←', '→']} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 20, 24 ou 28px.' },
            { nome: 'keys', tipo: 'string[]', descricao: 'Combinação de teclas, uma por item.' },
            { nome: 'separator', tipo: 'ReactNode', descricao: 'O que vai entre as teclas da combinação, como "+".' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Conteúdo de uma tecla só, quando não há keys.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------------------------------------------------------------- Divider */

function PaginaDivider() {
  const [variante, setVariante] = useState<DividerVariant>('tracejado')
  const [rodada, setRodada] = useState(0)

  return (
    <>
      <Exemplo
        codigo={`
import { Divider } from '@/ds/components/Divider'

<Divider variant="tracejado" animated />
<Divider variant="tracejado">ou cole o texto da vaga</Divider>
`}
      >
        <Palco
          controles={
            <>
              <Opcoes rotulo="Variante" opcoes={['liso', 'tracejado'] as const} valor={variante as 'liso' | 'tracejado'} aoMudar={setVariante} />
              <Button size="sm" variant="ghost" leftIcon={Refresh} onClick={() => setRodada(rodada + 1)}>
                Desenhar de novo
              </Button>
            </>
          }
        >
          <div key={rodada} className="flex w-full max-w-ds-prosa flex-col gap-20">
            <p className="text-ds-subheadline text-ds-fg-secondary">Experiência: 4 anos como Product Designer em fintech.</p>
            <Divider variant={variante} animated />
            <p className="text-ds-subheadline text-ds-fg-secondary">Formação: Design Digital, 2019.</p>
            <Divider variant={variante} animated>
              ou cole o texto da vaga
            </Divider>
          </div>
        </Palco>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O liso separa conteúdo comum. O tracejado é o divisor técnico do Fitcheck: use para ligar etapas e separar blocos da análise. O rótulo sai em mono, caixa alta.">
        <Variantes colunas={2}>
          <Variante rotulo="liso">
            <Divider />
          </Variante>
          <Variante rotulo="tracejado">
            <Divider variant="tracejado" />
          </Variante>
          <Variante rotulo="liso com rótulo">
            <Divider>ou</Divider>
          </Variante>
          <Variante rotulo="tracejado com rótulo">
            <Divider variant="tracejado">Etapa 02</Divider>
          </Variante>
          <Variante rotulo="liso vertical" className="h-48 gap-12 text-ds-footnote text-ds-fg-secondary">
            Currículo <Divider orientation="vertical" /> Vaga
          </Variante>
          <Variante rotulo="tracejado vertical" className="h-48 gap-12 text-ds-footnote text-ds-fg-secondary">
            Currículo <Divider variant="tracejado" orientation="vertical" /> Vaga
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="Com animated, o traço se desenha na primeira vez que entra na tela. Com movimento reduzido ele já nasce pronto.">
        <Variantes colunas={2}>
          <Variante rotulo="parado">
            <Divider variant="tracejado" />
          </Variante>
          <Variante rotulo="animated (a meio caminho)">
            <div className="w-full" style={{ clipPath: 'inset(0 45% 0 0)' }}>
              <Divider variant="tracejado" />
            </div>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O divisor usa role="separator" com a orientação. Quando ele é só enfeite, como entre itens que já estão em uma lista, passe decorative para
          tirá-lo da leitura.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'variant', tipo: "'liso' | 'tracejado'", padrao: "'liso'", descricao: 'Fio contínuo ou divisor tracejado.' },
            { nome: 'orientation', tipo: "'horizontal' | 'vertical'", padrao: "'horizontal'", descricao: 'Na vertical, ocupa a altura do contêiner flex.' },
            { nome: 'animated', tipo: 'boolean', padrao: 'false', descricao: 'O traço se desenha ao entrar na tela, uma vez.' },
            { nome: 'decorative', tipo: 'boolean', padrao: 'false', descricao: 'Esconde o divisor dos leitores de tela.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na raiz.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Rótulo em mono no meio do divisor.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* --------------------------------------------------------------- Skeleton */

function PaginaSkeleton() {
  const [carregando, setCarregando] = useState(true)

  return (
    <>
      <Exemplo
        codigo={`
import { Skeleton } from '@/ds/components/Skeleton'

<section aria-busy={carregando} aria-label="Resumo da análise">
  {carregando ? (
    <>
      <Skeleton variant="circle" width={48} />
      <Skeleton lines={3} />
    </>
  ) : (
    <Resumo />
  )}
</section>
`}
      >
        <Palco
          controles={
            <Button size="sm" variant="tertiary" onClick={() => setCarregando(!carregando)}>
              {carregando ? 'Mostrar conteúdo' : 'Voltar a carregar'}
            </Button>
          }
        >
          <section aria-busy={carregando} aria-label="Resumo da análise" className="flex w-full max-w-ds-prosa items-start gap-16 rounded-ds-md border border-ds-border bg-ds-surface p-20">
            {carregando ? (
              <>
                <Skeleton variant="circle" width={48} />
                <div className="flex min-w-0 flex-1 flex-col gap-12 pt-4">
                  <Skeleton width="40%" height={14} />
                  <Skeleton lines={3} />
                </div>
              </>
            ) : (
              <>
                <Avatar name="Júlia Andrade" src={foto('julia')} size="lg" />
                <div className="flex min-w-0 flex-1 flex-col gap-6">
                  <p className="text-ds-headline text-ds-fg">Júlia Andrade</p>
                  <p className="text-ds-subheadline text-ds-fg-secondary">
                    Seu currículo cobre 12 das 16 palavras-chave da vaga de Product Designer. Faltam acessibilidade, testes A/B, métricas de produto e
                    pesquisa com usuários.
                  </p>
                </div>
              </>
            )}
          </section>
        </Palco>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={4}>
          <Variante rotulo="text">
            <Skeleton />
          </Variante>
          <Variante rotulo="text lines={3}">
            <Skeleton lines={3} />
          </Variante>
          <Variante rotulo="circle">
            <Skeleton variant="circle" width={48} />
          </Variante>
          <Variante rotulo="block">
            <Skeleton variant="block" height={72} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="O brilho passa em laço, em cinza. Com movimento reduzido o esqueleto fica parado, só com o tom de fundo.">
        <Variantes colunas={2}>
          <Variante rotulo="com brilho">
            <Skeleton lines={2} />
          </Variante>
          <Variante rotulo="movimento reduzido">
            <Skeleton lines={2} className="*:animate-none" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O esqueleto é decorativo e leva aria-hidden. Quem avisa o carregamento é o contêiner: marque a região com aria-busy="true" enquanto os dados
          não chegam e dê a ela um nome com aria-label, como no exemplo do topo.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'variant', tipo: "'text' | 'circle' | 'block'", padrao: "'text'", descricao: 'Linhas de texto, círculo ou bloco.' },
            { nome: 'lines', tipo: 'number', padrao: '1', descricao: 'Quantidade de linhas na variante text. A última fica mais curta.' },
            { nome: 'width', tipo: 'number | string', padrao: "'100%'", descricao: 'Largura. No círculo é o diâmetro (padrão 40).' },
            { nome: 'height', tipo: 'number | string', descricao: 'Altura. Padrão de 12 por linha de texto e 96 no bloco.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------------------------------------------------------------- Tooltip */

const LADOS: TooltipPlacement[] = ['top', 'bottom', 'left', 'right']

function PaginaTooltip() {
  const [lado, setLado] = useState<TooltipPlacement>('top')

  return (
    <>
      <Exemplo
        codigo={`
import { Tooltip } from '@/ds/components/Tooltip'

<Tooltip content="Copiar o currículo ajustado" placement="top">
  <Button iconOnly={Copy} variant="tertiary" aria-label="Copiar" />
</Tooltip>

<Tooltip content="Enviar" shortcut={['⌘', '↵']}>
  <Button rightIcon={Send2}>Enviar ajuste</Button>
</Tooltip>
`}
      >
        <Palco controles={<Opcoes rotulo="Posição" opcoes={LADOS} valor={lado} aoMudar={setLado} />}>
          <Tooltip content="Copiar o currículo ajustado" placement={lado}>
            <Button iconOnly={Copy} variant="tertiary" aria-label="Copiar" />
          </Tooltip>
          <Tooltip content="Editar por chat" placement={lado}>
            <Button iconOnly={Edit2} variant="tertiary" aria-label="Editar" />
          </Tooltip>
          <Tooltip placement={lado} content="Enviar" shortcut={['⌘', '↵']}>
            <Button rightIcon={Send2}>Enviar ajuste</Button>
          </Tooltip>
        </Palco>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Quatro posições. Se não houver espaço do lado pedido, a dica vira para o lado oposto e nunca passa da borda da janela.">
        <Variantes colunas={4}>
          {LADOS.map((posicao) => (
            <Variante key={posicao} rotulo={posicao} className="min-h-120">
              <Tooltip content="Aderência à vaga" placement={posicao} open>
                <Button size="sm" variant="tertiary" iconOnly={InfoCircle} aria-label="O que é aderência" />
              </Tooltip>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={4}>
          <Variante rotulo="fechada">
            <Tooltip content="Adicionar palavra-chave">
              <Button size="sm" variant="tertiary" iconOnly={Add} aria-label="Adicionar" />
            </Tooltip>
          </Variante>
          <Variante rotulo="aberta (hover ou foco)" className="min-h-104 items-end">
            <Tooltip content="Adicionar palavra-chave" open>
              <Button size="sm" variant="tertiary" iconOnly={Add} aria-label="Adicionar" />
            </Tooltip>
          </Variante>
          <Variante rotulo="texto longo" className="min-h-104 items-end">
            <Tooltip content="A aderência compara as palavras-chave da vaga com as do seu currículo." open>
              <Button size="sm" variant="tertiary" iconOnly={Verify} aria-label="Como medimos" />
            </Tooltip>
          </Variante>
          <Variante rotulo="com atalho" className="min-h-104 items-end">
            <Tooltip content="Abrir o chat de edição" shortcut={['⌘', 'K']} open>
              <Button size="sm" variant="tertiary" iconOnly={Edit2} aria-label="Editar por chat" />
            </Tooltip>
          </Variante>
          <Variante rotulo="disabled">
            <Tooltip content="Não aparece" disabled>
              <Button size="sm" variant="tertiary" iconOnly={Add} aria-label="Adicionar" />
            </Tooltip>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          A dica abre no foco do teclado e no hover (com atraso), fecha com Esc e continua aberta enquanto o ponteiro estiver sobre ela. O conteúdo é
          ligado ao controle por aria-describedby, então ele complementa o nome do controle e não o substitui: botões só de ícone continuam precisando de
          aria-label. Não coloque ações dentro da dica.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'content', tipo: 'ReactNode', obrigatoria: true, descricao: 'Texto da dica.' },
            { nome: 'shortcut', tipo: 'string[]', descricao: 'Atalho de teclado em mono depois do texto, uma tecla por item.' },
            { nome: 'children', tipo: 'ReactElement', obrigatoria: true, descricao: 'O controle que recebe a dica.' },
            { nome: 'placement', tipo: "'top' | 'bottom' | 'left' | 'right'", padrao: "'top'", descricao: 'Lado preferido. Vira para o oposto se faltar espaço.' },
            { nome: 'delay', tipo: 'number', padrao: '400', descricao: 'Espera em ms antes de abrir no hover. No foco abre na hora.' },
            { nome: 'open', tipo: 'boolean', descricao: 'Controla a abertura por fora.' },
            { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Começa aberta, no modo não controlado.' },
            { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Avisa quando a dica abre ou fecha.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Não abre a dica.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no balão.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  { slug: 'badge', titulo: 'Badge', grupo: 'Componentes', secao: 'Exibição', descricao: 'Selo pequeno para status, níveis e contagens.', Conteudo: PaginaBadge },
  { slug: 'pill', titulo: 'Pill', grupo: 'Componentes', secao: 'Exibição', descricao: 'Pílula de rótulo: eyebrow de seção, filtro clicável ou item removível.', Conteudo: PaginaPill },
  {
    slug: 'tag-etiqueta',
    titulo: 'Tag-etiqueta',
    grupo: 'Componentes',
    secao: 'Exibição',
    descricao: 'Tag técnica de palavra-chave com ponto de status: tem, parcial, falta ou sugerida pelo Fitcheck.',
    Conteudo: PaginaTagEtiqueta,
  },
  {
    slug: 'medidor-fita',
    titulo: 'Medidor de aderência',
    grupo: 'Componentes',
    secao: 'Exibição',
    descricao: 'Régua técnica de 0 a 100 com ponteiro e faixa em espectro para mostrar a aderência do currículo à vaga.',
    Conteudo: PaginaMedidorFita,
  },
  { slug: 'score-ring', titulo: 'Score ring', grupo: 'Componentes', secao: 'Exibição', descricao: 'Anel de nota de 0 a 100, com arco em espectro e número em mono animados.', Conteudo: PaginaScoreRing },
  { slug: 'progress', titulo: 'Progress', grupo: 'Componentes', secao: 'Exibição', descricao: 'Barra de progresso neutra, determinada, indeterminada ou em passos.', Conteudo: PaginaProgress },
  { slug: 'avatar', titulo: 'Avatar', grupo: 'Componentes', secao: 'Exibição', descricao: 'Foto de uma pessoa, com iniciais de reserva e status opcional.', Conteudo: PaginaAvatar },
  { slug: 'avatar-group', titulo: 'Avatar group', grupo: 'Componentes', secao: 'Exibição', descricao: 'Pilha de avatares sobrepostos, com contagem do que não coube.', Conteudo: PaginaAvatarGroup },
  { slug: 'kbd', titulo: 'Kbd', grupo: 'Componentes', secao: 'Exibição', descricao: 'Tecla de atalho em mono, sozinha ou em combinação.', Conteudo: PaginaKbd },
  { slug: 'divider', titulo: 'Divider', grupo: 'Componentes', secao: 'Exibição', descricao: 'Divisor de conteúdo em fio contínuo ou tracejado, com rótulo em mono.', Conteudo: PaginaDivider },
  { slug: 'skeleton', titulo: 'Skeleton', grupo: 'Componentes', secao: 'Exibição', descricao: 'Marcador de conteúdo que ainda está carregando.', Conteudo: PaginaSkeleton },
  { slug: 'tooltip', titulo: 'Tooltip', grupo: 'Componentes', secao: 'Exibição', descricao: 'Dica curta sobre um controle, no hover e no foco, com atalho opcional.', Conteudo: PaginaTooltip },
]
