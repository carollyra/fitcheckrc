import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Refresh } from 'iconsax-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../../lib/cn'
import { Button } from '../../components/Button'
import { useTema } from '../../tema'
import { curva, curvaVaiEVolta, duracao, molaBrincalhona, molaSuave } from '../../tokens/motion'
import {
  camadas,
  espacos,
  indigo,
  neutros,
  papeis,
  pasteis,
  raios,
  semanticas,
  tiposInterface,
  tiposMarketing,
  type EstiloTexto,
} from '../../tokens/valores'
import { Codigo, Exemplo, Regras, Secao } from '../blocos'
import type { PaginaDoc } from '../tipos'

/* ---------- Visão geral ---------- */

function PaginaVisaoGeral() {
  const pecas: Array<{ titulo: string; texto: string; desenho: ReactNode }> = [
    {
      titulo: 'Etiqueta',
      texto: 'Palavras-chave da vaga viram etiquetas de roupa, com furinho e cordão. Acendem quando o currículo veste a vaga.',
      desenho: (
        <svg viewBox="0 0 120 56" className="h-56 text-ds-brand" fill="none" aria-hidden="true">
          <path d="M18 8h84a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H18L4 28 18 8Z" fill="var(--ds-brand-subtle)" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="28" r="4" stroke="currentColor" strokeWidth="1.5" />
          <path d="M40 28h52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="1 6" />
        </svg>
      ),
    },
    {
      titulo: 'Fita métrica',
      texto: 'A aderência é uma medida. O medidor mostra de 0 a 100 o quanto o currículo serve na vaga.',
      desenho: (
        <svg viewBox="0 0 120 56" className="h-56 text-ds-fg" fill="none" aria-hidden="true">
          <rect x="2" y="16" width="116" height="24" rx="6" fill="var(--ds-manteiga)" stroke="currentColor" strokeWidth="1.5" />
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} d={`M${10 + i * 7} 16v${i % 5 === 0 ? 12 : 7}`} stroke="currentColor" strokeWidth="1.5" />
          ))}
          <path d="M66 8v40" stroke="var(--ds-brand)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      titulo: 'Costura',
      texto: 'Divisores e conectores são linhas de pesponto tracejadas. Ligam o que mudou ao lugar onde mudou.',
      desenho: (
        <svg viewBox="0 0 120 56" className="h-56 text-ds-fg-muted" fill="none" aria-hidden="true">
          <path d="M6 44C30 44 34 12 60 12s30 32 54 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="6 5" />
          <circle cx="6" cy="44" r="3" fill="var(--ds-brand)" />
          <circle cx="114" cy="44" r="3" fill="var(--ds-brand)" />
        </svg>
      ),
    },
  ]

  return (
    <>
      <div className="relative isolate overflow-hidden rounded-ds-xl border border-ds-border bg-ds-bg-subtle px-24 py-56 md:px-56 md:py-80">
        <div aria-hidden="true" className="pointer-events-none absolute -top-80 -right-80 -z-10 size-240 rounded-ds-full bg-ds-lilas opacity-70 blur-ds-aura" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-104 -left-80 -z-10 size-240 rounded-ds-full bg-ds-pessego opacity-60 blur-ds-aura" />
        <p className="text-ds-eyebrow text-ds-fg-muted">Design system Fitcheck</p>
        <h2 className="mt-12 text-ds-h4 text-ds-fg md:text-ds-h1">
          O currículo, <span className="ds-destaque">sob medida</span> para a vaga.
        </h2>
        <p className="mt-16 max-w-ds-prosa text-ds-body text-ds-fg-muted">
          O Fitcheck é o provador do currículo: ajusta o que você já tem ao que a vaga pede, como uma roupa feita sob medida. A base é clara,
          precisa e com muito respiro. O conceito aparece em três detalhes, sempre discretos.
        </p>
      </div>

      <Secao titulo="Três metáforas" descricao="São tempero, não cenário. Se a tela ficar parecendo um ateliê, tiramos uma.">
        <div className="grid gap-16 md:grid-cols-3">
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
            ['Clareza antes de charme', 'Texto legível, hierarquia óbvia e uma ação principal por tela.'],
            ['Respiro', 'Espaços generosos em base 4. Na dúvida, mais espaço e menos borda.'],
            ['Movimento com motivo', 'Mola suave para chegar, mola brincalhona para reagir ao toque. Nada se mexe sem explicar algo.'],
            ['Humor contido', 'Uma etiqueta que balança, um botão que afunda. Sempre desligado com movimento reduzido.'],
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
    <h1 className="text-ds-h1">
      Seu currículo, <span className="ds-destaque">sob medida</span>
    </h1>
    <Button variant="accent">Analisar grátis</Button>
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
function Amostra({ token, rotulo, alta = false }: { token: string; rotulo?: string; alta?: boolean }) {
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
        className={cn(
          'block w-full rounded-ds-md border border-ds-border transition-transform duration-200 ease-ds group-hover:-translate-y-2 group-active:translate-y-0 motion-reduce:transform-none',
          alta ? 'h-96' : 'h-56',
        )}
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

function PaginaCores() {
  return (
    <>
      <Secao titulo="Neutros" descricao="A escala de cinzas da interface. Clique em qualquer amostra para copiar a variável.">
        <Paleta>
          {neutros.map((cor) => (
            <Amostra key={cor.nome} token={cor.nome} />
          ))}
        </Paleta>
      </Secao>

      <Secao titulo="Marca: índigo" descricao="Escala de 50 a 900 a partir do índigo 500. É a cor das ações, do foco e das etiquetas acesas.">
        <Paleta colunas="grid-cols-3 sm:grid-cols-5 lg:grid-cols-10">
          {indigo.map((cor) => (
            <Amostra key={cor.nome} token={cor.nome} />
          ))}
        </Paleta>
      </Secao>

      <Secao
        titulo="Acento: linha"
        descricao="Um único acento vibrante, a cor de uma linha de costura que salta do tecido. Funciona porque é raro: no máximo um por tela."
      >
        <div className="grid gap-16 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-24 rounded-ds-lg bg-ds-linha p-24 text-ds-on-linha">
            <p className="font-ds-mono text-ds-footnote">--ds-linha · #D4FF3A</p>
            <p className="text-ds-h5">
              Texto sempre escuro por cima. <span className="ds-destaque">Nunca</span> branco.
            </p>
          </div>
          <div className="flex flex-col items-start justify-center gap-16 rounded-ds-lg border border-ds-border bg-ds-surface p-24">
            <Button variant="accent" size="lg" rightIcon={ArrowRight}>
              Analisar meu currículo
            </Button>
            <p className="text-ds-subheadline text-ds-fg-muted">
              Uso típico: o CTA principal da página.{' '}
              <span className="bg-ds-linha px-4 text-ds-on-linha">Ou um grifo pontual</span> num número ou palavra que precisa saltar.
            </p>
          </div>
        </div>
        <Paleta colunas="grid-cols-3 sm:grid-cols-4">
          <Amostra token="linha" />
          <Amostra token="linha-hover" />
          <Amostra token="linha-pressed" />
          <Amostra token="on-linha" />
        </Paleta>
        <Regras
          pode={[
            'O CTA principal de uma página ou seção, uma vez só.',
            'Grifo de um número ou de uma palavra de destaque, como um marca-texto.',
            'Um detalhe pequeno de ilustração: um ponto de linha, um alinhavo.',
            'Sempre com texto gray-900 por cima (contraste de 15:1).',
          ]}
          naoPode={[
            'Texto na cor linha sobre fundo claro: não tem contraste.',
            'Fundos de seção, cards inteiros ou grandes áreas.',
            'Mais de um elemento linha visível ao mesmo tempo.',
            'Estados de sucesso, alerta ou erro: para isso existem as semânticas.',
            'Ao lado de outro botão primário índigo disputando atenção.',
          ]}
        />
      </Secao>

      <Secao titulo="Pastéis" descricao="Para auras de fundo e ilustrações. No tema escuro viram versões profundas da mesma cor.">
        <Paleta colunas="grid-cols-2 sm:grid-cols-5">
          {pasteis.map((cor) => (
            <Amostra key={cor} token={cor} alta />
          ))}
        </Paleta>
      </Secao>

      <Secao titulo="Semânticas" descricao="Cada uma tem fundo, texto, borda e uma versão sólida. O texto sobre o fundo passa em AA nos dois temas.">
        <div className="grid gap-16 sm:grid-cols-2">
          {semanticas.map((nome) => (
            <div key={nome} className="flex flex-col gap-12">
              <div
                style={{ backgroundColor: `var(--ds-${nome}-bg)`, color: `var(--ds-${nome}-fg)`, borderColor: `var(--ds-${nome}-border)` }}
                className="rounded-ds-md border px-16 py-12 text-ds-subheadline font-medium"
              >
                {{ success: 'Currículo aprovado na triagem', warning: 'Faltam 2 palavras-chave', danger: 'Não foi possível ler o PDF', info: 'Análise leva cerca de 10 segundos' }[nome]}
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
  'display-lg': 'Veste a vaga',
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
  title1: 'Aderência de 86 em 100',
  title2: 'Pontos a melhorar',
  title3: 'Palavras-chave da vaga',
  headline: 'Product Designer Pleno · Nubank',
  body: 'O Fitcheck compara seu currículo com a vaga e mostra exatamente o que ajustar, sem inventar nada sobre você.',
  callout: 'Cole a vaga, anexe seu currículo e receba a análise em 10 segundos.',
  subheadline: 'Dados pessoais removidos antes do envio.',
  footnote: 'Atualizado há 2 minutos · 3 análises grátis por dia',
  caption1: 'curriculo-ana-souza.pdf · 182 KB',
  caption2: 'TRIAGEM AUTOMÁTICA',
}

function PaginaTipografia() {
  const impacto = tiposMarketing.slice(0, 2)
  const marketing = tiposMarketing.slice(2)

  return (
    <>
      <Secao
        titulo="Famílias"
        descricao="Inter para tudo. Instrument Serif Italic entra só em uma ou duas palavras de destaque dentro de um título, nunca em texto corrido nem na interface."
      >
        <div className="grid gap-16 md:grid-cols-2">
          <div className="flex flex-col gap-12 rounded-ds-lg border border-ds-border p-24">
            <p className="text-ds-h2 text-ds-fg">Aa</p>
            <p className="text-ds-headline text-ds-fg">Inter</p>
            <p className="text-ds-subheadline text-ds-fg-muted">Corpo, interface e títulos. Pesos 400, 500 e 600. Números tabulares por padrão: 0123456789.</p>
            <code className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">font-ds-sans</code>
          </div>
          <div className="flex flex-col gap-12 rounded-ds-lg border border-ds-border p-24">
            <p className="ds-destaque text-ds-h2 text-ds-fg">Aa</p>
            <p className="text-ds-headline text-ds-fg">Instrument Serif Italic</p>
            <p className="text-ds-subheadline text-ds-fg-muted">Só para a palavra que carrega a ideia do título. Use a classe ds-destaque, que já ajusta o tamanho.</p>
            <code className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">.ds-destaque</code>
          </div>
        </div>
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
<h2 className="text-ds-display-lg">Veste a vaga</h2>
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

      <Secao titulo="Números" descricao="Todo número usa algarismos tabulares, para não pular quando o valor muda.">
        <Exemplo
          codigo={`
<span className="text-ds-h2 tabular-nums">86</span>
`}
        >
          <div className="flex items-baseline gap-24 text-ds-h2 text-ds-fg tabular-nums">
            <span>86</span>
            <span>111</span>
            <span>100</span>
            <span className="text-ds-fg-subtle">R$ 0</span>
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

      <Secao titulo="Vidro e desfoque" descricao="O vidro aparece em barras e chips que flutuam sobre conteúdo. Desfoques maiores fazem as auras de fundo.">
        <div className="relative isolate flex min-h-240 items-center justify-center overflow-hidden rounded-ds-lg border border-ds-border bg-ds-bg-subtle p-24">
          <div aria-hidden="true" className="absolute top-20 left-1/4 -z-10 size-160 rounded-ds-full bg-ds-lilas blur-ds-lg" />
          <div aria-hidden="true" className="absolute right-1/4 bottom-12 -z-10 size-144 rounded-ds-full bg-ds-menta blur-ds-lg" />
          <div aria-hidden="true" className="absolute top-40 right-1/3 -z-10 size-104 rounded-ds-full bg-ds-pessego blur-ds-md" />
          <div className="ds-vidro flex flex-col gap-4 rounded-ds-lg px-24 py-16 shadow-ds-2">
            <span className="text-ds-headline text-ds-fg">curriculo-nubank.pdf</span>
            <span className="text-ds-footnote text-ds-fg-muted">Aderência 86 · pronto para enviar</span>
          </div>
        </div>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['blur-ds-sm', '8px', 'Brilhos pequenos'],
            ['blur-ds-md', '20px', 'Vidro (backdrop)'],
            ['blur-ds-lg', '40px', 'Manchas de cor'],
            ['blur-ds-aura', '80px', 'Auras de seção'],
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
<div className="ds-vidro rounded-ds-lg shadow-ds-2">…</div>
<div aria-hidden className="size-240 rounded-ds-full bg-ds-lilas blur-ds-aura" />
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
    { nome: 'molaBrincalhona', mola: molaBrincalhona, uso: 'Passa um pouco e volta. Toques, etiquetas, objetos que reagem.' },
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
                  Etiqueta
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
            'Loops decorativos: flutuar, balançar, girar.',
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
    descricao: 'O conceito Sob medida, os princípios e como ligar o design system numa tela.',
    Conteudo: PaginaVisaoGeral,
  },
  {
    slug: 'cores',
    titulo: 'Cores',
    grupo: 'Fundamentos',
    descricao: 'Neutros, índigo da marca, o acento linha, pastéis e semânticas, em claro e escuro.',
    Conteudo: PaginaCores,
  },
  {
    slug: 'tipografia',
    titulo: 'Tipografia',
    grupo: 'Fundamentos',
    descricao: 'Inter para tudo, serifa itálica nas palavras de destaque e duas escalas: marketing e interface.',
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
    descricao: 'Quatro níveis de sombra, desfoques, o material de vidro e a ordem das camadas.',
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
