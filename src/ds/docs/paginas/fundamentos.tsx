import { motion, useReducedMotion } from 'framer-motion'
import { Refresh } from 'iconsax-react'
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../../lib/cn'
import { Button } from '../../components/Button'
import { useTema } from '../../tema'
import { curva, curvaVaiEVolta, duracao, molaBrincalhona, molaSuave } from '../../tokens/motion'
import {
  camadas,
  espacos,
  espectro,
  indigo,
  neutros,
  papeis,
  raios,
  semanticas,
  tiposInterface,
  tiposMarketing,
  type EstiloTexto,
} from '../../tokens/valores'
import { Codigo, Exemplo, Regras, Secao } from '../blocos'
import type { PaginaDoc } from '../tipos'

/* ---------- Visão geral ---------- */

const MONO_SVG: CSSProperties = { fontFamily: 'var(--font-ds-mono)', fontSize: 8, letterSpacing: '0.04em' }

/** Dissolve um fundo (a grade, por exemplo) a partir de um canto, para ele não disputar com o conteúdo. */
function mascara(origem: string): CSSProperties {
  const imagem = `radial-gradient(ellipse at ${origem}, black 20%, transparent 80%)`
  return { maskImage: imagem, WebkitMaskImage: imagem }
}

/** Régua de 0 a 100 com marcações em mono e a leitura da nota no espectro. */
function ReguaNota({ nota }: { nota: number }) {
  const marcas = Array.from({ length: 51 }, (_, i) => i * 2)
  return (
    <div role="img" aria-label={`Régua de aderência marcando ${nota} de 100`} className="flex flex-col gap-6">
      <div className="relative h-2 rounded-ds-full bg-ds-bg-muted">
        <span style={{ width: `${nota}%` }} className="absolute inset-y-0 left-0 rounded-ds-full bg-ds-espectro" />
      </div>
      <div className="flex h-12 items-start justify-between">
        {marcas.map((marca) => (
          <span key={marca} className={cn('w-px', marca % 10 === 0 ? 'h-12 bg-ds-fg-subtle' : 'h-6 bg-ds-border-strong')} />
        ))}
      </div>
      <div className="relative h-16 font-ds-mono text-ds-caption2 text-ds-fg-subtle">
        {[0, 20, 40, 60, 80, 100].map((numero) => (
          <span
            key={numero}
            style={numero === 100 ? { right: 0 } : { left: `${numero}%` }}
            className={cn('absolute top-0', numero > 0 && numero < 100 && '-translate-x-1/2')}
          >
            {numero}
          </span>
        ))}
      </div>
    </div>
  )
}

function PaginaVisaoGeral() {
  const idFeixe = useId()
  const pecas: Array<{ titulo: string; texto: string; desenho: ReactNode }> = [
    {
      titulo: 'Régua',
      texto: 'A aderência é uma medida. A régua vai de 0 a 100, com marcações em mono e um cursor no valor lido.',
      desenho: (
        <svg viewBox="0 0 120 56" className="h-56 text-ds-fg-subtle" fill="none" aria-hidden="true">
          {Array.from({ length: 23 }, (_, i) => (
            <path key={i} d={`M${5 + i * 5} 20v${i % 5 === 0 ? 12 : 6}`} stroke="currentColor" strokeWidth="1" />
          ))}
          <text x="5" y="46" fill="currentColor" style={MONO_SVG}>0</text>
          <text x="52" y="46" fill="currentColor" style={MONO_SVG}>50</text>
          <text x="101" y="46" fill="currentColor" style={MONO_SVG}>100</text>
          <path d="M95 10v26" stroke="var(--ds-fg)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M92 8h6l-3 4-3-4Z" fill="var(--ds-fg)" />
        </svg>
      ),
    },
    {
      titulo: 'Grade',
      texto: 'Uma grade fina de 32px organiza fundos e alinhamentos. Aparece dissolvida, nunca como cenário.',
      desenho: (
        <svg viewBox="0 0 120 56" className="h-56 text-ds-border-strong" fill="none" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`v${i}`} d={`M${4 + i * 14} 0v56`} stroke="currentColor" strokeWidth="1" />
          ))}
          {Array.from({ length: 4 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${7 + i * 14}h120`} stroke="currentColor" strokeWidth="1" />
          ))}
          <rect x="32" y="7" width="42" height="28" rx="3" fill="var(--ds-surface)" stroke="var(--ds-fg)" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      titulo: 'Feixe de leitura',
      texto: 'Enquanto a análise roda, um feixe percorre o currículo. É um dos poucos lugares onde o espectro aparece.',
      desenho: (
        <svg viewBox="0 0 120 56" className="h-56 text-ds-border-strong" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={idFeixe} gradientUnits="userSpaceOnUse" x1="2" y1="0" x2="118" y2="0">
              <stop offset="0" stopColor="var(--ds-espectro-ciano)" />
              <stop offset="0.25" stopColor="var(--ds-espectro-azul)" />
              <stop offset="0.5" stopColor="var(--ds-espectro-violeta)" />
              <stop offset="0.75" stopColor="var(--ds-espectro-rosa)" />
              <stop offset="1" stopColor="var(--ds-espectro-laranja)" />
            </linearGradient>
          </defs>
          {[
            [8, 84],
            [18, 104],
            [38, 96],
            [48, 60],
          ].map(([y, largura]) => (
            <path key={y} d={`M8 ${y}h${largura}`} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          ))}
          <path d="M2 28h116" stroke={`url(#${idFeixe})`} strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      titulo: 'Mono para dados',
      texto: 'Números, IDs, contadores e rótulos de seção usam Geist Mono. O que é dado se distingue do que é texto.',
      desenho: (
        <div aria-hidden="true" className="flex h-56 flex-col justify-center gap-4">
          <span className="font-ds-mono text-ds-title2 text-ds-fg">92/100</span>
          <span className="ds-rotulo">CV-0427 · v3</span>
        </div>
      ),
    },
  ]

  return (
    <>
      <div className="relative isolate overflow-hidden rounded-ds-xl border border-ds-border bg-ds-surface px-24 py-48 md:px-56 md:py-72">
        <div aria-hidden="true" style={mascara('top right')} className="ds-grade pointer-events-none absolute inset-0 -z-10" />
        <p className="ds-rotulo">Design system Fitcheck · direção Tech</p>
        <h2 className="mt-12 text-ds-h4 text-ds-fg md:text-ds-h1">
          O currículo, <span className="ds-destaque">sob medida</span> para a vaga.
        </h2>
        <p className="mt-16 max-w-ds-prosa text-ds-body text-ds-fg-muted">
          O Fitcheck mede o quanto um currículo atende a uma vaga e ajusta o que falta. A base é neutra e precisa: cinzas frios, bordas finas e
          muito respiro. A cor só aparece onde o Fitcheck age, e medida e ajuste são ditos com linguagem técnica: régua, grade, feixe de
          leitura e mono para dados.
        </p>
        <div className="mt-40 max-w-ds-prosa">
          <ReguaNota nota={92} />
        </div>
      </div>

      <Secao titulo="Quatro recursos" descricao="É com eles que a interface fala de medida e de ajuste. São detalhes de precisão, nunca decoração.">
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
            ['Base neutra', 'Cinzas frios, superfícies brancas e bordas de 1px. O índigo fica para ações e foco.'],
            ['Cor só onde o Fitcheck age', 'O espectro marca análise, interação e dados. Fora desses momentos, a tela é neutra.'],
            ['Dado é dado', 'Número, ID e metadado em mono, com algarismos tabulares. Texto corrido em Inter.'],
            ['Movimento com motivo', 'Mola e precisão para responder a um gesto. Nada se mexe sem explicar algo, e tudo para com movimento reduzido.'],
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
    <p className="ds-rotulo">CV-0427 · v3</p>
    <h1 className="text-ds-h1">
      Seu currículo, <span className="ds-destaque">sob medida</span>
    </h1>
    <Button variant="primary">Analisar grátis</Button>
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
function Amostra({ token, rotulo }: { token: string; rotulo?: string }) {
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
        <span className="truncate font-ds-mono text-ds-caption2 text-ds-fg-subtle">{valor.startsWith('#') ? valor : variavel}</span>
      </span>
    </button>
  )
}

function Paleta({ children, colunas = 'grid-cols-3 sm:grid-cols-5 lg:grid-cols-9' }: { children: ReactNode; colunas?: string }) {
  return <div className={cn('grid gap-12', colunas)}>{children}</div>
}

/** Anel de nota: o traço da medida usa o gradiente do espectro. */
function AnelNota({ nota }: { nota: number }) {
  const id = useId()
  const raio = 34
  const volta = 2 * Math.PI * raio
  return (
    <div role="img" aria-label={`Nota ${nota} de 100`} className="relative size-88">
      <svg viewBox="0 0 80 80" className="size-full -rotate-90" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--ds-espectro-ciano)" />
            <stop offset="0.25" stopColor="var(--ds-espectro-azul)" />
            <stop offset="0.5" stopColor="var(--ds-espectro-violeta)" />
            <stop offset="0.75" stopColor="var(--ds-espectro-rosa)" />
            <stop offset="1" stopColor="var(--ds-espectro-laranja)" />
          </linearGradient>
        </defs>
        <circle cx="40" cy="40" r={raio} stroke="var(--ds-bg-muted)" strokeWidth="6" />
        <circle
          cx="40"
          cy="40"
          r={raio}
          stroke={`url(#${id})`}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${(volta * nota) / 100} ${volta}`}
        />
      </svg>
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center font-ds-mono text-ds-title2 text-ds-fg">
        {nota}
      </span>
    </div>
  )
}

function UsoEspectro({ classe, legenda, children }: { classe: string; legenda: string; children: ReactNode }) {
  return (
    <div className="flex flex-col rounded-ds-lg border border-ds-border bg-ds-surface">
      <div className="flex min-h-144 flex-1 items-center justify-center p-20">{children}</div>
      <div className="flex flex-col gap-2 border-t border-ds-border px-16 py-12">
        <span className="font-ds-mono text-ds-footnote text-ds-fg">{classe}</span>
        <span className="text-ds-caption1 text-ds-fg-muted">{legenda}</span>
      </div>
    </div>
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
        titulo="Neutros"
        descricao="Onze cinzas frios, de 0 a 950. São a base de quase toda a interface. Clique em qualquer amostra para copiar a variável."
      >
        <Paleta colunas="grid-cols-3 sm:grid-cols-6 lg:grid-cols-11">
          {neutros.map((cor) => (
            <Amostra key={cor.nome} token={cor.nome} />
          ))}
        </Paleta>
      </Secao>

      <Secao titulo="Marca: índigo" descricao="Escala de 50 a 900 a partir do índigo 500. Só em ações e foco: botões, links, controles marcados e o anel de foco.">
        <Paleta colunas="grid-cols-3 sm:grid-cols-5 lg:grid-cols-10">
          {indigo.map((cor) => (
            <Amostra key={cor.nome} token={cor.nome} />
          ))}
        </Paleta>
      </Secao>

      <Secao
        titulo="Espectro"
        descricao="Cinco cores em gradiente, do ciano ao laranja. É a assinatura dos momentos em que o Fitcheck age: análise, interação e dados. Funciona porque é raro. No tema escuro, as cinco ficam mais luminosas."
      >
        <div className="flex flex-col gap-12">
          <div className="h-56 rounded-ds-md bg-ds-espectro" />
          <Paleta colunas="grid-cols-5">
            {espectro.map((cor) => (
              <Amostra key={cor} token={`espectro-${cor}`} rotulo={cor} />
            ))}
          </Paleta>
        </div>

        <div className="grid gap-16 sm:grid-cols-2 xl:grid-cols-4">
          <UsoEspectro classe="Anel de nota" legenda="O traço da medida. Gradiente em SVG com as cinco variáveis.">
            <AnelNota nota={92} />
          </UsoEspectro>
          <UsoEspectro classe=".ds-espectro-borda" legenda="Borda de 1px para o que o Fitcheck sugeriu ou adicionou.">
            <div className="flex flex-col items-center gap-12">
              <span className="ds-espectro-borda rounded-ds-full px-12 py-4 text-ds-footnote font-medium text-ds-fg">Figma</span>
              <div className="ds-espectro-borda rounded-ds-md px-16 py-10">
                <p className="ds-rotulo">Sugestão do Fitcheck</p>
                <p className="text-ds-footnote text-ds-fg">Citar o resultado do projeto</p>
              </div>
            </div>
          </UsoEspectro>
          <UsoEspectro classe=".ds-espectro-trecho" legenda="Fundo bem suave para marcar o trecho reescrito.">
            <p className="text-ds-subheadline text-ds-fg-secondary">
              Liderei o redesenho do onboarding, <span className="ds-espectro-trecho px-2">reduzindo o abandono em 18% em três meses</span>.
            </p>
          </UsoEspectro>
          <UsoEspectro classe=".ds-espectro-texto" legenda="Um dado curto em destaque ou uma palavra de título.">
            <div className="flex flex-col items-center gap-4">
              <span className="ds-espectro-texto font-ds-mono text-ds-large-title font-semibold">+12 pts</span>
              <span className="ds-rotulo">Depois do ajuste</span>
            </div>
          </UsoEspectro>
        </div>

        <Regras
          pode={[
            'Anel de nota.',
            'Bordas animadas, em um elemento de destaque.',
            'Trechos reescritos.',
            'Tags adicionadas pelo Fitcheck.',
            'Feixe de leitura durante a análise.',
            'Brilho que segue o cursor.',
            'Foco de destaque.',
          ]}
          naoPode={[
            'Fundos grandes: seções, cards inteiros, cabeçalhos.',
            'Texto corrido. O gradiente só vale para um dado ou uma palavra.',
            'Botões comuns. Ação é índigo.',
            'Ícones de navegação.',
            'Mais de um elemento girando por tela.',
          ]}
        />

        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
<div className="h-2 rounded-ds-full bg-ds-espectro" />
<div className="ds-espectro-borda rounded-ds-md">Sugestão do Fitcheck</div>
<div className="ds-espectro-borda-viva rounded-ds-md">Analisando…</div>
<span className="ds-espectro-trecho">reduzindo o abandono em 18%</span>
<span className="ds-espectro-texto font-ds-mono">+12 pts</span>

<linearGradient id="nota">
  <stop offset="0" stopColor="var(--ds-espectro-ciano)" />
  <stop offset="1" stopColor="var(--ds-espectro-laranja)" />
</linearGradient>
`}
        />
      </Secao>

      <Secao
        titulo="Semânticas"
        descricao="Na análise, a cor diz o estado de cada requisito: tem é verde, parcial é âmbar, erro é vermelho. Azul fica para informação neutra. Cada uma tem fundo, texto, borda e uma versão sólida, e o texto sobre o fundo passa em AA nos dois temas."
      >
        <div className="flex flex-wrap gap-8">
          <span className="rounded-ds-full bg-ds-success-solid px-12 py-4 text-ds-footnote font-medium text-ds-on-success">Tem</span>
          <span className="rounded-ds-full bg-ds-warning-solid px-12 py-4 text-ds-footnote font-medium text-ds-on-warning">Parcial</span>
          <span className="rounded-ds-full bg-ds-danger-solid px-12 py-4 text-ds-footnote font-medium text-ds-on-brand">Erro</span>
          <span className="rounded-ds-full bg-ds-info-solid px-12 py-4 text-ds-footnote font-medium text-ds-on-brand">Informação</span>
        </div>
        <p className="max-w-ds-prosa text-ds-footnote text-ds-fg-muted">
          Sobre o sólido verde e o âmbar o texto é escuro (<code className="font-ds-mono">text-ds-on-success</code>,{' '}
          <code className="font-ds-mono">text-ds-on-warning</code>). Sobre o vermelho e o azul, branco.
        </p>
        <div className="grid gap-16 sm:grid-cols-2">
          {semanticas.map((nome) => (
            <div key={nome} className="flex flex-col gap-12">
              <div
                style={{ backgroundColor: `var(--ds-${nome}-bg)`, color: `var(--ds-${nome}-fg)`, borderColor: `var(--ds-${nome}-border)` }}
                className="flex items-baseline justify-between gap-12 rounded-ds-md border px-16 py-12 text-ds-subheadline font-medium"
              >
                <span>{EXEMPLO_SEMANTICA[nome].texto}</span>
                <span className="shrink-0 font-ds-mono text-ds-caption2 uppercase">{EXEMPLO_SEMANTICA[nome].papel}</span>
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

      <Secao titulo="Papéis" descricao="Nos componentes, use os papéis e não as escalas: são eles que trocam de valor no tema escuro.">
        <Paleta colunas="grid-cols-2 sm:grid-cols-4 lg:grid-cols-6">
          {papeis.map((papel) => (
            <Amostra key={papel} token={papel} />
          ))}
        </Paleta>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
<div className="border border-ds-border bg-ds-surface text-ds-fg">
  <p className="text-ds-fg-muted">Aderência</p>
  <a className="text-ds-brand-fg">Ver detalhes</a>
</div>
`}
        />
      </Secao>
    </>
  )
}

/* ---------- Tipografia ---------- */

function LinhaTipo({ estilo, amostra, empilhada = false }: { estilo: EstiloTexto; amostra: ReactNode; empilhada?: boolean }) {
  return (
    <div className={cn('grid gap-8 border-t border-ds-border py-20', empilhada ? 'gap-16' : 'md:grid-cols-[200px_1fr] md:gap-24')}>
      <div className="flex flex-col gap-2">
        <span className="font-ds-mono text-ds-footnote text-ds-fg">text-ds-{estilo.nome}</span>
        <span className="font-ds-mono text-ds-caption2 text-ds-fg-subtle">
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

  const mono: Array<{ uso: string; classe: string; amostra: ReactNode }> = [
    { uso: 'Números', classe: 'font-ds-mono text-ds-title1', amostra: <span className="font-ds-mono text-ds-title1 text-ds-fg">92/100</span> },
    { uso: 'IDs', classe: 'font-ds-mono text-ds-footnote', amostra: <span className="font-ds-mono text-ds-footnote text-ds-fg">CV-0427 · v3</span> },
    { uso: 'Rótulos de seção', classe: 'ds-rotulo', amostra: <span className="ds-rotulo">Experiência · 3 ajustes</span> },
    {
      uso: 'Metadados',
      classe: 'font-ds-mono text-ds-caption1',
      amostra: <span className="font-ds-mono text-ds-caption1 text-ds-fg-muted">Atualizado há 2 min</span>,
    },
  ]

  return (
    <>
      <Secao
        titulo="Famílias"
        descricao="Duas famílias, cada uma com um papel. Inter para texto e interface. Geist Mono para tudo que é dado: números, IDs, metadados, rótulos de seção em caixa alta, contadores e código."
      >
        <div className="grid gap-16 md:grid-cols-2">
          <div className="flex flex-col gap-12 rounded-ds-lg border border-ds-border bg-ds-surface p-24">
            <p className="text-ds-h2 text-ds-fg">Aa</p>
            <p className="text-ds-headline text-ds-fg">Inter</p>
            <p className="text-ds-subheadline text-ds-fg-muted">Títulos, corpo e interface. Pesos 400, 500 e 600.</p>
            <code className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">font-ds-sans</code>
          </div>
          <div className="flex flex-col gap-12 rounded-ds-lg border border-ds-border bg-ds-surface p-24">
            <p className="font-ds-mono text-ds-h2 font-medium text-ds-fg">Aa 01</p>
            <p className="text-ds-headline text-ds-fg">Geist Mono</p>
            <p className="text-ds-subheadline text-ds-fg-muted">Dados e código. Pesos 400, 500 e 600. Largura fixa: os valores não pulam quando mudam.</p>
            <code className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">font-ds-mono</code>
          </div>
        </div>
      </Secao>

      <Secao titulo="Mono em uso" descricao="Se é medido, contado ou identificado, é mono. A classe ds-rotulo já traz tamanho, caixa alta e espaçamento.">
        <div className="rounded-ds-lg border border-ds-border bg-ds-surface px-24">
          {mono.map((linha) => (
            <div key={linha.uso} className="grid items-center gap-4 border-t border-ds-border py-16 first:border-t-0 md:grid-cols-[200px_1fr_auto] md:gap-24">
              <span className="text-ds-subheadline text-ds-fg-muted">{linha.uso}</span>
              <span className="min-w-0">{linha.amostra}</span>
              <code className="font-ds-mono text-ds-caption2 text-ds-fg-subtle">{linha.classe}</code>
            </div>
          ))}
        </div>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-border"
          codigo={`
<span className="font-ds-mono text-ds-title1">92/100</span>
<span className="font-ds-mono text-ds-footnote">CV-0427 · v3</span>
<p className="ds-rotulo">Experiência · 3 ajustes</p>
<span className="font-ds-mono text-ds-caption1 text-ds-fg-muted">Atualizado há 2 min</span>
`}
        />
      </Secao>

      <Secao
        titulo="Destaque em título"
        descricao="A palavra que carrega a ideia do título recebe o gradiente do espectro com a classe ds-destaque. Uma ou duas palavras, um título por tela, nunca em texto corrido."
      >
        <Exemplo
          codigo={`
<h1 className="text-ds-h1">
  Do genérico ao <span className="ds-destaque">feito para a vaga</span>
</h1>
`}
        >
          <p className="text-center text-ds-h4 text-ds-fg md:text-ds-h1">
            Do genérico ao <span className="ds-destaque">feito para a vaga</span>
          </p>
        </Exemplo>
      </Secao>

      <Secao
        titulo="Display de impacto"
        descricao="Dois estilos para títulos que ocupam a tela: crescem com a largura da janela até 160px e 112px, com entrelinha de 0.92 e espaçamento de -0.045em. Um por página, com poucas palavras."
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

      <Secao titulo="Marketing" descricao="Escala das páginas de apresentação. Quanto maior o texto, mais apertado o espaçamento entre letras.">
        <div>
          {marketing.map((estilo) => (
            <LinhaTipo key={estilo.nome} estilo={estilo} amostra={<p className={CLASSE_TIPO[estilo.nome]}>{FRASE_MARKETING[estilo.nome]}</p>} />
          ))}
        </div>
      </Secao>

      <Secao titulo="Interface" descricao="Escala do produto, a mesma lógica dos estilos de texto da Apple. O corpo é 17/25.">
        <div>
          {tiposInterface.map((estilo) => (
            <LinhaTipo key={estilo.nome} estilo={estilo} amostra={<p className={cn(CLASSE_TIPO[estilo.nome], 'max-w-ds-prosa')}>{FRASE_INTERFACE[estilo.nome]}</p>} />
          ))}
        </div>
      </Secao>

      <Secao titulo="Números" descricao="Número de destaque é mono: algarismos de largura fixa, que não pulam quando o valor muda. Dentro de uma frase em Inter, os algarismos já são tabulares.">
        <Exemplo
          codigo={`
<span className="font-ds-mono text-ds-h2">92</span>
<span className="font-ds-mono text-ds-h2 text-ds-fg-subtle">/100</span>
`}
        >
          <div className="flex flex-wrap items-baseline justify-center gap-x-32 gap-y-12 font-ds-mono text-ds-h4 text-ds-fg md:text-ds-h2">
            <span>
              92<span className="text-ds-fg-subtle">/100</span>
            </span>
            <span>+12</span>
            <span>3/8</span>
            <span className="text-ds-fg-subtle">00:10</span>
          </div>
        </Exemplo>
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
              <span className="font-ds-mono text-ds-footnote text-ds-fg">{valor}</span>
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
              <span className="w-72 shrink-0 font-ds-mono text-ds-footnote text-ds-brand-fg">{faixa}</span>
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
              <span className="font-ds-mono text-ds-footnote text-ds-fg">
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
              <span className="font-ds-mono text-ds-footnote text-ds-fg">{classe}</span>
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
            <span className="font-ds-mono text-ds-caption1 text-ds-fg-muted">CV-0427 · v3 · 92/100</span>
          </div>
        </div>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['blur-ds-sm', '8px', 'Brilhos pequenos'],
            ['blur-ds-md', '20px', 'Vidro (backdrop)'],
            ['blur-ds-lg', '40px', 'Brilho que segue o cursor'],
            ['blur-ds-aura', '80px', 'Halo amplo atrás de um destaque'],
          ].map(([classe, valor, uso]) => (
            <div key={classe} className="flex flex-col rounded-ds-md border border-ds-border p-16">
              <span className="font-ds-mono text-ds-footnote text-ds-fg">{classe}</span>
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
        titulo="Grade técnica"
        descricao="Fundo opcional: uma grade fina de 32px, na cor do token grade. Use em áreas de apresentação e estados vazios, de preferência dissolvida com uma máscara para não disputar com o conteúdo."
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
                  <span className="font-ds-mono text-ds-title2 text-ds-fg">92/100</span>
                </div>
              </div>
              <span className="font-ds-mono text-ds-footnote text-ds-fg-muted">{item.nome}</span>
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
              <span className="font-ds-mono text-ds-footnote text-ds-fg">z-(--ds-z-{camada.nome})</span>
              <span className="font-ds-mono text-ds-footnote text-ds-fg-subtle">{camada.valor}</span>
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
                <span className="font-ds-mono text-ds-footnote text-ds-fg">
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
                  <span className="font-ds-mono text-ds-footnote text-ds-fg">{item.nome}</span>
                  <span className="font-ds-mono text-ds-caption2 text-ds-fg-subtle">cubic-bezier({item.valor.join(', ')})</span>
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
                <span className="font-ds-mono text-ds-footnote text-ds-fg">{item.nome}</span>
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
            'Loops contínuos: a borda viva do espectro, o feixe de leitura, o que flutua ou gira.',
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
    descricao: 'A direção Tech: base neutra, cor só onde o Fitcheck age, e como ligar o design system numa tela.',
    Conteudo: PaginaVisaoGeral,
  },
  {
    slug: 'cores',
    titulo: 'Cores',
    grupo: 'Fundamentos',
    descricao: 'Neutros frios, índigo da marca, o espectro e suas regras, semânticas e papéis, em claro e escuro.',
    Conteudo: PaginaCores,
  },
  {
    slug: 'tipografia',
    titulo: 'Tipografia',
    grupo: 'Fundamentos',
    descricao: 'Inter para texto, Geist Mono para dados e duas escalas: marketing e interface.',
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
    descricao: 'Quatro níveis de sombra, o material de vidro, a grade técnica e a ordem das camadas.',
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
