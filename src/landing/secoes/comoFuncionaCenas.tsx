import { TickCircle } from 'iconsax-react'
import { motion, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { porque, type VersaoCurriculo } from '../../data/porque'
import { Avatar } from '../../ds/components/Avatar'
import { Badge } from '../../ds/components/Badge'
import { Icon } from '../../ds/components/Icon'
import { Pill } from '../../ds/components/Pill'
import { SegmentedControl } from '../../ds/components/SegmentedControl'
import { TagEtiqueta, type TagEtiquetaState } from '../../ds/components/TagEtiqueta'
import type { ContextoEtapaPalco } from '../../ds/patterns/PalcoRolagem'
import { limitar, suave, trecho, usePresenca, useTrecho, vaiEVolta } from '../../ds/patterns/rolagem'
import { cn } from '../../lib/cn'

/** Toda cena recebe `t`: o quanto da própria etapa já foi rolado, de 0 a 1. Nada aqui anda por tempo. */
type PropsCena = { t: MotionValue<number> }

/** Moldura comum das cenas: o card do palco é um contêiner, então o respiro cresce com ele. */
const cena = 'flex h-full flex-col justify-center gap-12 p-16 @min-[520px]:gap-20 @min-[520px]:p-28'
const painel = 'rounded-ds-md border border-ds-border bg-ds-bg-subtle p-12 @min-[520px]:p-16'

/** Item que surge com a rolagem: aparece e sobe alguns pixels entre `de` e `ate`. */
function Surge({
  t,
  de,
  ate,
  sobe = 8,
  className,
  children,
}: PropsCena & { de: number; ate: number; sobe?: number; className?: string; children: ReactNode }) {
  const opacity = useTrecho(t, de, ate)
  const y = useTransform(opacity, (o) => (1 - o) * sobe)
  return (
    <motion.div style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  )
}

/* ---------- 1. Triagem ---------- */

const TRIAGEM = porque.triagem
const TOTAL = TRIAGEM.palavras.length
/** O feixe desce do começo ao fim dos painéis neste trecho da etapa. */
const FEIXE = { de: 0.08, ate: 0.58 }
const PAINEIS = [
  { ...TRIAGEM.generico, encontradas: TRIAGEM.generico.encontradas, aprovado: false, seloEm: 0.64 },
  { ...TRIAGEM.fitcheck, encontradas: TRIAGEM.palavras, aprovado: true, seloEm: 0.7 },
]
/** Antes de medir, as palavras ficam espalhadas pelo miolo do painel, na ordem em que aparecem. */
const LIMIARES_INICIAIS = PAINEIS.flatMap(() => TRIAGEM.palavras.map((_, ordem) => 0.3 + (ordem / TOTAL) * 0.5))

/** Os selos dos dados trazem um símbolo na frente; aqui quem marca o resultado é o ponto do Badge. */
const semSimbolo = (texto: string) => texto.replace(/^[^\p{L}]+/u, '')

/** Quais palavras o feixe já cruzou, como um bit por palavra: o estado só muda quando uma nova acende. */
const lidasAte = (feixe: number, limiares: number[]) => limiares.reduce((mascara, limiar, i) => (feixe >= limiar ? mascara | (1 << i) : mascara), 0)

function PainelTriagem({
  t,
  indice,
  lidas,
}: PropsCena & { indice: number; /** Bits das palavras já lidas, na ordem dos painéis. */ lidas: number }) {
  const { titulo, encontradas, selo, aprovado, seloEm } = PAINEIS[indice]
  const lida = (ordem: number) => Boolean(lidas & (1 << (indice * TOTAL + ordem)))
  const estado = (palavra: string, ordem: number): TagEtiquetaState =>
    !lida(ordem) ? 'apagada' : encontradas.includes(palavra) ? 'acesa' : 'faltando'
  const achadas = TRIAGEM.palavras.filter((palavra, ordem) => lida(ordem) && encontradas.includes(palavra)).length
  const veredito = (tamanho: 'sm' | 'md') => (
    <Badge variant={aprovado ? 'success' : 'danger'} size={tamanho} dot className="font-ds-mono">
      {semSimbolo(selo)}
    </Badge>
  )

  return (
    <div className={cn(painel, 'flex min-w-0 flex-1 flex-col gap-10 @min-[520px]:gap-14', aprovado && 'ds-espectro-borda bg-ds-surface')}>
      <div className="flex min-h-24 items-center justify-between gap-8">
        <p className="ds-rotulo whitespace-nowrap">{titulo}</p>
        {/* Com os painéis empilhados, o selo fica ao lado do título; lado a lado, vai para o pé. */}
        <Surge t={t} de={seloEm} ate={seloEm + 0.08} sobe={0} className="flex @min-[520px]:hidden">
          {veredito('sm')}
        </Surge>
      </div>
      <div aria-hidden="true" className="hidden flex-col gap-6 @min-[520px]:flex">
        <span className="h-6 w-4/5 rounded-ds-full bg-ds-bg-muted" />
        <span className="h-6 w-3/5 rounded-ds-full bg-ds-bg-muted" />
        <span className="h-6 w-2/3 rounded-ds-full bg-ds-bg-muted" />
      </div>
      <p className="ds-rotulo hidden @min-[520px]:block">
        Palavras da vaga ·{' '}
        <span className="text-ds-fg tabular-nums">
          {achadas}/{TOTAL}
        </span>
      </p>
      <ul role="list" aria-label="Palavras-chave da vaga" className="flex flex-wrap content-start gap-6">
        {TRIAGEM.palavras.map((palavra, ordem) => (
          <li key={palavra} data-palavra className="flex">
            <TagEtiqueta size="sm" state={estado(palavra, ordem)}>
              {palavra}
            </TagEtiqueta>
          </li>
        ))}
      </ul>
      <Surge t={t} de={seloEm} ate={seloEm + 0.08} className="mt-auto hidden pt-4 @min-[520px]:flex">
        {veredito('md')}
      </Surge>
    </div>
  )
}

export function CenaTriagem({ t }: PropsCena) {
  const paineis = useRef<HTMLDivElement>(null)
  const lendo = useTransform(t, (v) => 1 - trecho(v, 0.58, 0.63))
  const concluida = useTrecho(t, 0.61, 0.67)
  const feixe = useTransform(t, (v) => trecho(v, FEIXE.de, FEIXE.ate))
  const feixeY = useTransform(feixe, (v) => `${v * 100}%`)
  const feixeOpacidade = useTransform(t, (v) => Math.min(trecho(v, 0.05, 0.09), 1 - trecho(v, 0.57, 0.61)))

  // Cada palavra acende quando o feixe passa por ela: o limiar é a posição dela na altura dos painéis,
  // com um pequeno atraso da esquerda para a direita para as de uma mesma linha não acenderem juntas.
  const limiares = useRef(LIMIARES_INICIAIS)
  const [lidas, setLidas] = useState(() => lidasAte(feixe.get(), LIMIARES_INICIAIS))
  useLayoutEffect(() => {
    const el = paineis.current
    if (!el) return
    const medir = () => {
      const caixa = el.getBoundingClientRect()
      if (!caixa.height) return
      limiares.current = [...el.querySelectorAll('[data-palavra]')].map((palavra) => {
        const r = palavra.getBoundingClientRect()
        return limitar((r.top + r.height / 2 - caixa.top) / caixa.height + ((r.left - caixa.left) / caixa.width) * 0.04, 0, 0.98)
      })
      setLidas(lidasAte(feixe.get(), limiares.current))
    }
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(el)
    return () => observador.disconnect()
  }, [feixe])
  useMotionValueEvent(feixe, 'change', (v) => setLidas(lidasAte(v, limiares.current)))

  return (
    <div className={cena}>
      <div className="flex items-center justify-between gap-8">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="ds-rotulo">{TRIAGEM.rotulo}</p>
          <p className="truncate text-ds-footnote font-medium text-ds-fg @min-[520px]:text-ds-subheadline">{TRIAGEM.vaga}</p>
        </div>
        <Pill size="sm" className="font-ds-mono">
          <span aria-hidden="true" className="relative size-6 rounded-ds-full bg-ds-espectro-diagonal">
            <motion.span style={{ opacity: concluida }} className="absolute inset-0 rounded-ds-full bg-ds-success-solid" />
          </span>
          <span className="grid">
            <motion.span style={{ opacity: lendo }} className="col-start-1 row-start-1">
              {TRIAGEM.lendo}
            </motion.span>
            <motion.span style={{ opacity: concluida }} className="col-start-1 row-start-1">
              {TRIAGEM.concluida}
            </motion.span>
          </span>
        </Pill>
      </div>

      <div ref={paineis} className="relative flex flex-col gap-10 @min-[520px]:flex-row @min-[520px]:gap-12">
        <PainelTriagem t={t} indice={0} lidas={lidas} />
        <PainelTriagem t={t} indice={1} lidas={lidas} />
        {/* Feixe de leitura: um fio em espectro que desce pelos dois painéis conforme a rolagem. */}
        <motion.div aria-hidden="true" style={{ y: feixeY, opacity: feixeOpacidade }} className="pointer-events-none absolute inset-0">
          <span className="absolute -inset-x-8 top-0 h-px bg-ds-espectro">
            <span className="absolute inset-x-0 -top-2 h-4 bg-ds-espectro opacity-60 blur-ds-sm" />
          </span>
        </motion.div>
      </div>
    </div>
  )
}

/* ---------- 2. Valoriza ---------- */

const VALORIZA = porque.valoriza
const PALAVRAS = VALORIZA.depois.texto.split(' ')
const INICIO_PALAVRAS = 0.3
const FIM_PALAVRAS = 0.72

function Palavra({ t, texto, ordem }: PropsCena & { texto: string; ordem: number }) {
  const fatia = (FIM_PALAVRAS - INICIO_PALAVRAS) / PALAVRAS.length
  const inicio = INICIO_PALAVRAS + ordem * fatia
  const opacity = useTransform(t, (v) => 0.12 + 0.88 * suave(trecho(v, inicio, inicio + fatia * 2)))
  return <motion.span style={{ opacity }}>{texto} </motion.span>
}

export function CenaValoriza({ t }: PropsCena) {
  const risco = useTransform(t, (v) => trecho(v, 0.06, 0.22))
  // A linha tracejada desce por trás de uma janela: só transform, sem esticar os traços.
  const ligacao = useTransform(t, (v) => `${(trecho(v, 0.18, 0.3) - 1) * 100}%`)

  return (
    <div className={cena}>
      <div className="flex flex-wrap items-center justify-between gap-8">
        <p className="ds-rotulo">{VALORIZA.vaga}</p>
        <Pill size="sm" variant="muted" className="font-ds-mono">
          {VALORIZA.origem}
        </Pill>
      </div>

      <div>
        <div className={cn(painel, 'flex flex-col gap-6')}>
          <p className="ds-rotulo">{VALORIZA.antes.rotulo}</p>
          <p className="text-ds-footnote font-medium text-ds-fg-secondary @min-[520px]:text-ds-subheadline">
            <span className="relative inline-block whitespace-nowrap">
              {VALORIZA.antes.texto}
              <motion.span
                aria-hidden="true"
                style={{ scaleX: risco, height: 1.5 }}
                className="absolute inset-x-0 top-1/2 origin-left rounded-ds-full bg-ds-danger-solid"
              />
            </span>
          </p>
        </div>

        <div aria-hidden="true" className="ml-28 h-28 w-px overflow-hidden">
          <motion.div style={{ y: ligacao }} className="ds-costura-vertical h-full" />
        </div>

        <Surge t={t} de={0.26} ate={0.36} className="ds-espectro-borda flex flex-col gap-8 rounded-ds-md p-12 shadow-ds-1 @min-[520px]:p-16">
          <p className="ds-rotulo flex items-center gap-6">
            <span aria-hidden="true" className="size-6 shrink-0 rounded-ds-full bg-ds-espectro-diagonal" />
            {VALORIZA.depois.rotulo}
          </p>
          <p className="text-ds-subheadline font-medium text-ds-fg @min-[520px]:text-ds-callout">
            <span className="ds-espectro-trecho box-decoration-clone px-4 py-2">
              {PALAVRAS.map((palavra, ordem) => (
                <Palavra key={ordem} t={t} texto={palavra} ordem={ordem} />
              ))}
            </span>
          </p>
          <Surge t={t} de={0.76} ate={0.86} className="flex pt-2">
            <Badge variant="neutral" appearance="outline" icon={TickCircle}>
              {VALORIZA.depois.fonte}
            </Badge>
          </Surge>
        </Surge>
      </div>
    </div>
  )
}

/* ---------- 3. Uma versão por vaga ---------- */

const VERSOES_DADOS = porque.versoes
const VERSOES: VersaoCurriculo[] = VERSOES_DADOS.lista
/** A etapa é dividida em três partes; a troca de uma vaga para a outra acontece em volta de cada divisa. */
const DIVISAS = [0, 0.3, 0.4, 0.6, 0.7, 1]
/** Meio da parte de cada vaga: é para onde a rolagem vai ao escolher a vaga no controle. */
const CENTROS = [0.15, 0.5, 0.85]

/** Uma das versões empilhadas no mesmo lugar: some antes de a seguinte aparecer. */
function Camada({ posicao, indice, className, children }: { posicao: MotionValue<number>; indice: number; className?: string; children: ReactNode }) {
  const opacity = usePresenca(posicao, indice, 0.5)
  const y = useTransform(posicao, (v) => limitar((v - indice) * 2, -1, 1) * -6)
  const visibility = useTransform(opacity, (o) => (o > 0 ? 'visible' : 'hidden'))
  return (
    <motion.div style={{ opacity, y, visibility }} className={cn('col-start-1 row-start-1', className)}>
      {children}
    </motion.div>
  )
}

function Troca({ posicao, className, children }: { posicao: MotionValue<number>; className?: string; children: (versao: VersaoCurriculo) => ReactNode }) {
  return (
    <div className="grid">
      {VERSOES.map((versao, indice) => (
        <Camada key={versao.empresa} posicao={posicao} indice={indice} className={className}>
          {children(versao)}
        </Camada>
      ))}
    </div>
  )
}

export function CenaVersoes({ t, estatico, irPara }: PropsCena & { estatico: boolean; irPara: ContextoEtapaPalco['goTo'] }) {
  const pelaRolagem = useTransform(t, DIVISAS, [0, 0, 1, 1, 2, 2], { ease: vaiEVolta })
  // Na versão empilhada não há rolagem guiada: a troca de vaga é feita pelo próprio controle.
  const escolhida = useMotionValue(0)
  const posicao = estatico ? escolhida : pelaRolagem
  const nota = useTransform(posicao, (v) => {
    const base = Math.min(VERSOES.length - 2, Math.floor(v))
    return Math.round(VERSOES[base].nota + (VERSOES[base + 1].nota - VERSOES[base].nota) * (v - base))
  })
  const [atual, setAtual] = useState(() => Math.round(posicao.get()))
  useMotionValueEvent(posicao, 'change', (v) => setAtual(Math.round(v)))

  const escolher = (empresa: string) => {
    const indice = VERSOES.findIndex((versao) => versao.empresa === empresa)
    if (indice < 0) return
    if (estatico) escolhida.set(indice)
    else irPara(CENTROS[indice])
  }

  return (
    <div className={cena}>
      <div className="flex flex-wrap items-center justify-between gap-8">
        <SegmentedControl
          size="sm"
          aria-label="Vaga"
          options={VERSOES.map((versao) => ({ value: versao.empresa, label: versao.empresa }))}
          value={VERSOES[atual].empresa}
          onValueChange={escolher}
        />
        <p className="flex items-baseline gap-8">
          <span className="ds-rotulo">{VERSOES_DADOS.rotuloNota}</span>
          <motion.span className="font-ds-mono text-ds-title2 text-ds-fg tabular-nums">{nota}</motion.span>
        </p>
      </div>

      <div className={cn(painel, 'flex flex-col gap-12 @min-[520px]:gap-16')}>
        <div className="flex items-center gap-12">
          <Avatar name={VERSOES_DADOS.pessoa.nome} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="text-ds-subheadline font-semibold text-ds-fg">{VERSOES_DADOS.pessoa.nome}</p>
            <Troca posicao={posicao} className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">
              {(versao) => versao.cargo}
            </Troca>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="ds-rotulo">{VERSOES_DADOS.rotuloResumo}</p>
          <Troca posicao={posicao} className="text-ds-footnote text-ds-fg-secondary @min-[520px]:text-ds-subheadline">
            {(versao) =>
              versao.resumo.map((parte, i) =>
                parte.destaque ? (
                  <span key={i} className="ds-espectro-trecho box-decoration-clone px-2 py-px font-medium text-ds-fg">
                    {parte.texto}
                  </span>
                ) : (
                  parte.texto
                ),
              )
            }
          </Troca>
        </div>
        <div className="flex flex-col gap-8">
          <p className="ds-rotulo">{VERSOES_DADOS.rotuloDestaques}</p>
          <Troca posicao={posicao} className="flex flex-wrap gap-6">
            {(versao) =>
              versao.destaques.map((item) => (
                <TagEtiqueta key={item} size="sm" state="acesa">
                  {item}
                </TagEtiqueta>
              ))
            }
          </Troca>
        </div>
      </div>
    </div>
  )
}

/* ---------- 4. Entrevista ---------- */

const ENTREVISTA = porque.entrevista

export function CenaEntrevista({ t }: PropsCena) {
  const scale = useTransform(t, (v) => 1.06 - 0.06 * vaiEVolta(trecho(v, 0, 0.4)))

  return (
    <div className="relative size-full">
      <motion.img
        src={ENTREVISTA.video.poster}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ scale }}
        className="absolute inset-0 size-full object-cover"
      />
      <Surge
        t={t}
        de={0.4}
        ate={0.54}
        sobe={12}
        className="ds-vidro absolute bottom-16 left-16 flex max-w-full items-center gap-12 rounded-ds-md py-8 pr-16 pl-8 shadow-ds-2 @min-[520px]:bottom-24 @min-[520px]:left-24"
      >
        <span className="flex size-36 shrink-0 items-center justify-center rounded-ds-sm bg-ds-success-bg text-ds-success-fg">
          <Icon icon={TickCircle} size={20} />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate font-ds-mono text-ds-footnote font-medium text-ds-fg">{ENTREVISTA.arquivo}</span>
          <span className="truncate text-ds-caption1 text-ds-fg-muted tabular-nums">{ENTREVISTA.situacao}</span>
        </span>
      </Surge>
    </div>
  )
}
