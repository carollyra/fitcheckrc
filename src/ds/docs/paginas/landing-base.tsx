import { useState, type ReactNode } from 'react'
import { Button } from '../../components/Button'
import { CartaoCurriculo3D } from '../../components/CartaoCurriculo3D'
import { Marca, type MarcaSize } from '../../components/Marca'
import { SegmentedControl } from '../../components/SegmentedControl'
import { CtaGigante, type CtaGiganteTitleSize, type CtaGiganteTone } from '../../patterns/CtaGigante'
import { SecaoPagina, type SecaoPaginaProps } from '../../patterns/SecaoPagina'
import { Exemplo, Props, Regras, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

const anular = (evento: { preventDefault: () => void }) => evento.preventDefault()

/* ---------------------------------- Seção de página ---------------------------------- */

type Alinhamento = NonNullable<SecaoPaginaProps['align']>
type Largura = NonNullable<SecaoPaginaProps['width']>
type Respiro = NonNullable<SecaoPaginaProps['spacing']>

/** Conteúdo de mentira, só para a seção ter o que medir. */
function Blocos({ quantos = 3 }: { quantos?: number }) {
  return (
    <div className="grid gap-12 sm:grid-cols-3">
      {Array.from({ length: quantos }, (_, indice) => (
        <div key={indice} className="flex h-96 items-center justify-center rounded-ds-md border border-dashed border-ds-border-strong bg-ds-surface">
          <span className="ds-rotulo">Conteúdo {String(indice + 1).padStart(2, '0')}</span>
        </div>
      ))}
    </div>
  )
}

/** Moldura que mostra onde a seção começa e termina, para o respiro ficar visível. */
function Moldura({ children }: { children: ReactNode }) {
  return <div className="bg-ds-bg-muted p-8 *:bg-ds-bg">{children}</div>
}

function Controle<T extends string>({ rotulo, valor, opcoes, aoMudar }: { rotulo: string; valor: T; opcoes: T[]; aoMudar: (valor: T) => void }) {
  return (
    <div className="flex flex-col gap-6">
      <span className="ds-rotulo">{rotulo}</span>
      <SegmentedControl
        aria-label={rotulo}
        size="sm"
        value={valor}
        onValueChange={(novo) => aoMudar(novo as T)}
        options={opcoes.map((opcao) => ({ value: opcao, label: opcao }))}
      />
    </div>
  )
}

function PaginaSecaoPagina() {
  const [align, setAlign] = useState<Alinhamento>('center')
  const [width, setWidth] = useState<Largura>('conteudo')
  const [spacing, setSpacing] = useState<Respiro>('padrao')

  return (
    <>
      <Exemplo
        disposicao="livre"
        className="p-0!"
        codigo={`
import { SecaoPagina } from '@/ds/patterns/SecaoPagina'

<SecaoPagina
  id="recursos"
  eyebrow="Recursos"
  title={<>Tudo o que a vaga pede, <span className="ds-destaque">medido</span></>}
  description="Nota de aderência, palavras que faltam e ajustes sugeridos, no mesmo lugar."
  align="${align}"
  width="${width}"
  spacing="${spacing}"
>
  {conteudo}
</SecaoPagina>
`}
      >
        <div className="flex flex-wrap gap-x-24 gap-y-12 border-b border-ds-border p-16">
          <Controle rotulo="align" valor={align} opcoes={['center', 'left']} aoMudar={setAlign} />
          <Controle rotulo="width" valor={width} opcoes={['conteudo', 'cheia']} aoMudar={setWidth} />
          <Controle rotulo="spacing" valor={spacing} opcoes={['padrao', 'compacto', 'nenhum']} aoMudar={setSpacing} />
        </div>
        <Moldura>
          <SecaoPagina
            eyebrow="Recursos"
            title={
              <>
                Tudo o que a vaga pede, <span className="ds-destaque">medido</span>
              </>
            }
            description="Nota de aderência, palavras que faltam e ajustes sugeridos, no mesmo lugar."
            align={align}
            width={width}
            spacing={spacing}
            headingLevel={3}
            aside={
              <Button variant="tertiary" size="sm">
                Ver todos
              </Button>
            }
          >
            <Blocos />
          </SecaoPagina>
        </Moldura>
      </Exemplo>

      <Secao titulo="Alinhamento" descricao="No centro, o cabeçalho fica empilhado no meio. À esquerda, ele abre espaço para o aside à direita, que desce para baixo do texto em telas estreitas. O aside só aparece no alinhamento à esquerda.">
        <div className="flex flex-col gap-16">
          <Exemplo titulo="center" disposicao="livre" className="p-0!" codigo={`<SecaoPagina eyebrow="Planos" title="Comece de graça" description="Assine só se precisar de mais." />`}>
            <SecaoPagina spacing="compacto" headingLevel={3} eyebrow="Planos" title="Comece de graça" description="Assine só se precisar de mais.">
              <Blocos />
            </SecaoPagina>
          </Exemplo>
          <Exemplo
            titulo="left, com aside"
            disposicao="livre"
            className="p-0!"
            codigo={`
<SecaoPagina
  align="left"
  eyebrow="Planos"
  title="Comece de graça"
  description="Assine só se precisar de mais."
  aside={<SegmentedControl aria-label="Período" options={periodos} defaultValue="mensal" />}
/>
`}
          >
            <SecaoPagina
              align="left"
              spacing="compacto"
              headingLevel={3}
              eyebrow="Planos"
              title="Comece de graça"
              description="Assine só se precisar de mais."
              aside={
                <SegmentedControl
                  aria-label="Período"
                  size="sm"
                  defaultValue="mensal"
                  options={[
                    { value: 'mensal', label: 'Mensal' },
                    { value: 'anual', label: 'Anual' },
                  ]}
                />
              }
            >
              <Blocos />
            </SecaoPagina>
          </Exemplo>
        </div>
      </Secao>

      <Secao titulo="Largura" descricao="conteudo limita os filhos a 1120px, com a mesma margem lateral do cabeçalho. cheia solta os filhos de borda a borda, para carrosséis e palcos; o cabeçalho continua na largura de conteúdo.">
        <div className="flex flex-col gap-16">
          <Exemplo titulo="conteudo" disposicao="livre" className="p-0!" codigo={`<SecaoPagina width="conteudo" title="Como funciona">{conteudo}</SecaoPagina>`}>
            <SecaoPagina spacing="compacto" headingLevel={3} title="Como funciona">
              <Blocos />
            </SecaoPagina>
          </Exemplo>
          <Exemplo titulo="cheia" disposicao="livre" className="p-0!" codigo={`<SecaoPagina width="cheia" title="Como funciona">{palco}</SecaoPagina>`}>
            <SecaoPagina width="cheia" spacing="compacto" headingLevel={3} title="Como funciona">
              <div className="flex h-128 items-center justify-center border-y border-ds-border bg-ds-surface">
                <span className="ds-rotulo">Palco de borda a borda</span>
              </div>
            </SecaoPagina>
          </Exemplo>
        </div>
      </Secao>

      <Secao titulo="Respiro" descricao="O respiro vertical é o que dá o ritmo da página. padrao usa 80px, e 120px a partir de 768px de janela; compacto usa 56px e 80px; nenhum deixa a seção controlar a própria altura. A faixa cinza marca o limite de cada seção.">
        <Variantes colunas={3}>
          {(['padrao', 'compacto', 'nenhum'] as Respiro[]).map((respiro) => (
            <Variante key={respiro} rotulo={respiro}>
              <div className="w-full bg-ds-bg-muted py-4 *:bg-ds-bg">
                <SecaoPagina spacing={respiro} headingLevel={3} eyebrow="Seção">
                  <div className="flex h-48 items-center justify-center rounded-ds-sm border border-dashed border-ds-border-strong">
                    <span className="ds-rotulo">Conteúdo</span>
                  </div>
                </SecaoPagina>
              </div>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Só o conteúdo, ou só o cabeçalho" descricao="Sem eyebrow, título e descrição, a seção vira só o contêiner com respiro e largura. Sem filhos, fica só o cabeçalho.">
        <Exemplo disposicao="livre" className="p-0!" codigo={`<SecaoPagina id="comparacao" spacing="compacto">{conteudo}</SecaoPagina>`}>
          <SecaoPagina spacing="compacto">
            <Blocos />
          </SecaoPagina>
        </Exemplo>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
          A seção é um <code className="text-ds-fg">section</code>. Com <code className="text-ds-fg">id</code> e{' '}
          <code className="text-ds-fg">title</code>, o título recebe o id <code className="text-ds-fg">{'{id}-titulo'}</code> e
          nomeia a seção por <code className="text-ds-fg">aria-labelledby</code>. O título é um h2 por padrão; use headingLevel para manter a
          hierarquia. A margem de rolagem de 80px impede que a barra fixa cubra o título quando um link leva à âncora.
        </p>
      </Secao>

      <Secao titulo="Uso">
        <Regras
          pode={[
            'Usar em toda seção da página, para o respiro e a largura ficarem iguais.',
            'Marcar com .ds-destaque só a palavra que carrega a ideia do título.',
            'Usar width="cheia" com spacing="nenhum" em palcos que controlam a própria altura.',
          ]}
          naoPode={[
            'Aninhar uma SecaoPagina dentro de outra.',
            'Somar margens verticais por fora: o ritmo vem do spacing.',
            'Passar aside com align="center": ele não é mostrado.',
          ]}
        />
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'id', tipo: 'string', descricao: 'Âncora da seção, usada pelos links da navegação. Também gera o id do título.' },
            { nome: 'eyebrow', tipo: 'ReactNode', descricao: 'Rótulo pequeno acima do título.' },
            { nome: 'title', tipo: 'ReactNode', descricao: 'Título da seção. Use .ds-destaque na palavra que carrega a ideia.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de apoio, abaixo do título.' },
            { nome: 'align', tipo: "'center' | 'left'", padrao: "'center'", descricao: 'Alinhamento do cabeçalho.' },
            { nome: 'width', tipo: "'conteudo' | 'cheia'", padrao: "'conteudo'", descricao: 'Largura dos filhos: 1120px ou de borda a borda.' },
            { nome: 'spacing', tipo: "'padrao' | 'compacto' | 'nenhum'", padrao: "'padrao'", descricao: 'Respiro vertical da seção.' },
            { nome: 'headingLevel', tipo: '1 | 2 | 3', padrao: '2', descricao: 'Nível do título, para encaixar na hierarquia da página.' },
            { nome: 'aside', tipo: 'ReactNode', descricao: 'Conteúdo à direita do cabeçalho (abas, botão). Só no alinhamento à esquerda.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no section.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Conteúdo da seção, 40px abaixo do cabeçalho (64px a partir de 768px).' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------------------------------- CTA gigante ---------------------------------- */

function PaginaCtaGigante() {
  const [escala, setEscala] = useState<CtaGiganteTitleSize>('lg')
  const [tom, setTom] = useState<CtaGiganteTone>('vinho')
  const [cliques, setCliques] = useState(0)
  const nota = cliques > 0 ? `Clique registrado ${cliques} ${cliques === 1 ? 'vez' : 'vezes'}` : '3 análises grátis por dia · Sem cadastro'

  return (
    <>
      <Exemplo
        disposicao="livre"
        className="p-0!"
        descricao="Passe o mouse no cartão: ele inclina, e o conjunto flutua devagar enquanto está na tela."
        codigo={`
import { CartaoCurriculo3D } from '@/ds/components/CartaoCurriculo3D'
import { CtaGigante } from '@/ds/patterns/CtaGigante'

<CtaGigante
  id="comecar"
  tone="${tom}"
  eyebrow="Comece agora"
  title="Na medida da vaga."
  highlight="da vaga."
  titleSize="${escala}"
  primaryLabel="Analisar currículo"
  onPrimaryClick={analisar}
  note="3 análises grátis por dia · Sem cadastro"${escala === 'lg' ? `\n  media={<CartaoCurriculo3D finish="papel" size="lg" />}` : ''}
/>
`}
      >
        <div className="flex flex-wrap gap-12 border-b border-ds-border p-16">
          <SegmentedControl
            aria-label="Fundo"
            size="sm"
            value={tom}
            onValueChange={(valor) => setTom(valor as CtaGiganteTone)}
            options={[
              { value: 'vinho', label: 'Vinho' },
              { value: 'marinho', label: 'Marinho' },
              { value: 'creme', label: 'Creme' },
            ]}
          />
          <SegmentedControl
            aria-label="Escala do título"
            size="sm"
            value={escala}
            onValueChange={(valor) => setEscala(valor as CtaGiganteTitleSize)}
            options={[
              { value: 'lg', label: 'lg, com mídia' },
              { value: 'xl', label: 'xl, sem mídia' },
            ]}
          />
        </div>
        <CtaGigante
          tone={tom}
          eyebrow="Comece agora"
          title="Na medida da vaga."
          highlight="da vaga."
          titleSize={escala}
          headingLevel={3}
          primaryLabel="Analisar currículo"
          onPrimaryClick={() => setCliques((atual) => atual + 1)}
          note={nota}
          media={escala === 'lg' ? <CartaoCurriculo3D finish="papel" size="lg" /> : undefined}
        />
      </Exemplo>

      <Secao titulo="Variantes" descricao="O fundo é creme ou um bloco de cor sólido, vinho ou marinho. Nos blocos, o botão principal é o claro. Descrição e botão secundário entram quando a frase sozinha não basta.">
        <div className="flex flex-col gap-16">
          <Exemplo
            titulo="Com descrição e ação secundária, sem mídia"
            disposicao="livre"
            className="p-0!"
            codigo={`
<CtaGigante
  tone="marinho"
  title="Uma versão por vaga."
  highlight="por vaga."
  description="Guarde um currículo para cada candidatura e volte a ele quando o recrutador ligar."
  primaryLabel="Criar a primeira"
  secondaryLabel="Ver planos"
/>
`}
          >
            <CtaGigante
              tone="marinho"
              title="Uma versão por vaga."
              highlight="por vaga."
              headingLevel={3}
              description="Guarde um currículo para cada candidatura e volte a ele quando o recrutador ligar."
              primaryLabel="Criar a primeira"
              secondaryLabel="Ver planos"
            />
          </Exemplo>
          <Exemplo
            titulo="Em creme, com mídia parada"
            disposicao="livre"
            className="p-0!"
            codigo={`
<CtaGigante
  title="Na medida da vaga."
  highlight="da vaga."
  primaryLabel="Analisar currículo"
  media={<CartaoCurriculo3D finish="vinho" size="lg" />}
  floating={false}
/>
`}
          >
            <CtaGigante
              title="Na medida da vaga."
              highlight="da vaga."
              headingLevel={3}
              primaryLabel="Analisar currículo"
              media={<CartaoCurriculo3D finish="vinho" size="lg" />}
              floating={false}
            />
          </Exemplo>
        </div>
      </Secao>

      <Secao titulo="Comportamento">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
          A troca de coluna para linha segue a largura do próprio pattern: a partir de 768px a mídia fica ao lado, ocupando um terço; abaixo disso ela desce
          para baixo do texto, centralizada e limitada a 240px. Texto, ações e mídia entram com fade e 16px de deslocamento na primeira vez que aparecem. Com
          menos movimento, tudo já nasce no lugar e a mídia não flutua.
        </p>
      </Secao>

      <Secao titulo="Uso">
        <Regras
          pode={[
            'Usar uma vez por página, no fechamento.',
            'Manter o título em até quatro palavras, com o destaque numa parte só.',
            'Usar titleSize="xl" apenas sem mídia ao lado.',
          ]}
          naoPode={[
            'Colocar mais de uma ação principal.',
            'Misturar dois blocos de cor na mesma seção, ou usar gradiente no fundo ou no título.',
            'Passar como mídia algo mais largo que 360px.',
          ]}
        />
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'title', tipo: 'string', obrigatoria: true, descricao: 'A frase, em escala de cartaz.' },
            { nome: 'primaryLabel', tipo: 'string', obrigatoria: true, descricao: 'Texto do botão principal.' },
            { nome: 'id', tipo: 'string', descricao: 'Âncora da seção.' },
            { nome: 'tone', tipo: "'creme' | 'vinho' | 'marinho'", padrao: "'creme'", descricao: 'Fundo da seção: creme ou um bloco de cor sólido.' },
            { nome: 'eyebrow', tipo: 'ReactNode', descricao: 'Rótulo pequeno acima do título.' },
            { nome: 'highlight', tipo: 'string', descricao: 'Trecho do título em cinza quente, em geral a segunda linha. Precisa estar contido no título.' },
            { nome: 'titleSize', tipo: "'lg' | 'xl'", padrao: "'lg'", descricao: 'Escala do título: lg vai até 112px e convive com a mídia; xl vai até 160px.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de apoio.' },
            { nome: 'primaryIcon', tipo: 'Glifo', padrao: 'ArrowRight', descricao: 'Ícone à direita do botão principal.' },
            { nome: 'onPrimaryClick', tipo: '() => void', descricao: 'Clique no botão principal.' },
            { nome: 'secondaryLabel', tipo: 'string', descricao: 'Texto do botão secundário. Sem ele, o botão não aparece.' },
            { nome: 'onSecondaryClick', tipo: '() => void', descricao: 'Clique no botão secundário.' },
            { nome: 'note', tipo: 'ReactNode', descricao: 'Linha pequena abaixo dos botões.' },
            { nome: 'media', tipo: 'ReactNode', descricao: 'Objeto ao lado do título. Em telas estreitas vai para baixo, menor.' },
            { nome: 'floating', tipo: 'boolean', padrao: 'true', descricao: 'A mídia flutua devagar enquanto está na tela.' },
            { nome: 'headingLevel', tipo: '2 | 3', padrao: '2', descricao: 'Nível do título.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no section.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------------------------------- Marca ---------------------------------- */

const TAMANHOS_DA_MARCA: MarcaSize[] = ['sm', 'md', 'lg']

function PaginaMarca() {
  const [tamanho, setTamanho] = useState<MarcaSize>('md')
  const [soSimbolo, setSoSimbolo] = useState('nao')

  return (
    <>
      <Exemplo
        codigo={`
import { Marca } from '@/ds/components/Marca'

<Marca to="/" size="${tamanho}"${soSimbolo === 'sim' ? ' symbolOnly' : ''} />
`}
      >
        <div className="flex flex-col items-center gap-24">
          <Marca href="#topo" onClick={anular} size={tamanho} symbolOnly={soSimbolo === 'sim'} />
          <div className="flex flex-wrap justify-center gap-12">
            <SegmentedControl
              aria-label="Tamanho"
              size="sm"
              value={tamanho}
              onValueChange={(valor) => setTamanho(valor as MarcaSize)}
              options={TAMANHOS_DA_MARCA.map((valor) => ({ value: valor, label: valor }))}
            />
            <SegmentedControl
              aria-label="Conteúdo"
              size="sm"
              value={soSimbolo}
              onValueChange={setSoSimbolo}
              options={[
                { value: 'nao', label: 'Símbolo e nome' },
                { value: 'sim', label: 'Só o símbolo' },
              ]}
            />
          </div>
        </div>
      </Exemplo>

      <Secao titulo="Tamanhos" descricao="O símbolo mede 18, 22 e 28px. Use md na barra e no rodapé.">
        <Variantes colunas={3}>
          {TAMANHOS_DA_MARCA.map((valor) => (
            <Variante key={valor} rotulo={valor}>
              <Marca size={valor} />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Variantes" descricao="Com nome ou só o símbolo. Sem href nem to, a marca é só texto; com um deles, vira link.">
        <Variantes colunas={3}>
          <Variante rotulo="símbolo e nome">
            <Marca />
          </Variante>
          <Variante rotulo="symbolOnly">
            <Marca symbolOnly />
          </Variante>
          <Variante rotulo="link (href ou to)">
            <Marca href="#topo" onClick={anular} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="A marca não muda no hover. Como link, mostra o anel de foco no teclado.">
        <Variantes colunas={2}>
          <Variante rotulo="default">
            <Marca href="#topo" onClick={anular} />
          </Variante>
          <Variante rotulo="focus-visible">
            <Marca href="#topo" onClick={anular} className="outline-2 outline-offset-2 outline-ds-focus" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
          O símbolo é decorativo e fica fora da leitura. O nome é texto de verdade; com symbolOnly ele continua na página, visível só para leitores de tela,
          então o link nunca fica sem nome. O símbolo usa as cores de texto e de fundo do tema e inverte sozinho no escuro.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Tamanho do símbolo e do nome.' },
            { nome: 'symbolOnly', tipo: 'boolean', padrao: 'false', descricao: 'Mostra só o símbolo. O nome continua lido por leitores de tela.' },
            { nome: 'label', tipo: 'string', padrao: "'Fitcheck'", descricao: 'Nome escrito ao lado do símbolo.' },
            { nome: 'href', tipo: 'string', descricao: 'Endereço comum: a marca vira uma âncora.' },
            { nome: 'to', tipo: 'string', descricao: 'Rota interna: a marca vira um link do react-router.' },
            { nome: 'onClick', tipo: 'MouseEventHandler<HTMLAnchorElement>', descricao: 'Clique na marca, quando ela é link.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'secao-pagina',
    titulo: 'Seção de página',
    grupo: 'Patterns',
    descricao: 'Moldura de toda seção da landing: mesmo respiro, mesma largura e mesmo cabeçalho.',
    Conteudo: PaginaSecaoPagina,
  },
  {
    slug: 'cta-gigante',
    titulo: 'CTA gigante',
    grupo: 'Patterns',
    descricao: 'Fechamento de página em escala de cartaz, com título gigante, uma ação e um objeto ao lado.',
    Conteudo: PaginaCtaGigante,
  },
  {
    slug: 'marca',
    titulo: 'Marca',
    grupo: 'Componentes',
    secao: 'Navegação',
    descricao: 'Símbolo e nome do Fitcheck, para a barra e o rodapé.',
    Conteudo: PaginaMarca,
  },
]
