import { motion, useReducedMotion } from 'framer-motion'
import { Refresh } from 'iconsax-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../../lib/cn'
import { Button } from '../../components/Button'
import { useTema } from '../../tema'
import { curva, curvaVaiEVolta, duracao, molaBrincalhona, molaSuave } from '../../tokens/motion'
import {
  blocos,
  camadas,
  espacos,
  inverno,
  neutros,
  papeis,
  raios,
  semanticas,
  tiposInterface,
  tiposMarketing,
  vinho,
  type EstiloTexto,
} from '../../tokens/valores'
import { Codigo, Exemplo, Regras, Secao } from '../blocos'
import type { PaginaDoc } from '../tipos'

/* ---------- Visão geral ---------- */

/** Dissolve um fundo (a grade, por exemplo) a partir de um canto, para ele não disputar com o conteúdo. */
function mascara(origem: string): CSSProperties {
  const imagem = `radial-gradient(ellipse at ${origem}, black 20%, transparent 80%)`
  return { maskImage: imagem, WebkitMaskImage: imagem }
}

function PaginaVisaoGeral() {
  const pecas: Array<{ titulo: string; texto: string; desenho: ReactNode }> = [
    {
      titulo: 'Creme e papel',
      texto: 'A página é creme e as superfícies são papel, um tom acima. A borda é uma linha de 1px, sem sombra pesada.',
      desenho: (
        <div aria-hidden="true" className="flex h-56 items-center rounded-ds-sm border border-ds-linha bg-ds-creme p-8">
          <div className="h-full w-2/3 rounded-ds-xs border border-ds-linha bg-ds-papel" />
        </div>
      ),
    },
    {
      titulo: 'Tinta quente',
      texto: 'O texto é tinta, um preto puxado para o marrom. Pedra no texto secundário e cinza quente na segunda linha dos títulos.',
      desenho: (
        <div aria-hidden="true" className="flex h-56 flex-col justify-center gap-8">
          <span className="h-8 w-5/6 rounded-ds-full bg-ds-fg" />
          <span className="h-8 w-2/3 rounded-ds-full bg-ds-fg-muted" />
          <span className="h-8 w-1/2 rounded-ds-full bg-ds-fg-quiet" />
        </div>
      ),
    },
    {
      titulo: 'Blocos de cor',
      texto: 'Vinho, marinho, musgo e mostarda entram em áreas inteiras: um card, uma seção. Sempre sólidos, nunca em gradiente.',
      desenho: (
        <div aria-hidden="true" className="flex h-56 items-end rounded-ds-sm bg-ds-vinho p-10 text-ds-caption1 font-medium text-ds-on-vinho">
          Vinho
        </div>
      ),
    },
    {
      titulo: 'Só Inter',
      texto: 'Uma família para tudo. Títulos em peso 600 e bem fechados, rótulos pequenos em caixa alta, números tabulares.',
      desenho: (
        <div aria-hidden="true" className="flex h-56 flex-col justify-center gap-4">
          <span className="text-ds-title2 text-ds-fg">Aa 92/100</span>
          <span className="ds-rotulo">Aderência</span>
        </div>
      ),
    },
  ]

  return (
    <>
      <div className="rounded-ds-xl border border-ds-border bg-ds-surface px-24 py-48 md:px-56 md:py-72">
        <p className="ds-rotulo">Design system Fitcheck · direção Inverno</p>
        <h2 className="mt-12 text-ds-h4 text-ds-fg md:text-ds-h1">
          O currículo, <span className="ds-destaque block">sob medida para a vaga.</span>
        </h2>
        <p className="mt-16 max-w-ds-prosa text-ds-body text-ds-fg-muted">
          O Fitcheck mede o quanto um currículo atende a uma vaga e ajusta o que falta. A direção Inverno é quente e editorial: base creme e
          papel, tinta quente no texto, quatro blocos de cor sólidos e uma única família tipográfica, a Inter.
        </p>
        <div className="mt-40 grid grid-cols-2 gap-12 md:grid-cols-5">
          <div className="col-span-2 flex min-h-200 flex-col justify-between gap-24 rounded-ds-lg bg-ds-vinho p-24 text-ds-on-vinho">
            <p className="ds-rotulo text-current opacity-70">Aderência</p>
            <div className="flex flex-col gap-4">
              <p className="text-ds-h2">92/100</p>
              <p className="text-ds-subheadline opacity-80">Product Designer Pleno · Nubank</p>
            </div>
          </div>
          <div className="flex min-h-200 flex-col justify-between gap-24 rounded-ds-lg bg-ds-marinho p-24 text-ds-on-marinho">
            <p className="ds-rotulo text-current opacity-70">Versões</p>
            <p className="text-ds-title3">Uma versão para cada vaga</p>
          </div>
          <div className="flex min-h-200 flex-col justify-between gap-24 rounded-ds-lg bg-ds-musgo p-24 text-ds-on-musgo">
            <p className="ds-rotulo text-current opacity-70">Fidelidade</p>
            <p className="text-ds-title3">Nada é inventado sobre você</p>
          </div>
          <div className="col-span-2 flex min-h-200 flex-col justify-between gap-24 rounded-ds-lg bg-ds-mostarda p-24 text-ds-on-mostarda md:col-span-1">
            <p className="ds-rotulo text-current opacity-70">Ajustes</p>
            <p className="text-ds-title3">3 trechos reescritos</p>
          </div>
        </div>
      </div>

      <Secao titulo="Quatro decisões" descricao="É o que dá cara à direção Inverno. Cada uma tem a sua página nos fundamentos.">
        <div className="grid gap-16 sm:grid-cols-2 xl:grid-cols-4">
          {pecas.map((peca) => (
            <div key={peca.titulo} className="flex flex-col gap-12 rounded-ds-lg border border-ds-border bg-ds-surface p-24">
              {peca.desenho}
              <p className="text-ds-headline text-ds-fg">{peca.titulo}</p>
              <p className="text-ds-subheadline text-ds-fg-muted">{peca.texto}</p>
            </div>
          ))}
        </div>
      </Secao>

      <Secao titulo="Princípios">
        <ul role="list" className="grid gap-16 md:grid-cols-2">
          {[
            ['Base quente', 'Creme no fundo, papel nas superfícies e linha de 1px nas bordas. Muito respiro, pouca sombra.'],
            ['Vinho é a marca', 'Botões primários, logo e links. É a única cor que aparece em controles.'],
            ['Cor em bloco', 'Vinho, marinho, musgo e mostarda preenchem cards e grandes áreas, sólidos. Sem gradiente e sem brilho colorido.'],
            ['Uma família', 'Inter em tudo. A hierarquia vem de tamanho, peso e da segunda linha do título em cinza quente.'],
            ['Marca-texto só no que mudou', 'O traço mostarda marca o trecho que o Fitcheck reescreveu. Não é enfeite nem ênfase.'],
            ['Movimento com motivo', 'Mola para responder a um gesto. Nada se mexe sem explicar algo, e tudo para com movimento reduzido.'],
          ].map(([titulo, texto]) => (
            <li key={titulo} className="flex flex-col gap-4 border-t border-ds-border pt-16">
              <p className="text-ds-headline text-ds-fg">{titulo}</p>
              <p className="text-ds-subheadline text-ds-fg-muted">{texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao titulo="Como usar" descricao="Os tokens são variáveis CSS e também utilitários do Tailwind com o prefixo ds. O tema escuro liga com um atributo no html.">
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
import { TemaProvider } from '@/ds/tema'
import { Button } from '@/ds/components/Button'

<TemaProvider>
  <main className="ds bg-ds-bg text-ds-fg">
    <p className="ds-rotulo">Análise do currículo</p>
    <h1 className="text-ds-h1">
      Seu currículo,
      <span className="ds-destaque block">sob medida para a vaga.</span>
    </h1>
    <Button variant="primary">Analisar grátis</Button>
    <section className="rounded-ds-lg bg-ds-marinho p-24 text-ds-on-marinho">…</section>
  </main>
</TemaProvider>
`}
        />
      </Secao>
    </>
  )
}

/* ---------- Cores ---------- */

/** Lê o valor atual de uma variável do tema, para a paleta mostrar o que está valendo no claro e no escuro. */
function useValorToken(variavel: string) {
  const { tema } = useTema()
  const [valor, setValor] = useState('')
  useEffect(() => {
    const leitura = window.requestAnimationFrame(() =>
      setValor(getComputedStyle(document.documentElement).getPropertyValue(variavel).trim().toUpperCase()),
    )
    return () => window.cancelAnimationFrame(leitura)
  }, [variavel, tema])
  return valor
}

function useCopiar() {
  const [copiado, setCopiado] = useState('')
  const espera = useRef(0)
  useEffect(() => () => window.clearTimeout(espera.current), [])
  const copiar = async (texto: string) => {
    await navigator.clipboard.writeText(texto)
    setCopiado(texto)
    window.clearTimeout(espera.current)
    espera.current = window.setTimeout(() => setCopiado(''), 1400)
  }
  return { copiado, copiar }
}

/** Amostra clicável: copia o nome da variável. */
function Amostra({ token, rotulo, uso }: { token: string; rotulo?: string; uso?: string }) {
  const variavel = `--ds-${token}`
  const valor = useValorToken(variavel)
  const { copiado, copiar } = useCopiar()
  const foi = copiado !== ''

  return (
    <button
      type="button"
      onClick={() => copiar(`var(${variavel})`)}
      aria-label={`Copiar a variável ${variavel}`}
      className="ds-foco group flex min-w-0 cursor-pointer flex-col gap-8 rounded-ds-md text-left"
    >
      <span
        style={{ backgroundColor: `var(${variavel})` }}
        className="block h-56 w-full rounded-ds-md border border-ds-border transition-transform duration-200 ease-ds group-hover:-translate-y-2 group-active:translate-y-0 motion-reduce:transform-none"
      />
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-ds-footnote font-medium text-ds-fg">{foi ? 'Copiado' : (rotulo ?? token)}</span>
        <span className="truncate text-ds-caption2 text-ds-fg-subtle">{valor.startsWith('#') ? valor : variavel}</span>
        {uso && <span className="mt-4 text-ds-caption1 text-ds-fg-muted">{uso}</span>}
      </span>
    </button>
  )
}

function Paleta({ children, colunas = 'grid-cols-3 sm:grid-cols-5 lg:grid-cols-9' }: { children: ReactNode; colunas?: string }) {
  return <div className={cn('grid gap-12', colunas)}>{children}</div>
}

const NOME_COR: Record<string, string> = {
  creme: 'Creme',
  papel: 'Papel',
  linha: 'Linha',
  tinta: 'Tinta',
  pedra: 'Pedra',
  'cinza-quente': 'Cinza quente',
  vinho: 'Vinho',
  marinho: 'Marinho',
  musgo: 'Musgo',
  mostarda: 'Mostarda',
}

/* As classes ficam escritas por extenso para o Tailwind encontrá-las. */
const CLASSE_BLOCO: Record<(typeof blocos)[number]['nome'], { fundo: string; texto: string }> = {
  vinho: { fundo: 'bg-ds-vinho', texto: 'text-ds-on-vinho' },
  marinho: { fundo: 'bg-ds-marinho', texto: 'text-ds-on-marinho' },
  musgo: { fundo: 'bg-ds-musgo', texto: 'text-ds-on-musgo' },
  mostarda: { fundo: 'bg-ds-mostarda', texto: 'text-ds-on-mostarda' },
}

/** Bloco de cor em tamanho de uso, com o texto que vai por cima. Clicar copia a variável. */
function BlocoCor({ bloco }: { bloco: (typeof blocos)[number] }) {
  const variavel = `--ds-${bloco.nome}`
  const classes = CLASSE_BLOCO[bloco.nome]
  const { copiado, copiar } = useCopiar()

  return (
    <button
      type="button"
      onClick={() => copiar(`var(${variavel})`)}
      aria-label={`Copiar a variável ${variavel}`}
      className={cn(
        'ds-foco flex min-h-240 cursor-pointer flex-col justify-between gap-32 rounded-ds-lg p-24 text-left transition-transform duration-200 ease-ds hover:-translate-y-2 active:translate-y-0 motion-reduce:transform-none',
        classes.fundo,
        classes.texto,
      )}
    >
      <span className="flex w-full items-baseline justify-between gap-12">
        <span className="ds-rotulo text-current opacity-70">{bloco.nome === 'vinho' ? 'Marca e bloco' : 'Bloco'}</span>
        <span className="text-ds-caption1 opacity-70">{copiado ? 'Copiado' : bloco.valor}</span>
      </span>
      <span className="flex flex-col gap-8">
        <span className="text-ds-h5">{NOME_COR[bloco.nome]}</span>
        <span className="text-ds-subheadline opacity-80">{bloco.uso}</span>
        <span className="text-ds-caption1 opacity-70">
          {classes.fundo} · {classes.texto}
        </span>
      </span>
    </button>
  )
}

const EXEMPLO_SEMANTICA: Record<(typeof semanticas)[number], { papel: string; texto: string }> = {
  success: { papel: 'Tem', texto: 'O currículo tem a palavra-chave SQL' },
  warning: { papel: 'Parcial', texto: 'Liderança aparece só em parte' },
  danger: { papel: 'Erro', texto: 'Não foi possível ler o PDF' },
  info: { papel: 'Informação', texto: 'A análise leva cerca de 10 segundos' },
}

function PaginaCores() {
  return (
    <>
      <Secao
        titulo="Base"
        descricao="Seis cores quentes sustentam quase toda a interface. Os valores são fixos; nos componentes, use os papéis mais abaixo, que trocam no tema escuro. Clique em qualquer amostra para copiar a variável."
      >
        <Paleta colunas="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {inverno.map((cor) => (
            <Amostra key={cor.nome} token={cor.nome} rotulo={NOME_COR[cor.nome]} uso={cor.uso} />
          ))}
        </Paleta>
      </Secao>

      <Secao
        titulo="Blocos de cor"
        descricao="Vinho, Marinho, Musgo e Mostarda entram como áreas sólidas: um card inteiro, uma seção, um grande fundo. Cada bloco tem a sua cor de texto: creme sobre os três escuros, tinta sobre a mostarda. Os blocos são os mesmos nos dois temas."
      >
        <div className="grid gap-12 sm:grid-cols-2 xl:grid-cols-4">
          {blocos.map((bloco) => (
            <BlocoCor key={bloco.nome} bloco={bloco} />
          ))}
        </div>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
<section className="rounded-ds-lg bg-ds-marinho p-24 text-ds-on-marinho">
  <p className="ds-rotulo text-current opacity-70">Versões</p>
  <h3 className="text-ds-title3">Uma versão para cada vaga</h3>
</section>
`}
        />
      </Secao>

      <Secao titulo="Regras de uso" descricao="A paleta funciona porque cada cor tem um lugar. Vinho é a marca; as quatro cores preenchem áreas; o texto fica nos tons de tinta.">
        <Regras
          pode={[
            'Vinho como cor de marca: botões primários, logo e links.',
            'Vinho, Marinho, Musgo e Mostarda como blocos de cor sólidos: cards e grandes áreas de fundo.',
            'Sobre um bloco, a cor de texto do par: on-vinho, on-marinho, on-musgo ou on-mostarda.',
            'Cinza quente na segunda linha de um título (.ds-destaque).',
            'Marca-texto mostarda (.ds-marca-texto) no trecho que foi reescrito.',
          ]}
          naoPode={[
            'Gradiente arco-íris.',
            'Gradiente entre as cores da paleta.',
            'Texto em gradiente.',
            'As quatro cores juntas num mesmo componente pequeno.',
            'Cinza quente em texto pequeno. Ele só vale na segunda linha de títulos.',
            'Cor de bloco em texto corrido.',
            'Marca-texto fora de trecho reescrito, como ênfase ou enfeite.',
          ]}
        />
      </Secao>

      <Secao
        titulo="Marca-texto"
        descricao="Um traço mostarda na metade de baixo da linha, com a classe ds-marca-texto. Tem um uso só: mostrar o trecho que o Fitcheck reescreveu no currículo."
      >
        <Exemplo
          codigo={`
<p>
  Liderei o redesenho do onboarding,{' '}
  <span className="ds-marca-texto">reduzindo o abandono em 18% em três meses</span>.
</p>
`}
        >
          <p className="max-w-ds-prosa text-ds-body text-ds-fg">
            Liderei o redesenho do onboarding, <span className="ds-marca-texto">reduzindo o abandono em 18% em três meses</span>.
          </p>
        </Exemplo>
      </Secao>

      <Secao
        titulo="Marca: vinho"
        descricao="Escala de 50 a 900 a partir do vinho 500. Serve a botões, links, controles marcados, o anel de foco e os fundos suaves da marca."
      >
        <Paleta colunas="grid-cols-3 sm:grid-cols-5 lg:grid-cols-10">
          {vinho.map((cor) => (
            <Amostra key={cor.nome} token={cor.nome} />
          ))}
        </Paleta>
      </Secao>

      <Secao titulo="Neutros quentes" descricao="Onze tons, de 0 a 950, todos puxados para o creme. Creme, papel, linha, pedra, cinza quente e tinta saem desta escala.">
        <Paleta colunas="grid-cols-3 sm:grid-cols-6 lg:grid-cols-11">
          {neutros.map((cor) => (
            <Amostra key={cor.nome} token={cor.nome} />
          ))}
        </Paleta>
      </Secao>

      <Secao
        titulo="Papéis"
        descricao="Nos componentes, use os papéis e não as escalas: são eles que trocam de valor no tema escuro. O papel fg-quiet é o cinza quente da segunda linha dos títulos."
      >
        <Paleta colunas="grid-cols-2 sm:grid-cols-4 lg:grid-cols-6">
          {papeis.map((papel) => (
            <Amostra key={papel} token={papel} />
          ))}
        </Paleta>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
<div className="border border-ds-border bg-ds-surface text-ds-fg">
  <h3 className="text-ds-title2">
    Aderência <span className="text-ds-fg-quiet">nesta vaga</span>
  </h3>
  <p className="text-ds-fg-muted">Product Designer Pleno</p>
  <a className="text-ds-brand-fg">Ver detalhes</a>
</div>
`}
        />
      </Secao>

      <Secao
        titulo="Semânticas"
        descricao="Na análise, a cor diz o estado de cada requisito: tem é musgo, parcial é mostarda, erro é vermelho. Marinho fica para informação neutra. Cada uma tem fundo, texto, borda e uma versão sólida."
      >
        <div className="flex flex-wrap gap-8">
          <span className="rounded-ds-full bg-ds-success-solid px-12 py-4 text-ds-footnote font-medium text-ds-on-success">Tem</span>
          <span className="rounded-ds-full bg-ds-warning-solid px-12 py-4 text-ds-footnote font-medium text-ds-on-warning">Parcial</span>
          <span className="rounded-ds-full bg-ds-danger-solid px-12 py-4 text-ds-footnote font-medium text-ds-on-brand">Erro</span>
          <span className="rounded-ds-full bg-ds-info-solid px-12 py-4 text-ds-footnote font-medium text-ds-on-brand">Informação</span>
        </div>
        <p className="max-w-ds-prosa text-ds-footnote text-ds-fg-muted">
          Sobre o sólido mostarda o texto é tinta (<code>text-ds-on-warning</code>). Sobre o musgo (<code>text-ds-on-success</code>), o vermelho e
          o marinho, branco.
        </p>
        <div className="grid gap-16 sm:grid-cols-2">
          {semanticas.map((nome) => (
            <div key={nome} className="flex flex-col gap-12">
              <div
                style={{ backgroundColor: `var(--ds-${nome}-bg)`, color: `var(--ds-${nome}-fg)`, borderColor: `var(--ds-${nome}-border)` }}
                className="flex items-baseline justify-between gap-12 rounded-ds-md border px-16 py-12 text-ds-subheadline font-medium"
              >
                <span>{EXEMPLO_SEMANTICA[nome].texto}</span>
                <span className="shrink-0 text-ds-caption2 uppercase">{EXEMPLO_SEMANTICA[nome].papel}</span>
              </div>
              <Paleta colunas="grid-cols-4">
                {['bg', 'fg', 'border', 'solid'].map((parte) => (
                  <Amostra key={parte} token={`${nome}-${parte}`} rotulo={parte} />
                ))}
              </Paleta>
            </div>
          ))}
        </div>
      </Secao>
    </>
  )
}

/* ---------- Tipografia ---------- */

function LinhaTipo({ estilo, amostra, empilhada = false }: { estilo: EstiloTexto; amostra: ReactNode; empilhada?: boolean }) {
  return (
    <div className={cn('grid gap-8 border-t border-ds-border py-20', empilhada ? 'gap-16' : 'md:grid-cols-[200px_1fr] md:gap-24')}>
      <div className="flex flex-col gap-2">
        <span className="text-ds-footnote text-ds-fg">text-ds-{estilo.nome}</span>
        <span className="text-ds-caption2 text-ds-fg-subtle">
          {estilo.tamanho} / {estilo.entrelinha} · {estilo.espacamento} · {estilo.peso}
        </span>
      </div>
      <div className="min-w-0 overflow-x-clip pb-8 text-ds-fg">{amostra}</div>
    </div>
  )
}

/* As classes ficam escritas por extenso para o Tailwind encontrá-las. */
const CLASSE_TIPO: Record<string, string> = {
  'display-xl': 'text-ds-display-xl',
  'display-lg': 'text-ds-display-lg',
  display: 'text-ds-h3 md:text-ds-display',
  h1: 'text-ds-h4 md:text-ds-h1',
  h2: 'text-ds-h4 md:text-ds-h2',
  h3: 'text-ds-h5 md:text-ds-h3',
  h4: 'text-ds-h5 md:text-ds-h4',
  h5: 'text-ds-h5',
  eyebrow: 'text-ds-eyebrow',
  'large-title': 'text-ds-large-title',
  title1: 'text-ds-title1',
  title2: 'text-ds-title2',
  title3: 'text-ds-title3',
  headline: 'text-ds-headline',
  lead: 'text-ds-lead',
  body: 'text-ds-body',
  callout: 'text-ds-callout',
  subheadline: 'text-ds-subheadline',
  footnote: 'text-ds-footnote',
  caption1: 'text-ds-caption1',
  caption2: 'text-ds-caption2',
}

const FRASE_MARKETING: Record<string, ReactNode> = {
  'display-xl': 'Sob medida',
  'display-lg': 'Mede e ajusta',
  display: (
    <>
      Currículo <span className="ds-destaque">sob medida</span>
    </>
  ),
  h1: (
    <>
      Do genérico ao <span className="ds-destaque">feito para a vaga</span>
    </>
  ),
  h2: 'Veja como seu currículo se sai',
  h3: 'Ajuste o currículo conversando',
  h4: 'Uma versão para cada vaga',
  h5: 'Nada é inventado sobre você',
  eyebrow: 'Por que o Fitcheck',
}

const FRASE_INTERFACE: Record<string, string> = {
  'large-title': 'Análise do currículo',
  title1: 'Aderência de 92 em 100',
  title2: 'Pontos a melhorar',
  title3: 'Palavras-chave da vaga',
  headline: 'Product Designer Pleno · Nubank',
  lead: 'Cole a vaga, anexe o currículo e veja em 10 segundos o que falta para ele ser lido até o fim.',
  body: 'O Fitcheck compara seu currículo com a vaga e mostra exatamente o que ajustar, sem inventar nada sobre você.',
  callout: 'Cole a vaga, anexe seu currículo e receba a análise em 10 segundos.',
  subheadline: 'Dados pessoais removidos antes do envio.',
  footnote: 'Atualizado há 2 minutos · 3 análises grátis por dia',
  caption1: 'curriculo-ana-souza.pdf · 182 KB',
  caption2: 'Versão 3 de 5',
}

function PaginaTipografia() {
  const impacto = tiposMarketing.slice(0, 2)
  const marketing = tiposMarketing.slice(2)

  return (
    <>
      <Secao
        titulo="Família"
        descricao="Uma família só: Inter, em títulos, texto, rótulos e números. A hierarquia vem de tamanho, peso e cor, nunca de uma segunda fonte."
      >
        <div className="flex flex-col gap-12 rounded-ds-lg border border-ds-border bg-ds-surface p-24 md:flex-row md:items-end md:justify-between md:p-32">
          <div className="flex flex-col gap-12">
            <p className="text-ds-h1 text-ds-fg">Aa</p>
            <p className="text-ds-headline text-ds-fg">Inter</p>
            <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
              Pesos 400 no texto, 500 em rótulos e controles, 600 em títulos. Algarismos tabulares em toda a interface.
            </p>
          </div>
          <code className="text-ds-caption1 text-ds-fg-subtle">font-ds-sans</code>
        </div>
      </Secao>

      <Secao
        titulo="Títulos"
        descricao="Peso 600 e espaçamento entre letras de -0.035em, do display ao title3. Quando o título tem duas linhas, a segunda vai em Cinza quente com a classe ds-destaque. O destaque é sempre esse cinza, nunca outra cor."
      >
        <Exemplo
          codigo={`
<h1 className="text-ds-h1">
  Do currículo genérico
  <span className="ds-destaque block">ao feito para a vaga.</span>
</h1>
`}
        >
          <p className="text-center text-ds-h4 text-ds-fg md:text-ds-h1">
            Do currículo genérico
            <span className="ds-destaque block">ao feito para a vaga.</span>
          </p>
        </Exemplo>
      </Secao>

      <Secao
        titulo="Rótulos"
        descricao="Rótulos pequenos vão em caixa alta, com espaçamento de 0.08em. A classe ds-rotulo já traz tamanho, peso, caixa e cor. Use acima de títulos, em cabeçalhos de grupo e em legendas de dado."
      >
        <Exemplo
          codigo={`
<p className="ds-rotulo">Experiência · 3 ajustes</p>
<h3 className="text-ds-title2">Pontos a melhorar</h3>
`}
        >
          <div className="flex flex-col gap-6">
            <p className="ds-rotulo">Experiência · 3 ajustes</p>
            <p className="text-ds-title2 text-ds-fg">Pontos a melhorar</p>
          </div>
        </Exemplo>
      </Secao>

      <Secao
        titulo="Display de impacto"
        descricao="Dois estilos para títulos que ocupam a tela: crescem com a largura da janela até 160px e 112px, com entrelinha de 0.92 e espaçamento de -0.035em. Um por página, com poucas palavras."
      >
        <div>
          {impacto.map((estilo) => (
            <LinhaTipo key={estilo.nome} empilhada estilo={estilo} amostra={<p className={CLASSE_TIPO[estilo.nome]}>{FRASE_MARKETING[estilo.nome]}</p>} />
          ))}
        </div>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
<h1 className="text-ds-display-xl">Sob medida</h1>
<h2 className="text-ds-display-lg">Mede e ajusta</h2>
`}
        />
      </Secao>

      <Secao titulo="Marketing" descricao="Escala das páginas de apresentação. Todos os títulos em peso 600 e -0.035em; só o eyebrow é mais aberto.">
        <div>
          {marketing.map((estilo) => (
            <LinhaTipo key={estilo.nome} estilo={estilo} amostra={<p className={CLASSE_TIPO[estilo.nome]}>{FRASE_MARKETING[estilo.nome]}</p>} />
          ))}
        </div>
      </Secao>

      <Secao
        titulo="Interface"
        descricao="Escala do produto. O corpo é 17px com entrelinha de 1.5. O lead, de 19px, é o parágrafo de abertura: vem logo depois de um título, uma vez por seção."
      >
        <div>
          {tiposInterface.map((estilo) => (
            <LinhaTipo key={estilo.nome} estilo={estilo} amostra={<p className={cn(CLASSE_TIPO[estilo.nome], 'max-w-ds-prosa')}>{FRASE_INTERFACE[estilo.nome]}</p>} />
          ))}
        </div>
      </Secao>

      <Secao
        titulo="Números"
        descricao="Números usam a própria Inter com tabular-nums: os algarismos têm a mesma largura e não pulam quando o valor muda. Já é o padrão dentro da raiz .ds, não precisa de classe."
      >
        <Exemplo
          codigo={`
<span className="text-ds-h2">92</span>
<span className="text-ds-h2 text-ds-fg-quiet">/100</span>
`}
        >
          <div className="flex flex-wrap items-baseline justify-center gap-x-32 gap-y-12 text-ds-h4 text-ds-fg md:text-ds-h2">
            <span>
              92<span className="text-ds-fg-quiet">/100</span>
            </span>
            <span>+12</span>
            <span>3/8</span>
            <span>00:10</span>
          </div>
        </Exemplo>
      </Secao>

      <Secao
        titulo="Exceção: manuscrita"
        descricao="A única fonte além da Inter é a manuscrita (Caveat 600, classe font-ds-manuscrita). Ela existe para um caso: anotações à mão sobre uma imagem ou um documento, como um comentário rabiscado ao lado do currículo."
      >
        <Exemplo
          codigo={`
<div className="relative">
  <Documento />
  <span className="absolute -right-8 -bottom-12 -rotate-6 font-ds-manuscrita text-ds-title1 text-ds-brand-fg">
    agora sim!
  </span>
</div>
`}
        >
          <div className="relative mb-16 w-full max-w-[320px] rounded-ds-md border border-ds-border bg-ds-surface p-20 shadow-ds-2">
            <p className="ds-rotulo">Experiência</p>
            <p className="mt-6 text-ds-headline text-ds-fg">Product Designer · Loft</p>
            <p className="mt-4 text-ds-footnote text-ds-fg-muted">Liderei o redesenho do onboarding, reduzindo o abandono em 18% em três meses.</p>
            <span className="absolute -right-8 -bottom-12 -rotate-6 font-ds-manuscrita text-ds-title1 tracking-[0] text-ds-brand-fg">agora sim!</span>
          </div>
        </Exemplo>
        <Regras
          pode={['Anotação curta sobre uma imagem ou um documento.', 'Poucas palavras, levemente inclinadas, como escritas à mão.']}
          naoPode={['Títulos, botões, rótulos ou qualquer texto de interface.', 'Texto corrido ou informação que precisa ser lida para usar a tela.']}
        />
      </Secao>
    </>
  )
}

/* ---------- Espaçamento ---------- */

function PaginaEspacamento() {
  return (
    <>
      <Secao titulo="Escala" descricao="Base 4, de 4 a 160. A classe leva o valor em px: p-16 são 16px, gap-24 são 24px.">
        <div className="flex flex-col gap-10">
          {espacos.map((valor) => (
            <div key={valor} className="grid grid-cols-[72px_1fr] items-center gap-16">
              <span className="text-ds-footnote text-ds-fg">{valor}</span>
              <span style={{ width: valor }} className="block h-16 rounded-ds-xs bg-ds-brand" />
            </div>
          ))}
        </div>
      </Secao>

      <Secao titulo="Ritmo" descricao="Use poucos passos e sempre os mesmos papéis.">
        <ul role="list" className="grid gap-12 md:grid-cols-2">
          {[
            ['4 a 8', 'Dentro de um controle: ícone e texto, rótulo e campo.'],
            ['12 a 16', 'Entre itens de um mesmo grupo.'],
            ['24 a 32', 'Preenchimento de cards e distância entre grupos.'],
            ['48 a 64', 'Entre blocos de uma seção.'],
            ['96 a 160', 'Entre seções de uma página de marketing.'],
          ].map(([faixa, uso]) => (
            <li key={faixa} className="flex gap-16 rounded-ds-md border border-ds-border p-16">
              <span className="w-72 shrink-0 text-ds-footnote text-ds-brand-fg">{faixa}</span>
              <span className="text-ds-subheadline text-ds-fg-secondary">{uso}</span>
            </li>
          ))}
        </ul>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
<section className="flex flex-col gap-48 py-120">
  <div className="flex flex-col gap-12 p-24">…</div>
</section>
`}
        />
      </Secao>
    </>
  )
}

/* ---------- Raios ---------- */

function PaginaRaios() {
  const uso: Record<string, string> = {
    xs: 'Teclas, selos pequenos',
    sm: 'Campos, itens de menu',
    md: 'Cards pequenos, previews',
    lg: 'Cards',
    xl: 'Modais, painéis',
    '2xl': 'Seções inteiras',
    full: 'Botões, pílulas, avatares',
  }
  return (
    <Secao titulo="Escala" descricao="Sete raios. Peças aninhadas usam o raio de fora menos o respiro entre elas, para as curvas ficarem concêntricas.">
      <div className="grid grid-cols-2 gap-16 md:grid-cols-4">
        {raios.map((raio) => (
          <div key={raio.nome} className="flex flex-col gap-10">
            <div
              style={{ borderRadius: Math.min(raio.valor, 56) }}
              className="flex h-112 items-start justify-start border border-ds-border-strong bg-ds-bg-muted"
            >
              <span style={{ borderTopLeftRadius: Math.min(raio.valor, 56) }} className="block size-56 border-t-2 border-l-2 border-ds-brand" />
            </div>
            <div className="flex flex-col">
              <span className="text-ds-footnote text-ds-fg">
                rounded-ds-{raio.nome} · {raio.valor === 999 ? '999' : raio.valor}px
              </span>
              <span className="text-ds-caption1 text-ds-fg-muted">{uso[raio.nome]}</span>
            </div>
          </div>
        ))}
      </div>
    </Secao>
  )
}

/* ---------- Sombras, vidro e camadas ---------- */

function PaginaElevacao() {
  const niveis = [
    ['shadow-ds-1', 'Controles e selos'],
    ['shadow-ds-2', 'Cards em repouso'],
    ['shadow-ds-3', 'Cards em hover, popovers'],
    ['shadow-ds-4', 'Modais e folhas'],
  ]
  const sombras = ['shadow-ds-1', 'shadow-ds-2', 'shadow-ds-3', 'shadow-ds-4']

  return (
    <>
      <Secao titulo="Sombras" descricao="Quatro níveis, sempre em duas camadas: uma curta que define a borda e uma longa que dá altura. No escuro, ficam mais densas.">
        <div className="grid grid-cols-2 gap-24 rounded-ds-lg bg-ds-bg-muted p-32 md:grid-cols-4">
          {niveis.map(([classe, uso], i) => (
            <div key={classe} className={cn('flex h-128 flex-col justify-end gap-2 rounded-ds-lg bg-ds-surface-raised p-16', sombras[i])}>
              <span className="text-ds-footnote text-ds-fg">{classe}</span>
              <span className="text-ds-caption1 text-ds-fg-muted">{uso}</span>
            </div>
          ))}
        </div>
      </Secao>

      <Secao titulo="Vidro e desfoque" descricao="O vidro aparece em barras e chips que flutuam sobre conteúdo. O desfoque de fundo mantém a leitura do que passa por baixo.">
        <div className="relative isolate flex min-h-240 items-center justify-center overflow-hidden rounded-ds-lg border border-ds-border bg-ds-surface p-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 flex flex-col justify-center gap-12 px-24 md:px-56">
            {['w-2/3', 'w-full', 'w-5/6', 'w-full', 'w-3/4', 'w-full', 'w-1/2'].map((largura, i) => (
              <span key={i} className={cn('h-10 rounded-ds-full', largura, i === 3 ? 'bg-ds-fg-subtle' : 'bg-ds-border-strong')} />
            ))}
          </div>
          <div className="ds-vidro flex flex-col gap-4 rounded-ds-lg px-24 py-16 shadow-ds-2">
            <span className="text-ds-headline text-ds-fg">curriculo-nubank.pdf</span>
            <span className="text-ds-caption1 text-ds-fg-muted">Versão 3 · 92/100</span>
          </div>
        </div>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['blur-ds-sm', '8px', 'Desfoque leve em detalhes'],
            ['blur-ds-md', '20px', 'Vidro (backdrop)'],
            ['blur-ds-lg', '40px', 'Fundo desfocado atrás de uma folha'],
            ['blur-ds-aura', '80px', 'Mancha neutra bem sutil, em creme ou linha'],
          ].map(([classe, valor, uso]) => (
            <div key={classe} className="flex flex-col rounded-ds-md border border-ds-border p-16">
              <span className="text-ds-footnote text-ds-fg">{classe}</span>
              <span className="text-ds-caption1 text-ds-fg-muted">
                {valor} · {uso}
              </span>
            </div>
          ))}
        </div>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
<header className="ds-vidro rounded-ds-lg shadow-ds-2">…</header>
<div className="backdrop-blur-ds-md">…</div>
`}
        />
      </Secao>

      <Secao
        titulo="Grade fina"
        descricao="Fundo opcional: uma grade de 32px em traço fino, na cor da linha (token grade). Use em áreas de apresentação e estados vazios, de preferência dissolvida com uma máscara para não disputar com o conteúdo."
      >
        <div className="grid gap-16 md:grid-cols-2">
          {[
            { nome: 'Inteira', estilo: undefined },
            { nome: 'Dissolvida com máscara', estilo: mascara('center') },
          ].map((item) => (
            <div key={item.nome} className="flex flex-col gap-8">
              <div className="relative isolate flex h-240 items-center justify-center overflow-hidden rounded-ds-lg border border-ds-border bg-ds-bg">
                <div aria-hidden="true" style={item.estilo} className="ds-grade absolute inset-0 -z-10" />
                <div className="flex flex-col gap-2 rounded-ds-md border border-ds-border bg-ds-surface px-16 py-12 shadow-ds-2">
                  <span className="ds-rotulo">Aderência</span>
                  <span className="text-ds-title2 text-ds-fg">92/100</span>
                </div>
              </div>
              <span className="text-ds-footnote text-ds-fg-muted">{item.nome}</span>
            </div>
          ))}
        </div>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
<section className="relative isolate overflow-hidden bg-ds-bg">
  <div
    aria-hidden
    className="ds-grade absolute inset-0 -z-10"
    style={{ maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 80%)' }}
  />
  …
</section>
`}
        />
      </Secao>

      <Secao titulo="Camadas" descricao="A ordem do que fica por cima do quê. Use sempre a variável, nunca um número solto.">
        <div className="flex flex-col">
          {[...camadas].reverse().map((camada, i) => (
            <div
              key={camada.nome}
              style={{ marginLeft: i * 12 }}
              className="-mt-px flex items-center justify-between gap-16 rounded-ds-sm border border-ds-border bg-ds-surface px-16 py-10 shadow-ds-1"
            >
              <span className="text-ds-footnote text-ds-fg">z-(--ds-z-{camada.nome})</span>
              <span className="text-ds-footnote text-ds-fg-subtle">{camada.valor}</span>
            </div>
          ))}
        </div>
      </Secao>
    </>
  )
}

/* ---------- Movimento ---------- */

/** Desenha a curva de uma cubic-bezier num quadro de 100 × 100. */
function GraficoCurva({ pontos }: { pontos: readonly [number, number, number, number] }) {
  const [x1, y1, x2, y2] = pontos
  return (
    <svg viewBox="-6 -6 112 112" className="size-112 overflow-visible" fill="none" aria-hidden="true">
      <path d="M0 100H100V0" stroke="var(--ds-border)" strokeWidth="1" />
      <path d="M0 100 100 0" stroke="var(--ds-border)" strokeWidth="1" strokeDasharray="3 4" />
      <path
        d={`M0 100 C ${x1 * 100} ${100 - y1 * 100}, ${x2 * 100} ${100 - y2 * 100}, 100 0`}
        stroke="var(--ds-brand)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="0" cy="100" r="3" fill="var(--ds-brand)" />
      <circle cx="100" cy="0" r="3" fill="var(--ds-brand)" />
    </svg>
  )
}

function PaginaMovimento() {
  const reduzir = useReducedMotion()
  const [vez, setVez] = useState(0)
  const [lado, setLado] = useState(false)
  const repetir = () => {
    setVez((atual) => atual + 1)
    setLado((atual) => !atual)
  }

  const duracoes = [
    ['--ds-dur-1', duracao.instante, 'Hover, foco, cor'],
    ['--ds-dur-2', duracao.rapida, 'Controles, dicas'],
    ['--ds-dur-3', duracao.media, 'Menus, modais'],
    ['--ds-dur-4', duracao.lenta, 'Entradas de seção'],
    ['--ds-dur-5', duracao.cena, 'Medidores, cenas'],
  ] as const

  const curvas = [
    { nome: 'ease-ds', valor: curva, uso: 'Padrão. Sai rápido e assenta devagar.' },
    { nome: 'ease-ds-in-out', valor: curvaVaiEVolta, uso: 'Vai e volta: trocas no mesmo lugar, loops.' },
  ] as const

  const molas = [
    { nome: 'molaSuave', mola: molaSuave, uso: 'Chega sem passar do ponto. Entradas, painéis, medidores.' },
    { nome: 'molaBrincalhona', mola: molaBrincalhona, uso: 'Passa um pouco e volta. Toques, tags, controles que reagem.' },
  ]

  return (
    <>
      <div className="flex items-center justify-between gap-16 rounded-ds-md border border-ds-border bg-ds-bg-subtle px-16 py-12">
        <p className="text-ds-subheadline text-ds-fg-muted">
          {reduzir ? 'Movimento reduzido está ligado no seu sistema: as demonstrações ficam paradas.' : 'Toque em repetir para ver tudo de novo.'}
        </p>
        <Button size="sm" variant="tertiary" leftIcon={Refresh} onClick={repetir}>
          Repetir
        </Button>
      </div>

      <Secao titulo="Durações" descricao="Cinco passos. Quanto maior a distância ou a área que muda, maior a duração.">
        <div className="flex flex-col gap-12">
          {duracoes.map(([nome, segundos, uso]) => (
            <div key={nome} className="grid items-center gap-8 md:grid-cols-[200px_1fr] md:gap-24">
              <div className="flex flex-col">
                <span className="text-ds-footnote text-ds-fg">
                  {nome} · {segundos * 1000}ms
                </span>
                <span className="text-ds-caption1 text-ds-fg-muted">{uso}</span>
              </div>
              <div className="h-8 overflow-hidden rounded-ds-full bg-ds-bg-muted">
                <motion.div
                  key={vez}
                  initial={reduzir ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: segundos, ease: curva }}
                  className="h-full origin-left rounded-ds-full bg-ds-brand"
                />
              </div>
            </div>
          ))}
        </div>
      </Secao>

      <Secao titulo="Curvas" descricao="A curva padrão vale para quase tudo. A segunda é para o que vai e volta.">
        <div className="grid gap-16 md:grid-cols-2">
          {curvas.map((item) => (
            <div key={item.nome} className="flex flex-col gap-16 rounded-ds-lg border border-ds-border p-24">
              <div className="flex items-start gap-20">
                <GraficoCurva pontos={item.valor} />
                <div className="flex min-w-0 flex-col gap-4">
                  <span className="text-ds-footnote text-ds-fg">{item.nome}</span>
                  <span className="text-ds-caption2 text-ds-fg-subtle">cubic-bezier({item.valor.join(', ')})</span>
                  <span className="text-ds-subheadline text-ds-fg-muted">{item.uso}</span>
                </div>
              </div>
              <div className="rounded-ds-full bg-ds-bg-muted p-4">
                <motion.div
                  animate={reduzir ? undefined : { x: lado ? '100%' : '0%' }}
                  transition={{ duration: duracao.cena, ease: item.valor }}
                  className="w-1/2"
                >
                  <span className="block size-24 rounded-ds-full bg-ds-brand" />
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </Secao>

      <Secao titulo="Molas" descricao="Para o que responde a um gesto, mola em vez de tempo: a animação pode ser interrompida e retomada sem tranco.">
        <div className="grid gap-16 md:grid-cols-2">
          {molas.map((item) => (
            <div key={item.nome} className="flex flex-col gap-16 rounded-ds-lg border border-ds-border p-24">
              <div className="flex flex-col gap-4">
                <span className="text-ds-footnote text-ds-fg">{item.nome}</span>
                <span className="text-ds-subheadline text-ds-fg-muted">{item.uso}</span>
              </div>
              <div className="flex h-104 items-center justify-center rounded-ds-md bg-ds-bg-muted">
                <motion.button
                  type="button"
                  onClick={repetir}
                  aria-label={`Repetir ${item.nome}`}
                  animate={reduzir ? undefined : { rotate: lado ? 8 : -8, y: lado ? -6 : 6 }}
                  whileTap={reduzir ? undefined : { scale: 0.9 }}
                  transition={item.mola}
                  className="ds-foco cursor-pointer rounded-ds-md border border-ds-border bg-ds-surface px-16 py-10 text-ds-subheadline font-medium text-ds-fg shadow-ds-2"
                >
                  SQL
                </motion.button>
              </div>
            </div>
          ))}
        </div>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
import { molaBrincalhona, molaSuave, transicao } from '@/ds/tokens'

<motion.div whileTap={{ scale: 0.97 }} transition={molaBrincalhona} />
<motion.div animate={{ y: 0 }} transition={molaSuave} />
<motion.div animate={{ opacity: 1 }} transition={transicao(0.32)} />
`}
        />
      </Secao>

      <Secao titulo="Movimento reduzido" descricao="Quem pede menos movimento no sistema recebe a mesma informação, sem deslocamento.">
        <Regras
          pode={[
            'Trocar deslocamento, escala e rotação por um fade curto.',
            'Mostrar medidores e contagens direto no valor final.',
            'Manter mudanças de cor e de opacidade.',
          ]}
          naoPode={[
            'Loops contínuos: o brilho do esqueleto, o que flutua ou gira.',
            'Paralaxe, inclinação 3D e efeitos presos à rolagem.',
            'Esconder informação que só aparecia durante a animação.',
          ]}
        />
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
const reduzir = useReducedMotion()

<motion.div whileHover={reduzir ? undefined : { y: -4, rotate: -1 }} />
<span className="transition-transform motion-reduce:transform-none" />
`}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'visao-geral',
    titulo: 'Visão geral',
    grupo: 'Fundamentos',
    descricao: 'A direção Inverno: base creme e papel, tinta quente, quatro blocos de cor sólidos e tipografia só em Inter.',
    Conteudo: PaginaVisaoGeral,
  },
  {
    slug: 'cores',
    titulo: 'Cores',
    grupo: 'Fundamentos',
    descricao: 'A paleta Inverno: seis cores de base, quatro blocos sólidos e suas regras, a escala vinho, papéis e semânticas, em claro e escuro.',
    Conteudo: PaginaCores,
  },
  {
    slug: 'tipografia',
    titulo: 'Tipografia',
    grupo: 'Fundamentos',
    descricao: 'Só Inter, em duas escalas: marketing e interface. E a única exceção, a manuscrita para anotações.',
    Conteudo: PaginaTipografia,
  },
  {
    slug: 'espacamento',
    titulo: 'Espaçamento',
    grupo: 'Fundamentos',
    descricao: 'Escala em base 4 e o papel de cada faixa.',
    Conteudo: PaginaEspacamento,
  },
  {
    slug: 'raios',
    titulo: 'Raios',
    grupo: 'Fundamentos',
    descricao: 'Sete raios de canto, de 6px ao círculo completo.',
    Conteudo: PaginaRaios,
  },
  {
    slug: 'elevacao',
    titulo: 'Sombras, vidro e camadas',
    grupo: 'Fundamentos',
    descricao: 'Quatro níveis de sombra, o material de vidro, a grade fina e a ordem das camadas.',
    Conteudo: PaginaElevacao,
  },
  {
    slug: 'movimento',
    titulo: 'Movimento',
    grupo: 'Fundamentos',
    descricao: 'Durações, curvas, as duas molas e as regras de movimento reduzido.',
    Conteudo: PaginaMovimento,
  },
]
