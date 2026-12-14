import { motion, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import { porque, type VersaoCurriculo } from '../../data/porque'
import { cn } from '../../lib/cn'
import { limitar, suave, trecho, usePresenca, useTrecho, vaiEVolta } from './rolagem'

/** Toda cena recebe `t`: o quanto da própria etapa já foi rolado, de 0 a 1. Nada aqui anda por tempo. */
type PropsCena = { t: MotionValue<number> }

const rotulo = 'text-rotulo-card tracking-rotulo text-grafite-350 uppercase'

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

/** Palavra-chave: apagada por baixo e acesa por cima, com a opacidade da camada acesa vinda da rolagem. */
function Tag({ texto, acesa }: { texto: string; acesa?: MotionValue<number> | boolean }) {
  return (
    <span className="porque-tag">
      {texto}
      {acesa !== undefined && acesa !== false && (
        <motion.span className="porque-tag-acesa" style={acesa === true ? undefined : { opacity: acesa }}>
          {texto}
        </motion.span>
      )}
    </span>
  )
}

/* ---------- 1. Triagem ---------- */

const PRIMEIRA_TAG = 0.14
const PASSO_TAG = 0.07

function TagLida({ t, texto, ordem, encontrada }: PropsCena & { texto: string; ordem: number; encontrada: boolean }) {
  const inicio = PRIMEIRA_TAG + ordem * PASSO_TAG
  const acesa = useTrecho(t, inicio, inicio + 0.06)
  return <Tag texto={texto} acesa={encontrada && acesa} />
}

function PainelTriagem({
  t,
  titulo,
  encontradas,
  selo,
  aprovado = false,
  seloEm,
}: PropsCena & { titulo: string; encontradas: string[]; selo: string; aprovado?: boolean; seloEm: number }) {
  return (
    <div className={cn('porque-painel porque-painel-triagem', aprovado && 'border-lilas-200')}>
      <p className="porque-painel-titulo text-painel text-grafite-500">{titulo}</p>
      <div className="porque-painel-linhas">
        <span />
        <span />
        <span />
      </div>
      <div className="porque-painel-tags flex flex-wrap content-start gap-6">
        {porque.triagem.palavras.map((palavra, ordem) => (
          <TagLida key={palavra} t={t} texto={palavra} ordem={ordem} encontrada={encontradas.includes(palavra)} />
        ))}
      </div>
      <Surge t={t} de={seloEm} ate={seloEm + 0.08} className="porque-painel-selo">
        <span className={cn('porque-selo', aprovado ? 'bg-aprovado-100 text-aprovado-700' : 'bg-barrado-100 text-barrado-700')}>
          {selo}
        </span>
      </Surge>
    </div>
  )
}

export function CenaTriagem({ t }: PropsCena) {
  const d = porque.triagem
  const lendo = useTransform(t, (v) => 1 - trecho(v, 0.56, 0.61))
  const concluida = useTrecho(t, 0.59, 0.65)
  const feixeY = useTransform(t, (v) => `${trecho(v, 0.08, 0.55) * 100}%`)
  const feixeOpacidade = useTransform(t, (v) => Math.min(trecho(v, 0.05, 0.09), 1 - trecho(v, 0.54, 0.58)))

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-8">
        <div className="flex flex-col gap-6">
          <p className={rotulo}>{d.rotulo}</p>
          <p className="text-cargo tracking-rotulo text-grafite-900">{d.vaga}</p>
        </div>
        <span className="porque-chip">
          <span className="size-6 rounded-full bg-primary-500" />
          <span className="grid">
            <motion.span style={{ opacity: lendo }} className="col-start-1 row-start-1">
              {d.lendo}
            </motion.span>
            <motion.span style={{ opacity: concluida }} className="col-start-1 row-start-1">
              {d.concluida}
            </motion.span>
          </span>
        </span>
      </div>

      <div className="relative flex flex-col gap-12 md:flex-row md:gap-16">
        <PainelTriagem t={t} titulo={d.generico.titulo} encontradas={d.generico.encontradas} selo={d.generico.selo} seloEm={0.62} />
        <PainelTriagem t={t} titulo={d.fitcheck.titulo} encontradas={d.palavras} selo={d.fitcheck.selo} aprovado seloEm={0.68} />
        <motion.div style={{ y: feixeY, opacity: feixeOpacidade }} className="pointer-events-none absolute inset-0">
          <span className="porque-feixe" />
        </motion.div>
      </div>
    </>
  )
}

/* ---------- 2. Valoriza ---------- */

const PALAVRAS = porque.valoriza.depois.texto.split(' ')
const INICIO_PALAVRAS = 0.3
const FIM_PALAVRAS = 0.72

function Palavra({ t, texto, ordem }: PropsCena & { texto: string; ordem: number }) {
  const fatia = (FIM_PALAVRAS - INICIO_PALAVRAS) / PALAVRAS.length
  const inicio = INICIO_PALAVRAS + ordem * fatia
  const opacity = useTransform(t, (v) => 0.12 + 0.88 * suave(trecho(v, inicio, inicio + fatia * 2)))
  return <motion.span style={{ opacity }}>{texto} </motion.span>
}

export function CenaValoriza({ t }: PropsCena) {
  const d = porque.valoriza
  const risco = useTransform(t, (v) => trecho(v, 0.06, 0.22))
  const ligacao = useTransform(t, (v) => `inset(0 0 ${(1 - trecho(v, 0.18, 0.3)) * 100}% 0)`)

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-8">
        <p className={rotulo}>{d.vaga}</p>
        <span className="porque-chip">{d.origem}</span>
      </div>

      <div>
        <div className="porque-painel flex flex-col gap-6">
          <p className={rotulo}>{d.antes.rotulo}</p>
          <p className="text-body-sm font-semibold text-grafite-900">
            <span className="relative inline-block whitespace-nowrap">
              {d.antes.texto}
              <motion.span style={{ scaleX: risco }} className="porque-risco" />
            </span>
          </p>
        </div>

        <motion.div style={{ clipPath: ligacao }} className="porque-ligacao" />

        <Surge t={t} de={0.26} ate={0.36} className="porque-painel porque-painel-vaga flex flex-col gap-6">
          <p className={cn(rotulo, 'text-primary-500')}>{d.depois.rotulo}</p>
          <p className="text-body-sm text-grafite-900">
            {PALAVRAS.map((palavra, ordem) => (
              <Palavra key={ordem} t={t} texto={palavra} ordem={ordem} />
            ))}
          </p>
          <Surge t={t} de={0.76} ate={0.86} className="pt-4">
            <span className="porque-chip border-lilas-100 bg-lilas-100 text-lilas-700">{d.depois.fonte}</span>
          </Surge>
        </Surge>
      </div>
    </>
  )
}

/* ---------- 3. Uma versão por vaga ---------- */

/** A etapa é dividida em três partes iguais; a troca de uma vaga para a outra acontece em volta de cada divisa. */
const DIVISAS = [0, 0.3, 0.4, 0.6, 0.7, 1]
const VERSOES: VersaoCurriculo[] = porque.versoes.lista

function Segmento({ posicao, indice, texto }: { posicao: MotionValue<number>; indice: number; texto: string }) {
  const ativo = usePresenca(posicao, indice)
  return (
    <span className="porque-segmento">
      {texto}
      <motion.span style={{ opacity: ativo }} className="porque-segmento-ativo">
        {texto}
      </motion.span>
    </span>
  )
}

/** Uma das versões empilhadas no mesmo lugar: some antes de a seguinte aparecer. */
function Camada({ posicao, indice, className, children }: { posicao: MotionValue<number>; indice: number; className?: string; children: ReactNode }) {
  const opacity = usePresenca(posicao, indice, 0.5)
  const y = useTransform(posicao, (v) => limitar((v - indice) * 2, -1, 1) * -6)
  return (
    <motion.div style={{ opacity, y }} className={cn('col-start-1 row-start-1', className)}>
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

export function CenaVersoes({ t }: PropsCena) {
  const d = porque.versoes
  const posicao = useTransform(t, DIVISAS, [0, 0, 1, 1, 2, 2], { ease: vaiEVolta })
  const indicador = useTransform(posicao, (v) => `${v * 100}%`)
  const nota = useTransform(
    useTransform(t, DIVISAS, VERSOES.flatMap((versao) => [versao.nota, versao.nota]), { ease: vaiEVolta }),
    Math.round,
  )

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-8">
        <div className="porque-segmentos">
          <motion.span style={{ x: indicador }} className="porque-segmentos-indicador" />
          {VERSOES.map((versao, indice) => (
            <Segmento key={versao.empresa} posicao={posicao} indice={indice} texto={versao.empresa} />
          ))}
        </div>
        <span className="porque-chip">
          <span className="text-grafite-400">{d.rotuloNota}</span>
          <motion.span className="tabular-nums">{nota}</motion.span>
        </span>
      </div>

      <div className="porque-painel flex flex-col gap-14">
        <div className="flex items-center gap-12">
          <span className="flex size-36 shrink-0 items-center justify-center rounded-full bg-lilas-100 text-body-sm font-semibold text-lilas-700">
            {d.pessoa.iniciais}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-body-sm font-semibold text-grafite-900">{d.pessoa.nome}</p>
            <Troca posicao={posicao} className="text-caption text-grafite-400">
              {(versao) => versao.cargo}
            </Troca>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <p className={rotulo}>{d.rotuloResumo}</p>
          <Troca posicao={posicao} className="text-body-sm text-grafite-900">
            {(versao) =>
              versao.resumo.map((parte, i) =>
                parte.destaque ? (
                  <span key={i} className="rounded-xs bg-lilas-100 px-2 text-lilas-700">
                    {parte.texto}
                  </span>
                ) : (
                  parte.texto
                ),
              )
            }
          </Troca>
        </div>
        <div className="flex flex-col gap-6">
          <p className={rotulo}>{d.rotuloDestaques}</p>
          <Troca posicao={posicao} className="flex flex-wrap gap-6">
            {(versao) => versao.destaques.map((item) => <Tag key={item} texto={item} acesa />)}
          </Troca>
        </div>
      </div>
    </>
  )
}

/* ---------- 4. Entrevista ---------- */

/** `tocando` liga o vídeo só enquanto a cena está à vista; `parado` troca o vídeo pela imagem. */
export function CenaEntrevista({ t, tocando = false, parado = false }: PropsCena & { tocando?: boolean; parado?: boolean }) {
  const d = porque.entrevista
  const video = useRef<HTMLVideoElement>(null)
  const scale = useTransform(t, (v) => 1.06 - 0.06 * vaiEVolta(trecho(v, 0, 0.4)))

  useEffect(() => {
    const el = video.current
    if (!el) return
    if (tocando) {
      el.muted = true
      el.play().catch(() => {})
    } else {
      el.pause()
    }
  }, [tocando])

  return (
    <>
      <motion.div style={{ scale }} className="porque-entrevista">
        {parado ? (
          <img src={d.video.poster} alt="" loading="lazy" decoding="async" />
        ) : (
          <video ref={video} poster={d.video.poster} muted loop playsInline preload="metadata" tabIndex={-1} disablePictureInPicture>
            <source src={d.video.webm} type="video/webm" />
            <source src={d.video.mp4} type="video/mp4" />
          </video>
        )}
      </motion.div>
      <Surge t={t} de={0.4} ate={0.54} sobe={12} className="porque-vidro">
        <span className="flex size-36 shrink-0 items-center justify-center rounded-md bg-aprovado-100 text-body-sm font-semibold text-aprovado-700">
          ✓
        </span>
        <span className="flex flex-col">
          <span className="text-body-sm font-semibold text-grafite-900">{d.arquivo}</span>
          <span className="text-caption text-grafite-500 tabular-nums">{d.situacao}</span>
        </span>
      </Surge>
    </>
  )
}
