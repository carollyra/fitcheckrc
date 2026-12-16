import { ArrowRight, Briefcase, MagicStar, Refresh2, TickCircle } from 'iconsax-react'
import { useEffect, useRef, useState } from 'react'
import { Accordion, AccordionItem, type AccordionSize } from '../../components/Accordion'
import { Button } from '../../components/Button'
import { Card, CardBody, CardFooter, CardHeader, type CardPadding } from '../../components/Card'
import { CartaoCurriculo3D, type CartaoFinish, type CartaoSize } from '../../components/CartaoCurriculo3D'
import { ChatBubble, ChatThread } from '../../components/ChatBubble'
import { DiffTexto, type DiffMode } from '../../components/DiffTexto'
import { Icon } from '../../components/Icon'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

/** Seletor simples usado nos previews interativos desta seção. */
function Seletor<T extends string>({ rotulo, opcoes, valor, aoMudar }: { rotulo: string; opcoes: readonly T[]; valor: T; aoMudar: (valor: T) => void }) {
  return (
    <div role="group" aria-label={rotulo} className="flex flex-wrap justify-center gap-6">
      {opcoes.map((opcao) => (
        <Button key={opcao} size="sm" variant={opcao === valor ? 'secondary' : 'tertiary'} aria-pressed={opcao === valor} onClick={() => aoMudar(opcao)}>
          {opcao}
        </Button>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ Card */

const VAGAS = [
  { id: 'produto', cargo: 'Designer de produto sênior', empresa: 'Nubank, remoto', aderencia: 92 },
  { id: 'ux', cargo: 'UX researcher pleno', empresa: 'iFood, São Paulo', aderencia: 78 },
]
const PREENCHIMENTOS: CardPadding[] = ['sm', 'md', 'lg']

function PaginaCard() {
  const [escolhida, setEscolhida] = useState('produto')

  return (
    <>
      <Exemplo
        codigo={`
import { Card, CardBody, CardFooter, CardHeader } from '@/ds/components/Card'

<Card variant="interativo" onClick={() => setEscolhida('produto')} aria-pressed={escolhida === 'produto'}>
  <CardHeader title="Designer de produto sênior" description="Nubank, remoto" />
  <CardBody>Aderência de 92% com o seu currículo.</CardBody>
</Card>
`}
      >
        <div className="grid w-full max-w-ds-prosa gap-16 sm:grid-cols-2">
          {VAGAS.map((vaga) => (
            <Card key={vaga.id} variant="interativo" onClick={() => setEscolhida(vaga.id)} aria-pressed={escolhida === vaga.id}>
              <CardHeader title={vaga.cargo} description={vaga.empresa}>
                {escolhida === vaga.id && <Icon icon={TickCircle} size={20} variant="Bold" className="text-ds-brand" />}
              </CardHeader>
              <CardBody>Aderência de {vaga.aderencia}% com o seu currículo.</CardBody>
            </Card>
          ))}
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O destaque fica reservado a um cartão por tela, como o plano recomendado ou a melhor vaga.">
        <Variantes colunas={3}>
          <Variante rotulo="simples">
            <Card className="w-full">
              <CardHeader title="Resumo profissional" description="3 ajustes sugeridos" />
              <CardBody>Faltam números que mostrem o resultado do seu trabalho.</CardBody>
            </Card>
          </Variante>
          <Variante rotulo="interativo">
            <Card variant="interativo" href="#variantes" className="w-full">
              <CardHeader title="Experiência" description="5 ajustes sugeridos" />
              <CardBody>Passe o mouse: o cartão sobe e um brilho acompanha o cursor.</CardBody>
            </Card>
          </Variante>
          <Variante rotulo="destaque">
            <Card variant="destaque" className="w-full">
              <CardHeader title="Melhor vaga para você" description="Aderência de 92%" />
              <CardBody>A borda em gradiente gira devagar, sem distrair.</CardBody>
            </Card>
          </Variante>
          <Variante rotulo="simples + costurado">
            <Card costurado className="w-full">
              <CardHeader title="Palavras-chave" description="8 de 12 encontradas" />
              <CardBody>O pesponto por dentro marca peças feitas sob medida.</CardBody>
            </Card>
          </Variante>
          <Variante rotulo="interativo + costurado">
            <Card variant="interativo" costurado onClick={() => {}} className="w-full">
              <CardHeader title="Formação" description="Tudo certo" />
              <CardBody>Clicável por inteiro, com o mesmo pesponto.</CardBody>
            </Card>
          </Variante>
          <Variante rotulo="destaque + costurado">
            <Card variant="destaque" costurado className="w-full">
              <CardHeader title="Plano sob medida" description="R$ 29 por mês" />
              <CardBody>Análises ilimitadas e edição por chat.</CardBody>
            </Card>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos" descricao="O preenchimento acompanha a densidade da tela: 16, 24 ou 32px.">
        <Variantes colunas={3}>
          {PREENCHIMENTOS.map((preenchimento) => (
            <Variante key={preenchimento} rotulo={`padding="${preenchimento}"`}>
              <Card padding={preenchimento} className="w-full">
                <CardHeader title="Aderência" description="Vaga de designer" />
                <CardBody>92% de aderência.</CardBody>
              </Card>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Cabeçalho, corpo e rodapé" descricao="As três partes são opcionais. O rodapé pode ser separado por uma linha de costura.">
        <Exemplo
          codigo={`
<Card variant="destaque" padding="lg">
  <CardHeader title="Designer de produto sênior" description="Nubank, remoto">
    <Icon icon={Briefcase} size={20} />
  </CardHeader>
  <CardBody>Seu currículo cobre 11 das 12 palavras-chave da vaga.</CardBody>
  <CardFooter costura>
    <Button size="sm" rightIcon={ArrowRight}>Ver análise</Button>
    <Button size="sm" variant="ghost">Depois</Button>
  </CardFooter>
</Card>
`}
        >
          <Card variant="destaque" padding="lg" className="w-full max-w-ds-prosa sm:w-3/5">
            <CardHeader title="Designer de produto sênior" description="Nubank, remoto">
              <span className="text-ds-fg-muted">
                <Icon icon={Briefcase} size={20} />
              </span>
            </CardHeader>
            <CardBody>Seu currículo cobre 11 das 12 palavras-chave da vaga.</CardBody>
            <CardFooter costura>
              <Button size="sm" rightIcon={ArrowRight}>
                Ver análise
              </Button>
              <Button size="sm" variant="ghost">
                Depois
              </Button>
            </CardFooter>
          </Card>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="Estados do cartão interativo. No hover ele sobe com mola, ao pressionar afunda um pouco.">
        <Variantes colunas={3}>
          <Variante rotulo="default">
            <Card variant="interativo" onClick={() => {}} className="w-full">
              <CardHeader title="Experiência" description="5 ajustes sugeridos" />
            </Card>
          </Variante>
          <Variante rotulo="hover">
            <Card variant="interativo" onClick={() => {}} className="w-full -translate-y-4 border-ds-border-strong shadow-ds-3">
              <CardHeader title="Experiência" description="5 ajustes sugeridos" />
            </Card>
          </Variante>
          <Variante rotulo="pressed">
            <Card variant="interativo" onClick={() => {}} className="w-full scale-98 border-ds-border-strong bg-ds-bg-subtle">
              <CardHeader title="Experiência" description="5 ajustes sugeridos" />
            </Card>
          </Variante>
          <Variante rotulo="focus-visible">
            <Card variant="interativo" onClick={() => {}} className="w-full outline-2 outline-offset-2 outline-ds-focus">
              <CardHeader title="Experiência" description="5 ajustes sugeridos" />
            </Card>
          </Variante>
          <Variante rotulo="disabled">
            <Card variant="interativo" disabled onClick={() => {}} className="w-full">
              <CardHeader title="Experiência" description="5 ajustes sugeridos" />
            </Card>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          Com href, o cartão interativo é um link de verdade. Sem href, recebe role="button", entra na ordem do Tab e responde a Enter e Espaço. Desabilitado, continua
          alcançável pelo teclado e é anunciado como indisponível. Evite colocar outros controles dentro de um cartão interativo.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="Card"
          linhas={[
            { nome: 'variant', tipo: "'simples' | 'interativo' | 'destaque'", padrao: "'simples'", descricao: 'Superfície com borda, cartão clicável por inteiro ou borda em gradiente que gira.' },
            { nome: 'padding', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Preenchimento de 16, 24 ou 32px.' },
            { nome: 'costurado', tipo: 'boolean', padrao: 'false', descricao: 'Pesponto tracejado por dentro da borda.' },
            { nome: 'href', tipo: 'string', descricao: 'Só no interativo: transforma o cartão em link.' },
            { nome: 'target', tipo: 'string', descricao: 'Só no interativo com href.' },
            { nome: 'rel', tipo: 'string', descricao: 'Só no interativo com href.' },
            { nome: 'onClick', tipo: '() => void', descricao: 'Só no interativo: ação do cartão quando não há href.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Só no interativo: bloqueia o clique e marca aria-disabled.' },
            { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível, quando o conteúdo não basta.' },
            { nome: 'aria-pressed', tipo: 'boolean', descricao: 'Só no interativo sem href: marca o cartão como escolhido.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras, como largura.' },
          ]}
        />
        <Props
          titulo="CardHeader"
          linhas={[
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título do cartão.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Linha de apoio abaixo do título.' },
            { nome: 'headingLevel', tipo: '2 | 3 | 4 | 5 | 6', padrao: '3', descricao: 'Nível do título na hierarquia da página.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Conteúdo à direita do título, como um selo ou ícone.' },
          ]}
        />
        <Props
          titulo="CardBody e CardFooter"
          linhas={[
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Conteúdo da parte.' },
            { nome: 'costura', tipo: 'boolean', padrao: 'false', descricao: 'Só no CardFooter: linha de costura acima do rodapé.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ------------------------------------------------------------- Accordion */

const DUVIDAS = [
  { valor: 'aderencia', titulo: 'Como a aderência é calculada?', texto: 'Comparamos as palavras-chave, a senioridade e os requisitos da vaga com o que está escrito no seu currículo.' },
  { valor: 'ats', titulo: 'Meu currículo passa em sistemas de triagem?', texto: 'Mostramos o que um sistema de triagem consegue ler e o que ele perde, como colunas e tabelas.' },
  { valor: 'edicao', titulo: 'Posso editar pelo chat?', texto: 'Sim. Peça um ajuste em português e aprove cada mudança antes de ela entrar no currículo.' },
]
const TAMANHOS_ACCORDION: AccordionSize[] = ['sm', 'md', 'lg']

function PaginaAccordion() {
  const [tipo, setTipo] = useState<'single' | 'multiple'>('single')
  const [abertos, setAbertos] = useState<string[]>(['aderencia'])

  const itens = DUVIDAS.map((duvida) => (
    <AccordionItem key={duvida.valor} value={duvida.valor} title={duvida.titulo}>
      {duvida.texto}
    </AccordionItem>
  ))

  return (
    <>
      <Exemplo
        codigo={`
import { Accordion, AccordionItem } from '@/ds/components/Accordion'

const [aberto, setAberto] = useState<string | null>('aderencia')

<Accordion type="single" value={aberto} onValueChange={setAberto}>
  <AccordionItem value="aderencia" title="Como a aderência é calculada?">
    Comparamos as palavras-chave, a senioridade e os requisitos da vaga com o seu currículo.
  </AccordionItem>
  <AccordionItem value="ats" title="Meu currículo passa em sistemas de triagem?">
    Mostramos o que um sistema de triagem consegue ler e o que ele perde.
  </AccordionItem>
</Accordion>
`}
      >
        <div className="flex w-full max-w-ds-prosa flex-col gap-20">
          <Seletor
            rotulo="Tipo"
            opcoes={['single', 'multiple'] as const}
            valor={tipo}
            aoMudar={(novo) => {
              setTipo(novo)
              setAbertos((atuais) => atuais.slice(0, 1))
            }}
          />
          {tipo === 'single' ? (
            <Accordion type="single" value={abertos[0] ?? null} onValueChange={(valor) => setAbertos(valor ? [valor] : [])}>
              {itens}
            </Accordion>
          ) : (
            <Accordion type="multiple" value={abertos} onValueChange={setAbertos}>
              {itens}
            </Accordion>
          )}
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Em linha para listas longas de dúvidas. Em card quando cada item é um assunto independente.">
        <Variantes colunas={3}>
          <Variante rotulo='variant="linha"' className="items-start">
            <Accordion defaultValue="aderencia">{itens.slice(0, 2)}</Accordion>
          </Variante>
          <Variante rotulo='variant="linha" divider="costura"' className="items-start">
            <Accordion divider="costura" defaultValue="aderencia">
              {itens.slice(0, 2)}
            </Accordion>
          </Variante>
          <Variante rotulo='variant="card"' className="items-start">
            <Accordion variant="card" defaultValue="aderencia">
              {itens.slice(0, 2)}
            </Accordion>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Variantes colunas={3}>
          {TAMANHOS_ACCORDION.map((tamanho) => (
            <Variante key={tamanho} rotulo={`size="${tamanho}"`} className="items-start">
              <Accordion size={tamanho} variant="card" defaultValue="edicao">
                <AccordionItem value="edicao" title="Posso editar pelo chat?">
                  Sim, e você aprova cada mudança.
                </AccordionItem>
                <AccordionItem value="ats" title="Passa na triagem?">
                  Mostramos o que a triagem consegue ler.
                </AccordionItem>
              </Accordion>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante rotulo="default (fechado)" className="items-start">
            <Accordion variant="card">
              <AccordionItem value="a" title="Resumo profissional">
                Conteúdo
              </AccordionItem>
            </Accordion>
          </Variante>
          <Variante rotulo="aberto" className="items-start">
            <Accordion variant="card" defaultValue="a">
              <AccordionItem value="a" title="Resumo profissional">
                Faltam números que mostrem resultado.
              </AccordionItem>
            </Accordion>
          </Variante>
          <Variante rotulo="hover" className="items-start">
            <Accordion variant="card">
              <AccordionItem value="a" title="Resumo profissional" className="[&_button]:text-ds-brand-fg">
                Conteúdo
              </AccordionItem>
            </Accordion>
          </Variante>
          <Variante rotulo="focus-visible" className="items-start">
            <Accordion variant="card">
              <AccordionItem value="a" title="Resumo profissional" className="[&_button]:outline-2 [&_button]:outline-offset-2 [&_button]:outline-ds-focus">
                Conteúdo
              </AccordionItem>
            </Accordion>
          </Variante>
          <Variante rotulo="disabled" className="items-start">
            <Accordion variant="card">
              <AccordionItem value="a" title="Resumo profissional" disabled>
                Conteúdo
              </AccordionItem>
            </Accordion>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          Cada título é um botão dentro de um heading, com aria-expanded e aria-controls apontando para a região do conteúdo. Setas para cima e para baixo, Home e End
          movem o foco entre os títulos. Com movimento reduzido, o painel abre sem animação.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="Accordion"
          linhas={[
            { nome: 'type', tipo: "'single' | 'multiple'", padrao: "'single'", descricao: 'Um item aberto por vez ou vários.' },
            { nome: 'value', tipo: 'string | null | string[]', descricao: 'Item aberto (single) ou lista de itens abertos (multiple), no modo controlado.' },
            { nome: 'defaultValue', tipo: 'string | null | string[]', descricao: 'Itens abertos ao montar, no modo não controlado.' },
            { nome: 'onValueChange', tipo: '(valor) => void', descricao: 'Recebe string ou null em single e string[] em multiple.' },
            { nome: 'variant', tipo: "'linha' | 'card'", padrao: "'linha'", descricao: 'Itens divididos por linha ou cada item em um cartão.' },
            { nome: 'divider', tipo: "'linha' | 'costura'", padrao: "'linha'", descricao: 'Só na variante linha: divisor contínuo ou em costura tracejada.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura mínima do título de 40, 48 ou 56px.' },
            { nome: 'headingLevel', tipo: '2 | 3 | 4 | 5 | 6', padrao: '3', descricao: 'Nível do heading de cada título.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
        <Props
          titulo="AccordionItem"
          linhas={[
            { nome: 'value', tipo: 'string', obrigatoria: true, descricao: 'Identificador do item.' },
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Texto do botão que abre e fecha.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Impede abrir ou fechar e marca aria-disabled.' },
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Conteúdo da região.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------------------------------- Chat bubble */

const ETAPAS = ['inicio', 'pedido', 'digitando', 'resposta', 'aplicado'] as const
type Etapa = (typeof ETAPAS)[number]

function PaginaChatBubble() {
  const [etapa, setEtapa] = useState<Etapa>('inicio')
  const espera = useRef<number[]>([])

  useEffect(() => () => espera.current.forEach((id) => window.clearTimeout(id)), [])

  const pedir = () => {
    setEtapa('pedido')
    espera.current.push(window.setTimeout(() => setEtapa('digitando'), 500))
    espera.current.push(window.setTimeout(() => setEtapa('resposta'), 2200))
  }
  const depoisDe = (minima: Etapa) => ETAPAS.indexOf(etapa) >= ETAPAS.indexOf(minima)

  return (
    <>
      <Exemplo
        codigo={`
import { ChatBubble, ChatThread } from '@/ds/components/ChatBubble'

<ChatThread aria-label="Edição do currículo">
  <ChatBubble author="assistant" name="Assistente" time="14:31">
    Seu resumo está longo para esta vaga. Quer que eu encurte?
  </ChatBubble>
  <ChatBubble author="user" avatar="/avatares/julia.webp" name="Júlia" time="14:32">
    Quero. Deixa em duas linhas.
  </ChatBubble>
  <ChatBubble author="assistant" typing />
  <ChatBubble author="assistant" actions={<Button size="sm">Aplicar</Button>}>
    Pronto, cortei para duas linhas e mantive as palavras-chave.
  </ChatBubble>
</ChatThread>
`}
      >
        <div className="flex w-full max-w-ds-prosa flex-col gap-20">
          <ChatThread aria-label="Edição do currículo" className="min-h-240">
            <ChatBubble author="assistant" name="Assistente" time="14:31" animated={false}>
              Seu resumo está longo para esta vaga. Quer que eu encurte?
            </ChatBubble>
            {depoisDe('pedido') && (
              <ChatBubble author="user" avatar="/avatares/julia.webp" name="Júlia" time="14:32">
                Quero. Deixa em duas linhas.
              </ChatBubble>
            )}
            {etapa === 'digitando' && <ChatBubble author="assistant" name="Assistente" typing />}
            {depoisDe('resposta') && (
              <ChatBubble
                author="assistant"
                name="Assistente"
                time="14:32"
                actions={
                  <Button size="sm" variant={etapa === 'aplicado' ? 'tertiary' : 'primary'} leftIcon={etapa === 'aplicado' ? TickCircle : MagicStar} disabled={etapa === 'aplicado'} onClick={() => setEtapa('aplicado')}>
                    {etapa === 'aplicado' ? 'Aplicado' : 'Aplicar'}
                  </Button>
                }
              >
                Pronto, cortei para duas linhas e mantive as palavras-chave da vaga.
              </ChatBubble>
            )}
          </ChatThread>
          <div className="flex justify-center">
            {etapa === 'inicio' ? (
              <Button variant="secondary" rightIcon={ArrowRight} onClick={pedir}>
                Enviar pedido
              </Button>
            ) : (
              <Button variant="tertiary" leftIcon={Refresh2} disabled={etapa === 'pedido' || etapa === 'digitando'} onClick={() => setEtapa('inicio')}>
                Recomeçar
              </Button>
            )}
          </div>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O balão do usuário usa a cor da marca e fica à direita. O do assistente é neutro e fica à esquerda.">
        <Variantes colunas={2}>
          <Variante rotulo='author="user"'>
            <ChatBubble author="user" animated={false}>
              Troca "responsável por" por um verbo mais forte.
            </ChatBubble>
          </Variante>
          <Variante rotulo='author="assistant"'>
            <ChatBubble author="assistant" animated={false}>
              Sugiro "liderei". Posso aplicar nas três ocorrências?
            </ChatBubble>
          </Variante>
          <Variante rotulo="user com avatar, nome e hora">
            <ChatBubble author="user" avatar="/avatares/rafael.webp" name="Rafael" time="09:12" animated={false}>
              Adiciona minha certificação em Scrum.
            </ChatBubble>
          </Variante>
          <Variante rotulo="assistant com nome e hora (inicial no lugar da foto)">
            <ChatBubble author="assistant" name="Assistente" time="09:12" animated={false}>
              Adicionei na seção de formação.
            </ChatBubble>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={2}>
          <Variante rotulo="default">
            <ChatBubble author="assistant" animated={false}>
              Encontrei 8 das 12 palavras-chave da vaga.
            </ChatBubble>
          </Variante>
          <Variante rotulo="typing">
            <ChatBubble author="assistant" typing animated={false} />
          </Variante>
          <Variante rotulo="typing (user)">
            <ChatBubble author="user" typing animated={false} />
          </Variante>
          <Variante rotulo="com anexo">
            <ChatBubble author="user" attachments={[{ name: 'curriculo-julia.pdf', meta: 'PDF, 184 KB' }]} animated={false}>
              Aqui está a versão mais recente.
            </ChatBubble>
          </Variante>
          <Variante rotulo="com ações">
            <ChatBubble
              author="assistant"
              animated={false}
              actions={
                <>
                  <Button size="sm" leftIcon={MagicStar}>
                    Aplicar
                  </Button>
                  <Button size="sm" variant="ghost">
                    Ver diferença
                  </Button>
                </>
              }
            >
              Reescrevi a primeira linha da experiência com um resultado em número.
            </ChatBubble>
          </Variante>
          <Variante rotulo="texto longo">
            <ChatBubble author="assistant" animated={false}>
              A vaga pede experiência com pesquisa quantitativa. No seu currículo isso aparece só de passagem, dentro do projeto de onboarding. Vale abrir uma linha própria.
            </ChatBubble>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O ChatThread tem role="log" e aria-live educado: cada mensagem nova é lida sem interromper quem está digitando. Sem nome visível, o balão anuncia "Você" ou
          "Assistente" antes do texto. O estado typing é lido como "está digitando" e os pontos ficam parados com movimento reduzido.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="ChatBubble"
          linhas={[
            { nome: 'author', tipo: "'user' | 'assistant'", obrigatoria: true, descricao: 'Define o lado, a cor e a direção da entrada.' },
            { nome: 'typing', tipo: 'boolean', padrao: 'false', descricao: 'Mostra três pontos em onda no lugar do texto.' },
            { nome: 'avatar', tipo: 'string', descricao: 'Endereço da foto. Sem foto e com name, mostra a inicial.' },
            { nome: 'name', tipo: 'string', descricao: 'Nome mostrado acima do balão.' },
            { nome: 'time', tipo: 'string', descricao: 'Hora já formatada, como "14:32".' },
            { nome: 'attachments', tipo: '{ name: string; meta?: string }[]', descricao: 'Arquivos anexados, mostrados como chips abaixo do balão.' },
            { nome: 'actions', tipo: 'ReactNode', descricao: 'Ações ligadas à mensagem, como um botão "Aplicar".' },
            { nome: 'animated', tipo: 'boolean', padrao: 'true', descricao: 'Entrada com mola ao montar.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Texto da mensagem.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
        <Props
          titulo="ChatThread"
          linhas={[
            { nome: 'aria-label', tipo: 'string', padrao: "'Conversa'", descricao: 'Nome da conversa para leitores de tela.' },
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Os balões, em ordem.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* --------------------------------------------------------- Diff de texto */

const ANTES = 'Responsável por projetos de design para o aplicativo da empresa.'
const DEPOIS = 'Liderei 4 projetos de design para o aplicativo, com aumento de 18% na conversão.'
const MODOS: DiffMode[] = ['lado-a-lado', 'empilhado', 'inline']

function PaginaDiffTexto() {
  const [modo, setModo] = useState<DiffMode>('lado-a-lado')
  const [rodada, setRodada] = useState(0)
  const [decisao, setDecisao] = useState<'aceita' | 'recusada' | null>(null)

  return (
    <>
      <Exemplo
        codigo={`
import { DiffTexto } from '@/ds/components/DiffTexto'

<DiffTexto
  mode="lado-a-lado"
  animated
  before="Responsável por projetos de design para o aplicativo da empresa."
  after="Liderei 4 projetos de design para o aplicativo, com aumento de 18% na conversão."
  onAccept={() => setDecisao('aceita')}
  onReject={() => setDecisao('recusada')}
/>
`}
      >
        <div className="flex w-full max-w-ds-prosa flex-col gap-20">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Seletor rotulo="Modo" opcoes={MODOS} valor={modo} aoMudar={setModo} />
            <Button size="sm" variant="ghost" leftIcon={Refresh2} onClick={() => setRodada((atual) => atual + 1)}>
              Repetir
            </Button>
          </div>
          <DiffTexto
            key={`${modo}-${rodada}`}
            mode={modo}
            animated
            before={ANTES}
            after={DEPOIS}
            onAccept={() => setDecisao('aceita')}
            onReject={() => setDecisao('recusada')}
          />
          <p aria-live="polite" className="min-h-20 text-center text-ds-footnote text-ds-fg-muted">
            {decisao === 'aceita' && 'Sugestão aceita. A linha nova entra no currículo.'}
            {decisao === 'recusada' && 'Sugestão recusada. A linha original foi mantida.'}
          </p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Lado a lado em telas largas, empilhado em colunas estreitas e inline dentro do próprio texto do currículo.">
        <Variantes colunas={3}>
          {MODOS.map((item) => (
            <Variante key={item} rotulo={`mode="${item}"`} className="items-start">
              <DiffTexto mode={item} before="Trabalhei com pesquisa de usuários." after="Conduzi 12 pesquisas com usuários." />
            </Variante>
          ))}
          <Variante rotulo='tone="success"' className="items-start">
            <DiffTexto mode="inline" before="Bom conhecimento de Figma." after="Domínio avançado de Figma e design system." />
          </Variante>
          <Variante rotulo='tone="brand"' className="items-start">
            <DiffTexto mode="inline" tone="brand" before="Bom conhecimento de Figma." after="Domínio avançado de Figma e design system." />
          </Variante>
          <Variante rotulo="labels personalizados" className="items-start">
            <DiffTexto mode="empilhado" labels={{ before: 'Seu texto', after: 'Sugestão' }} before="Ajudei o time de vendas." after="Apoiei o time de vendas com 3 painéis." />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante rotulo="default" className="items-start">
            <DiffTexto mode="empilhado" before="Fiz o redesign do site." after="Redesenhei o site e reduzi a rejeição em 22%." />
          </Variante>
          <Variante rotulo="animated (ao montar)" className="items-start">
            <DiffTexto key={rodada} mode="empilhado" animated before="Fiz o redesign do site." after="Redesenhei o site e reduzi a rejeição em 22%." />
          </Variante>
          <Variante rotulo="com ações" className="items-start">
            <DiffTexto mode="empilhado" before="Fiz o redesign do site." after="Redesenhei o site e reduzi a rejeição em 22%." onAccept={() => {}} onReject={() => {}} />
          </Variante>
          <Variante rotulo="só aceitar" className="items-start">
            <DiffTexto mode="inline" before="Inglês bom." after="Inglês avançado." onAccept={() => {}} acceptLabel="Aplicar" />
          </Variante>
          <Variante rotulo="sem mudanças" className="items-start">
            <DiffTexto mode="inline" before="Inglês avançado." after="Inglês avançado." />
          </Variante>
          <Variante rotulo="só adições" className="items-start">
            <DiffTexto mode="inline" before="Gestão de projetos." after="Gestão de projetos ágeis com Scrum." />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O que sai usa o elemento del e o que entra usa ins, cada trecho precedido de um texto só para leitores de tela ("Removido", "Adicionado"). A diferença nunca
          depende só da cor: o que sai tem risco e o que entra tem fundo e peso maior. Com movimento reduzido, o resultado aparece pronto.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'before', tipo: 'string', obrigatoria: true, descricao: 'Linha original do currículo.' },
            { nome: 'after', tipo: 'string', obrigatoria: true, descricao: 'Linha sugerida.' },
            { nome: 'mode', tipo: "'lado-a-lado' | 'empilhado' | 'inline'", padrao: "'lado-a-lado'", descricao: 'Dois painéis em colunas, dois painéis em pilha ou um texto só.' },
            { nome: 'tone', tipo: "'success' | 'brand'", padrao: "'success'", descricao: 'Cor das palavras adicionadas.' },
            { nome: 'animated', tipo: 'boolean', padrao: 'false', descricao: 'Ao montar, o risco se desenha e as palavras novas entram em sequência.' },
            { nome: 'labels', tipo: '{ before: string; after: string }', padrao: "{ before: 'Antes', after: 'Depois' }", descricao: 'Rótulos dos painéis.' },
            { nome: 'onAccept', tipo: '() => void', descricao: 'Mostra o botão de aceitar no rodapé.' },
            { nome: 'onReject', tipo: '() => void', descricao: 'Mostra o botão de recusar no rodapé.' },
            { nome: 'acceptLabel', tipo: 'string', padrao: "'Aceitar'", descricao: 'Texto do botão de aceitar.' },
            { nome: 'rejectLabel', tipo: 'string', padrao: "'Recusar'", descricao: 'Texto do botão de recusar.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* -------------------------------------------------- Cartão-currículo 3D */

const ACABAMENTOS: CartaoFinish[] = ['papel', 'linho', 'indigo', 'holografico', 'costurado']
const TAMANHOS_CARTAO: CartaoSize[] = ['sm', 'md', 'lg']

function PaginaCartao3D() {
  const [acabamento, setAcabamento] = useState<CartaoFinish>('holografico')

  return (
    <>
      <Exemplo
        fundo="suave"
        codigo={`
import { CartaoCurriculo3D } from '@/ds/components/CartaoCurriculo3D'

<CartaoCurriculo3D
  finish="holografico"
  size="lg"
  name="Júlia Andrade"
  role="Designer de produto sênior"
  score={92}
  tags={['Figma', 'Pesquisa', 'Design system']}
/>
`}
      >
        <div className="flex w-full flex-col items-center gap-32 py-24">
          <CartaoCurriculo3D finish={acabamento} size="lg" />
          <Seletor rotulo="Acabamento" opcoes={ACABAMENTOS} valor={acabamento} aoMudar={setAcabamento} />
          <p className="text-center text-ds-footnote text-ds-fg-muted">Passe o mouse sobre o cartão. No celular, role a página.</p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Cinco acabamentos. O material é o mesmo nos dois temas: papel continua papel no escuro.">
        <Variantes colunas={3}>
          {ACABAMENTOS.map((item) => (
            <Variante key={item} rotulo={`finish="${item}"`} className="py-20">
              <CartaoCurriculo3D finish={item} size="sm" />
            </Variante>
          ))}
          <Variante rotulo="children" className="py-20">
            <CartaoCurriculo3D finish="indigo" size="sm">
              <div className="flex h-full flex-col justify-between p-24">
                <span className="text-ds-caption2 tracking-rotulo uppercase opacity-70">Fitcheck</span>
                <p className="text-ds-title1">
                  Seu currículo, <span className="ds-destaque">sob medida</span>.
                </p>
              </div>
            </CartaoCurriculo3D>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos" descricao="Larguras máximas de 200, 280 e 360px. O desenho escala inteiro e encolhe se faltar espaço.">
        <Exemplo
          fundo="suave"
          className="items-end gap-24 md:flex-nowrap"
          codigo={`
<CartaoCurriculo3D size="sm" />
<CartaoCurriculo3D size="md" />
<CartaoCurriculo3D size="lg" />
`}
        >
          {TAMANHOS_CARTAO.map((tamanho) => (
            <CartaoCurriculo3D key={tamanho} size={tamanho} finish="linho" />
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="A inclinação fixa (tilt) mostra aqui o que o mouse e a rolagem fazem ao vivo: a luz, a película e a sombra andam juntas.">
        <Variantes colunas={4}>
          <Variante rotulo="repouso" className="py-20">
            <CartaoCurriculo3D finish="indigo" size="sm" tilt={{ x: 0, y: 0 }} />
          </Variante>
          <Variante rotulo="mouse no canto superior esquerdo" className="py-20">
            <CartaoCurriculo3D finish="indigo" size="sm" tilt={{ x: -0.9, y: -0.8 }} />
          </Variante>
          <Variante rotulo="mouse no canto inferior direito" className="py-20">
            <CartaoCurriculo3D finish="indigo" size="sm" tilt={{ x: 0.9, y: 0.8 }} />
          </Variante>
          <Variante rotulo="rolagem (toque)" className="py-20">
            <CartaoCurriculo3D finish="indigo" size="sm" tilt={{ x: -0.2, y: 0.7 }} />
          </Variante>
          <Variante rotulo="holografico em repouso" className="py-20">
            <CartaoCurriculo3D finish="holografico" size="sm" tilt={{ x: 0, y: 0 }} />
          </Variante>
          <Variante rotulo="holografico inclinado" className="py-20">
            <CartaoCurriculo3D finish="holografico" size="sm" tilt={{ x: 0.8, y: -0.6 }} />
          </Variante>
          <Variante rotulo="holografico inclinado ao contrário" className="py-20">
            <CartaoCurriculo3D finish="holografico" size="sm" tilt={{ x: -0.8, y: 0.6 }} />
          </Variante>
          <Variante rotulo="movimento reduzido (parado)" className="py-20">
            <CartaoCurriculo3D finish="papel" size="sm" tilt={{ x: 0, y: 0 }} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Comportamento">
        <ul role="list" className="flex max-w-ds-prosa list-disc flex-col gap-6 pl-20 text-ds-subheadline text-ds-fg-secondary">
          <li>Com mouse, o cartão inclina até 16 graus na direção do cursor e volta ao repouso com mola quando o cursor sai.</li>
          <li>Em telas de toque, sem hover, a inclinação vem da posição do cartão na janela enquanto a página rola.</li>
          <li>Com movimento reduzido, o cartão fica parado, com a luz fixa e uma sombra leve.</li>
          <li>Só transform e opacity são animados. O conteúdo é anunciado como uma imagem com nome, cargo e aderência.</li>
        </ul>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'finish', tipo: "'papel' | 'linho' | 'indigo' | 'holografico' | 'costurado'", padrao: "'papel'", descricao: 'Acabamento do material.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Largura máxima de 200, 280 ou 360px, na proporção 5:7.' },
            { nome: 'name', tipo: 'string', padrao: "'Júlia Andrade'", descricao: 'Nome no topo do mini currículo.' },
            { nome: 'role', tipo: 'string', padrao: "'Designer de produto sênior'", descricao: 'Cargo abaixo do nome.' },
            { nome: 'score', tipo: 'number', padrao: '92', descricao: 'Nota de aderência, de 0 a 100.' },
            { nome: 'tags', tipo: 'string[]', padrao: "['Figma', 'Pesquisa', 'Design system']", descricao: 'Etiquetas de palavras-chave no rodapé.' },
            { nome: 'tilt', tipo: '{ x: number; y: number }', descricao: 'Inclinação fixa, de -1 a 1 em cada eixo. Desliga o mouse e a rolagem.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Substitui o mini currículo. Fica numa camada à frente da folha, na medida base de 280 por 392px.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no contêiner.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'card',
    titulo: 'Card',
    grupo: 'Componentes',
    secao: 'Conteúdo',
    descricao: 'Superfície que agrupa um assunto, com versões clicável, em destaque e costurada.',
    Conteudo: PaginaCard,
  },
  {
    slug: 'accordion',
    titulo: 'Accordion',
    grupo: 'Componentes',
    secao: 'Conteúdo',
    descricao: 'Seções que abrem e fecham com mola suave, uma por vez ou várias.',
    Conteudo: PaginaAccordion,
  },
  {
    slug: 'chat-bubble',
    titulo: 'Chat bubble',
    grupo: 'Componentes',
    secao: 'Conteúdo',
    descricao: 'Balão da edição por chat, com estado de digitação, anexos e ações.',
    Conteudo: PaginaChatBubble,
  },
  {
    slug: 'diff-texto',
    titulo: 'Diff de texto',
    grupo: 'Componentes',
    secao: 'Conteúdo',
    descricao: 'Antes e depois de uma linha do currículo, palavra por palavra.',
    Conteudo: PaginaDiffTexto,
  },
  {
    slug: 'cartao-curriculo-3d',
    titulo: 'Cartão-currículo 3D',
    grupo: 'Componentes',
    secao: 'Conteúdo',
    descricao: 'Cartão com um mini currículo que inclina em perspectiva e reflete a luz conforme o ângulo.',
    Conteudo: PaginaCartao3D,
  },
]
