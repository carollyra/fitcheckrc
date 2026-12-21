import { motion, useReducedMotion } from 'framer-motion'
import { Refresh } from 'iconsax-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../../lib/cn'
import { Button } from '../../components/Button'
import { curva, curvaVaiEVolta, duracao, molaBrincalhona, molaSuave } from '../../tokens/motion'
import {
  camadas,
  cores,
  espacos,
  gruposDeCor,
  raios,
  tipos,
  type EstiloTexto,
  type TokenCor,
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
        <div aria-hidden="true" className="flex h-56 items-center rounded-ds-sm border border-ds-hairline bg-ds-canvas p-8">
          <div className="h-full w-2/3 rounded-ds-xs border border-ds-hairline bg-ds-base" />
        </div>
      ),
    },
    {
      titulo: 'Tinta quente',
      texto: 'O texto é tinta, um preto puxado para o marrom. Pedra no texto secundário e cinza quente na segunda linha dos títulos.',
      desenho: (
        <div aria-hidden="true" className="flex h-56 flex-col justify-center gap-8">
          <span className="h-8 w-5/6 rounded-ds-full bg-ds-strong" />
          <span className="h-8 w-2/3 rounded-ds-full bg-ds-subtle" />
          <span className="h-8 w-1/2 rounded-ds-full bg-ds-inactive" />
        </div>
      ),
    },
    {
      titulo: 'Blocos de cor',
      texto: 'Vinho, marinho, musgo e mostarda entram em áreas inteiras: um card, uma seção. Sempre sólidos, nunca em gradiente.',
      desenho: (
        <div aria-hidden="true" className="flex h-56 items-end rounded-ds-sm bg-ds-brand p-10 text-ds-pequeno font-medium text-ds-on-apoio">
          Vinho
        </div>
      ),
    },
    {
      titulo: 'Só Inter',
      texto: 'Uma família para tudo. Títulos em peso 600 e bem fechados, rótulos pequenos em caixa alta, números tabulares.',
      desenho: (
        <div aria-hidden="true" className="flex h-56 flex-col justify-center gap-4">
          <span className="text-ds-texto-grande font-semibold text-ds-strong">Aa 92/100</span>
          <span className="ds-rotulo">Aderência</span>
        </div>
      ),
    },
  ]

  return (
    <>
      <div className="rounded-ds-xl border border-ds-hairline bg-ds-base px-24 py-48 md:px-56 md:py-72">
        <p className="ds-rotulo">Design system Fitcheck · direção Inverno</p>
        <h2 className="mt-12 text-ds-titulo-card text-ds-strong md:text-ds-secao">
          O currículo, <span className="ds-destaque block">sob medida para a vaga.</span>
        </h2>
        <p className="mt-16 max-w-ds-prosa text-ds-corpo text-ds-subtle">
          O Fitcheck mede o quanto um currículo atende a uma vaga e ajusta o que falta. A direção Inverno é quente e editorial: base creme e
          papel, tinta quente no texto, quatro blocos de cor sólidos e uma única família tipográfica, a Inter.
        </p>
        <div className="mt-40 grid grid-cols-2 gap-12 md:grid-cols-5">
          <div className="col-span-2 flex min-h-200 flex-col justify-between gap-24 rounded-ds-lg bg-ds-brand p-24 text-ds-on-apoio">
            <p className="ds-rotulo text-current opacity-70">Aderência</p>
            <div className="flex flex-col gap-4">
              <p className="text-ds-subtitulo">92/100</p>
              <p className="text-ds-legenda opacity-80">Product Designer Pleno · Nubank</p>
            </div>
          </div>
          <div className="flex min-h-200 flex-col justify-between gap-24 rounded-ds-lg bg-ds-marinho p-24 text-ds-on-apoio">
            <p className="ds-rotulo text-current opacity-70">Versões</p>
            <p className="text-ds-texto-grande font-semibold">Uma versão para cada vaga</p>
          </div>
          <div className="flex min-h-200 flex-col justify-between gap-24 rounded-ds-lg bg-ds-musgo p-24 text-ds-on-apoio">
            <p className="ds-rotulo text-current opacity-70">Fidelidade</p>
            <p className="text-ds-texto-grande font-semibold">Nada é inventado sobre você</p>
          </div>
          <div className="col-span-2 flex min-h-200 flex-col justify-between gap-24 rounded-ds-lg bg-ds-mostarda p-24 text-ds-on-mostarda md:col-span-1">
            <p className="ds-rotulo text-current opacity-70">Ajustes</p>
            <p className="text-ds-texto-grande font-semibold">3 trechos reescritos</p>
          </div>
        </div>
      </div>

      <Secao titulo="Quatro decisões" descricao="É o que dá cara à direção Inverno. Cada uma tem a sua página nos fundamentos.">
        <div className="grid gap-16 sm:grid-cols-2 xl:grid-cols-4">
          {pecas.map((peca) => (
            <div key={peca.titulo} className="flex flex-col gap-12 rounded-ds-lg border border-ds-hairline bg-ds-base p-24">
              {peca.desenho}
              <p className="text-ds-corpo font-semibold text-ds-strong">{peca.titulo}</p>
              <p className="text-ds-legenda text-ds-subtle">{peca.texto}</p>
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
            <li key={titulo} className="flex flex-col gap-4 border-t border-ds-hairline pt-16">
              <p className="text-ds-corpo font-semibold text-ds-strong">{titulo}</p>
              <p className="text-ds-legenda text-ds-subtle">{texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao titulo="Como usar" descricao="Os tokens são variáveis CSS e também utilitários do Tailwind com o prefixo ds. O tema escuro liga com um atributo no html.">
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-hairline"
          codigo={`
import { TemaProvider } from '@/ds/tema'
import { Button } from '@/ds/components/Button'

<TemaProvider>
  <main className="ds bg-ds-canvas text-ds-strong">
    <p className="ds-rotulo">Análise do currículo</p>
    <h1 className="text-ds-secao">
      Seu currículo,
      <span className="ds-destaque block">sob medida para a vaga.</span>
    </h1>
    <Button variant="primary">Analisar grátis</Button>
    <section className="rounded-ds-lg bg-ds-marinho p-24 text-ds-on-apoio">…</section>
  </main>
</TemaProvider>
`}
        />
      </Secao>
    </>
  )
}

/* ---------- Cores ---------- */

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

/** Mostra o token nos dois modos, lado a lado, seja qual for o modo da página. */
function AmostraModo({ token, modo }: { token: TokenCor; modo: 'light' | 'dark' }) {
  return (
    <span data-mode={modo} className="flex items-center gap-8">
      <span
        aria-hidden="true"
        style={{ backgroundColor: `var(--ds-${token.nome})` }}
        className="block size-20 shrink-0 rounded-ds-xs border border-ds-line"
      />
      <span className="whitespace-nowrap text-ds-pequeno text-ds-subtle">{modo === 'light' ? token.claro : token.escuro}</span>
    </span>
  )
}

function TabelaTokens({ grupo }: { grupo: string }) {
  const { copiado, copiar } = useCopiar()
  const linhas = cores.filter((cor) => cor.grupo === grupo)
  return (
    <div className="overflow-x-auto rounded-ds-md border border-ds-hairline">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-ds-hairline bg-ds-tint">
            {['Token', 'Claro', 'Escuro', 'Uso'].map((coluna) => (
              <th key={coluna} scope="col" className="ds-rotulo px-16 py-10">
                {coluna}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((cor) => {
            const classe = `ds-${cor.nome}`
            return (
              <tr key={cor.nome} className="border-b border-ds-hairline last:border-b-0">
                <th scope="row" className="px-16 py-10 font-normal">
                  <button
                    type="button"
                    onClick={() => copiar(classe)}
                    aria-label={`Copiar ${classe}`}
                    className="ds-foco cursor-pointer rounded-ds-xs bg-ds-recessed px-6 py-2 text-ds-pequeno font-medium text-ds-strong transition-colors duration-200 hover:bg-ds-hairline"
                  >
                    {copiado === classe ? 'Copiado' : classe}
                  </button>
                </th>
                <td className="px-16 py-10">
                  <AmostraModo token={cor} modo="light" />
                </td>
                <td className="px-16 py-10">
                  <AmostraModo token={cor} modo="dark" />
                </td>
                <td className="px-16 py-10 text-ds-legenda text-ds-subtle">{cor.uso}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const DESCRICAO_GRUPO: Record<string, string> = {
  Superfícies: 'Seis níveis de fundo. A página é canvas; o que fica sobre ela é base; o que flutua é elevated.',
  Texto: 'Cinco pesos de texto, mais o inverso e o de link. Use com text-ds-*.',
  Bordas: 'Duas linhas finas. Elas fazem a separação que a sombra não faz.',
  Marca: 'O vinho da marca, em ações primárias, no logo e na seleção.',
  Apoio: 'Quatro cores de apoio, sempre como blocos sólidos e inteiros.',
  Status: 'Cada status tem a cor sólida, o tint de fundo, o texto mais escuro sobre o tint e a borda.',
  Interação: 'Véus e camadas que funcionam sobre qualquer superfície.',
  Mídia: 'Para o que fica por cima de foto ou vídeo, onde o modo da página não vale.',
}

function PaginaCores() {
  return (
    <>
      <Secao
        titulo="Nomes pelo papel"
        descricao="Os tokens dizem para que a cor serve, nunca qual cor ela é. Um componente pede ds-base ou ds-subtle e recebe o valor certo no claro e no escuro. Nenhum componente usa cor fixa."
      >
        <div className="grid gap-12 @tela-md:grid-cols-3">
          {(['canvas', 'base', 'elevated'] as const).map((nome) => (
            <div key={nome} style={{ backgroundColor: `var(--ds-${nome})` }} className="flex h-[120px] flex-col justify-between rounded-ds-md border border-ds-hairline p-16">
              <span className="ds-rotulo">{nome}</span>
              <span className="text-ds-legenda text-ds-subtle">{cores.find((cor) => cor.nome === nome)?.uso}</span>
            </div>
          ))}
        </div>
      </Secao>

      <Secao
        titulo="Modo claro e escuro"
        descricao="O modo troca pelo atributo data-mode em qualquer elemento pai. Tudo o que está dentro acompanha, então dá para ter um trecho escuro numa página clara."
      >
        <Exemplo
          disposicao="livre"
          codigo={`<div data-mode="dark" className="bg-ds-canvas text-ds-strong">
  <p className="text-ds-subtle">Este trecho usa os valores do modo escuro.</p>
</div>`}
        >
          <div className="grid w-full gap-12 @tela-md:grid-cols-2">
            {(['light', 'dark'] as const).map((modo) => (
              <div key={modo} data-mode={modo} className="flex flex-col gap-8 rounded-ds-md border border-ds-hairline bg-ds-canvas p-20">
                <span className="ds-rotulo">{modo === 'light' ? 'data-mode="light"' : 'data-mode="dark"'}</span>
                <p className="text-ds-corpo font-semibold text-ds-strong">Aderência 86 de 100</p>
                <p className="text-ds-legenda text-ds-subtle">6 de 6 palavras-chave da vaga encontradas.</p>
                <div className="mt-4 rounded-ds-sm border border-ds-hairline bg-ds-base p-12 text-ds-legenda text-ds-default">
                  Superfície base sobre o canvas.
                </div>
              </div>
            ))}
          </div>
        </Exemplo>
      </Secao>

      {gruposDeCor.map((grupo) => (
        <Secao key={grupo} titulo={grupo} descricao={DESCRICAO_GRUPO[grupo]}>
          <TabelaTokens grupo={grupo} />
        </Secao>
      ))}

      <Secao titulo="Regras: superfícies e bordas">
        <Regras
          pode={[
            'Usar canvas no fundo da página e base nos cards e painéis sobre ele.',
            'Separar áreas com hairline; guardar line para o que tem sombra (menus, diálogos).',
            'Usar contrast para uma seção invertida inteira, com o texto em inverse.',
          ]}
          naoPode={[
            'Usar valor hexadecimal direto num componente.',
            'Empilhar sombra forte para separar áreas: a separação vem das linhas finas.',
            'Usar elevated como fundo de página.',
          ]}
        />
      </Secao>

      <Secao titulo="Regras: marca e cores de apoio">
        <Regras
          pode={[
            'Usar brand no botão primário, no logo, em links e na seleção.',
            'Usar marinho, musgo, mostarda e tinta-quente como blocos sólidos: um card ou uma área inteira.',
            'Usar mostarda como detalhe: o número da nota, pontos de 6px, marca-texto.',
          ]}
          naoPode={[
            'Juntar as cores de apoio em gradiente.',
            'Colocar dois blocos escuros iguais lado a lado.',
            'Usar cor de apoio em texto corrido ou em borda fina.',
          ]}
        />
      </Secao>

      <Secao titulo="Regras: status">
        <Regras
          pode={[
            'Usar a cor sólida em ícones e pontos; o tint no fundo de Badge e Banner.',
            'Escrever sobre o tint com o token de texto do mesmo status.',
            'Acompanhar a cor com ícone ou texto que diga o mesmo.',
          ]}
          naoPode={[
            'Passar um status só pela cor.',
            'Usar a cor sólida como fundo de área grande.',
            'Usar erro para ações de marca: o tom é o mesmo, o papel é outro.',
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Tipografia ---------- */

const classeDoTipo: Record<string, string> = {
  gigante: 'text-ds-gigante',
  hero: 'text-ds-hero',
  secao: 'text-ds-secao',
  subtitulo: 'text-ds-subtitulo',
  'titulo-card': 'text-ds-titulo-card',
  'texto-grande': 'text-ds-texto-grande',
  corpo: 'text-ds-corpo',
  legenda: 'text-ds-legenda',
  pequeno: 'text-ds-pequeno',
  rotulo: 'ds-rotulo',
}

const amostraDoTipo: Record<string, string> = {
  gigante: 'Cada vaga',
  hero: 'Na medida da vaga',
  secao: 'Do genérico ao certo',
  subtitulo: 'Uma versão por vaga',
  'titulo-card': 'Aderência à vaga',
  'texto-grande': 'Cole a vaga, envie o currículo e veja o que pesa na triagem.',
  corpo: 'O Fitcheck mostra o que falta e ajusta com o que você já viveu, sem inventar nada.',
  legenda: 'Product Designer Pleno · Nubank · há 2 min',
  pequeno: '3 análises grátis por dia',
  rotulo: 'Palavras da vaga',
}

function LinhaTipo({ estilo }: { estilo: EstiloTexto }) {
  return (
    <div className="flex flex-col gap-12 border-b border-ds-hairline py-24 last:border-b-0">
      <div className="flex flex-wrap items-baseline gap-x-16 gap-y-4 text-ds-pequeno text-ds-subtle">
        <span className="font-medium text-ds-strong">{estilo.uso}</span>
        <span>{estilo.nome === 'rotulo' ? '.ds-rotulo' : `text-ds-${estilo.nome}`}</span>
        <span>
          {estilo.tamanho} / {estilo.entrelinha}
          {estilo.mobile ? ` · celular ${estilo.mobile}` : ''} · peso {estilo.peso} · {estilo.espacamento}
        </span>
      </div>
      <p className={cn('m-0 max-w-full truncate text-ds-strong', classeDoTipo[estilo.nome])}>{amostraDoTipo[estilo.nome]}</p>
    </div>
  )
}

function PaginaTipografia() {
  return (
    <>
      <Secao
        titulo="Família"
        descricao="Uma família só: Inter variável, com o eixo de tamanho óptico ligado. Nos títulos grandes ela usa sozinha o desenho Display, mais fechado; no texto, o desenho de leitura."
      >
        <div className="rounded-ds-lg border border-ds-hairline bg-ds-base p-32">
          <p className="m-0 text-ds-hero text-ds-strong">Aa</p>
          <p className="mt-12 mb-0 text-ds-legenda text-ds-subtle">
            Inter · pesos 400 no texto, 500 em rótulos e controles, 600 em títulos · font-optical-sizing: auto
          </p>
        </div>
      </Secao>

      <Secao titulo="Escala" descricao="Dez estilos. Tamanho, entrelinha, peso e espaçamento entre letras vêm juntos na classe; não se ajusta um deles por fora.">
        <div className="rounded-ds-lg border border-ds-hairline bg-ds-base px-32">
          {tipos.map((estilo) => (
            <LinhaTipo key={estilo.nome} estilo={estilo} />
          ))}
        </div>
      </Secao>

      <Secao
        titulo="Títulos em duas linhas"
        descricao="Em títulos de seção, a primeira linha vai em texto forte e a segunda em texto inativo, com a classe ds-destaque."
      >
        <Exemplo
          codigo={`
<h2 className="text-ds-secao">
  Cada vaga fala uma língua.
  <br />
  <span className="ds-destaque">Seu currículo precisa falar a mesma.</span>
</h2>
`}
        >
          <h3 className="m-0 text-center text-ds-secao text-ds-strong">
            Cada vaga fala uma língua.
            <br />
            <span className="ds-destaque">Seu currículo precisa falar a mesma.</span>
          </h3>
        </Exemplo>
      </Secao>

      <Secao titulo="Números" descricao="Notas, preços e contadores usam algarismos tabulares, para não dançar quando o valor muda.">
        <p className="m-0 text-ds-subtitulo text-ds-strong tabular-nums">86 / 100 · R$ 24 · 3 de 3</p>
      </Secao>

      <Secao titulo="Regras de uso">
        <Regras
          pode={[
            'Usar só os dez estilos da escala.',
            'Marcar a segunda linha de um título de seção com ds-destaque.',
            'Usar o rótulo em caixa alta para nomear grupos pequenos.',
          ]}
          naoPode={[
            'Outra família além da Inter, nem fonte manuscrita ou serifada.',
            'Itálico decorativo ou texto em gradiente.',
            'Mudar o espaçamento entre letras de um estilo da escala.',
            'Texto inativo em parágrafos ou textos pequenos.',
          ]}
        />
      </Secao>
    </>
  )
}

function PaginaEspacamento() {
  return (
    <>
      <Secao titulo="Escala" descricao="Base 4, de 4 a 160. A classe leva o valor em px: p-16 são 16px, gap-24 são 24px.">
        <div className="flex flex-col gap-10">
          {espacos.map((valor) => (
            <div key={valor} className="grid grid-cols-[72px_1fr] items-center gap-16">
              <span className="text-ds-legenda text-ds-strong">{valor}</span>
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
            <li key={faixa} className="flex gap-16 rounded-ds-md border border-ds-hairline p-16">
              <span className="w-72 shrink-0 text-ds-legenda text-ds-link">{faixa}</span>
              <span className="text-ds-legenda text-ds-default">{uso}</span>
            </li>
          ))}
        </ul>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-hairline"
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
              className="flex h-112 items-start justify-start border border-ds-line bg-ds-recessed"
            >
              <span style={{ borderTopLeftRadius: Math.min(raio.valor, 56) }} className="block size-56 border-t-2 border-l-2 border-ds-brand" />
            </div>
            <div className="flex flex-col">
              <span className="text-ds-legenda text-ds-strong">
                rounded-ds-{raio.nome} · {raio.valor === 999 ? '999' : raio.valor}px
              </span>
              <span className="text-ds-pequeno text-ds-subtle">{uso[raio.nome]}</span>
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
        <div className="grid grid-cols-2 gap-24 rounded-ds-lg bg-ds-recessed p-32 md:grid-cols-4">
          {niveis.map(([classe, uso], i) => (
            <div key={classe} className={cn('flex h-128 flex-col justify-end gap-2 rounded-ds-lg bg-ds-elevated p-16', sombras[i])}>
              <span className="text-ds-legenda text-ds-strong">{classe}</span>
              <span className="text-ds-pequeno text-ds-subtle">{uso}</span>
            </div>
          ))}
        </div>
      </Secao>

      <Secao titulo="Vidro e desfoque" descricao="O vidro aparece em barras e chips que flutuam sobre conteúdo. O desfoque de fundo mantém a leitura do que passa por baixo.">
        <div className="relative isolate flex min-h-240 items-center justify-center overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-base p-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 flex flex-col justify-center gap-12 px-24 md:px-56">
            {['w-2/3', 'w-full', 'w-5/6', 'w-full', 'w-3/4', 'w-full', 'w-1/2'].map((largura, i) => (
              <span key={i} className={cn('h-10 rounded-ds-full', largura, i === 3 ? 'bg-ds-subtle' : 'bg-ds-line')} />
            ))}
          </div>
          <div className="ds-vidro flex flex-col gap-4 rounded-ds-lg px-24 py-16 shadow-ds-2">
            <span className="text-ds-corpo font-semibold text-ds-strong">curriculo-nubank.pdf</span>
            <span className="text-ds-pequeno text-ds-subtle">Versão 3 · 92/100</span>
          </div>
        </div>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['blur-ds-sm', '8px', 'Desfoque leve em detalhes'],
            ['blur-ds-md', '20px', 'Vidro (backdrop)'],
            ['blur-ds-lg', '40px', 'Fundo desfocado atrás de uma folha'],
            ['blur-ds-aura', '80px', 'Mancha neutra bem sutil, em creme ou linha'],
          ].map(([classe, valor, uso]) => (
            <div key={classe} className="flex flex-col rounded-ds-md border border-ds-hairline p-16">
              <span className="text-ds-legenda text-ds-strong">{classe}</span>
              <span className="text-ds-pequeno text-ds-subtle">
                {valor} · {uso}
              </span>
            </div>
          ))}
        </div>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-hairline"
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
              <div className="relative isolate flex h-240 items-center justify-center overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas">
                <div aria-hidden="true" style={item.estilo} className="ds-hairline absolute inset-0 -z-10" />
                <div className="flex flex-col gap-2 rounded-ds-md border border-ds-hairline bg-ds-base px-16 py-12 shadow-ds-2">
                  <span className="ds-rotulo">Aderência</span>
                  <span className="text-ds-texto-grande font-semibold text-ds-strong">92/100</span>
                </div>
              </div>
              <span className="text-ds-legenda text-ds-subtle">{item.nome}</span>
            </div>
          ))}
        </div>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-hairline"
          codigo={`
<section className="relative isolate overflow-hidden bg-ds-canvas">
  <div
    aria-hidden
    className="ds-hairline absolute inset-0 -z-10"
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
              className="-mt-px flex items-center justify-between gap-16 rounded-ds-sm border border-ds-hairline bg-ds-base px-16 py-10 shadow-ds-1"
            >
              <span className="text-ds-legenda text-ds-strong">z-(--ds-z-{camada.nome})</span>
              <span className="text-ds-legenda text-ds-subtle">{camada.valor}</span>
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
      <path d="M0 100H100V0" stroke="var(--ds-hairline)" strokeWidth="1" />
      <path d="M0 100 100 0" stroke="var(--ds-hairline)" strokeWidth="1" strokeDasharray="3 4" />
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
      <div className="flex items-center justify-between gap-16 rounded-ds-md border border-ds-hairline bg-ds-tint px-16 py-12">
        <p className="text-ds-legenda text-ds-subtle">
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
                <span className="text-ds-legenda text-ds-strong">
                  {nome} · {segundos * 1000}ms
                </span>
                <span className="text-ds-pequeno text-ds-subtle">{uso}</span>
              </div>
              <div className="h-8 overflow-hidden rounded-ds-full bg-ds-recessed">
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
            <div key={item.nome} className="flex flex-col gap-16 rounded-ds-lg border border-ds-hairline p-24">
              <div className="flex items-start gap-20">
                <GraficoCurva pontos={item.valor} />
                <div className="flex min-w-0 flex-col gap-4">
                  <span className="text-ds-legenda text-ds-strong">{item.nome}</span>
                  <span className="text-ds-pequeno text-ds-subtle">cubic-bezier({item.valor.join(', ')})</span>
                  <span className="text-ds-legenda text-ds-subtle">{item.uso}</span>
                </div>
              </div>
              <div className="rounded-ds-full bg-ds-recessed p-4">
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
            <div key={item.nome} className="flex flex-col gap-16 rounded-ds-lg border border-ds-hairline p-24">
              <div className="flex flex-col gap-4">
                <span className="text-ds-legenda text-ds-strong">{item.nome}</span>
                <span className="text-ds-legenda text-ds-subtle">{item.uso}</span>
              </div>
              <div className="flex h-104 items-center justify-center rounded-ds-md bg-ds-recessed">
                <motion.button
                  type="button"
                  onClick={repetir}
                  aria-label={`Repetir ${item.nome}`}
                  animate={reduzir ? undefined : { rotate: lado ? 8 : -8, y: lado ? -6 : 6 }}
                  whileTap={reduzir ? undefined : { scale: 0.9 }}
                  transition={item.mola}
                  className="ds-foco cursor-pointer rounded-ds-md border border-ds-hairline bg-ds-base px-16 py-10 text-ds-legenda font-medium text-ds-strong shadow-ds-2"
                >
                  SQL
                </motion.button>
              </div>
            </div>
          ))}
        </div>
        <Codigo
          className="overflow-hidden rounded-ds-md border border-ds-hairline"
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
          className="overflow-hidden rounded-ds-md border border-ds-hairline"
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
    descricao: 'Só Inter, numa escala única de dez estilos, no padrão Apple.',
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
