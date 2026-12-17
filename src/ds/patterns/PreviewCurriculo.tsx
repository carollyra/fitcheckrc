import { DocumentDownload, DocumentText } from 'iconsax-react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Pill } from '../components/Pill'

/** Um trecho do currículo. Com `changed`, aparece destacado; `origin` diz de onde veio a mudança. */
export type TrechoCurriculo = string | { text: string; changed?: boolean; origin?: string }

export type ExperienciaCurriculo = { role: string; company: string; period: string; bullets: TrechoCurriculo[] }
export type FormacaoCurriculo = { course: string; school: string; period: string }

export type DadosCurriculo = {
  name: string
  headline: string
  /** Linha de contato: e-mail, cidade, LinkedIn. */
  contact: string[]
  summary: TrechoCurriculo
  experience: ExperienciaCurriculo[]
  education: FormacaoCurriculo[]
  skills: TrechoCurriculo[]
}

export type PreviewCurriculoProps = {
  data: DadosCurriculo
  fileName?: string
  /** Identificador e versão do documento, em mono: "CV-0427 · v3". */
  docId?: string
  /** Quando foi a última alteração, já formatado: "Atualizado há 2 min". */
  updatedAt?: string
  /** Clique em baixar. Sem ele, o botão não aparece. */
  onDownload?: () => void
  /** Mostra o indicador no botão enquanto o arquivo é gerado. */
  downloading?: boolean
  /** Destaca os trechos alterados. Controlado; use `defaultShowChanges` para o modo não controlado. */
  showChanges?: boolean
  defaultShowChanges?: boolean
  onShowChangesChange?: (mostrar: boolean) => void
  /** Mostra, na margem, a origem de cada mudança ligada ao trecho por uma linha tracejada. Some quando falta largura. */
  showOrigins?: boolean
  className?: string
}

// A folha é desenhada sempre nesta largura (A4 a 72 dpi) e encolhe inteira para caber.
const FOLHA = 596
const MARGEM = 196
const RECUO = 44
/** Abaixo desta largura a margem com as origens some e a folha ocupa tudo. */
const MINIMO_COM_MARGEM = 620

const normalizar = (trecho: TrechoCurriculo) => (typeof trecho === 'string' ? { text: trecho, changed: false, origin: undefined } : trecho)

const numero = (posicao: number) => String(posicao).padStart(2, '0')

/**
 * Folha do currículo em miniatura fiel, como documento técnico: metadados em mono, trechos reescritos
 * marcados com o espectro e a origem de cada mudança anotada na margem.
 * A folha tem medida fixa e é escalada por inteiro, então o que se vê é o que sai no PDF.
 */
export function PreviewCurriculo({
  data,
  fileName = 'curriculo.pdf',
  docId,
  updatedAt,
  onDownload,
  downloading = false,
  showChanges,
  defaultShowChanges = true,
  onShowChangesChange,
  showOrigins = true,
  className,
}: PreviewCurriculoProps) {
  const [interno, setInterno] = useState(defaultShowChanges)
  const mostrar = showChanges ?? interno
  const alternar = () => {
    setInterno(!mostrar)
    onShowChangesChange?.(!mostrar)
  }

  const moldura = useRef<HTMLDivElement>(null)
  const palco = useRef<HTMLDivElement>(null)
  const [largura, setLargura] = useState(0)
  const [altura, setAltura] = useState(0)

  useLayoutEffect(() => {
    const caixa = moldura.current
    const folha = palco.current
    if (!caixa || !folha) return
    const medir = () => {
      setLargura(caixa.clientWidth)
      setAltura(folha.offsetHeight)
    }
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(caixa)
    observador.observe(folha)
    return () => observador.disconnect()
  }, [])

  // Os trechos de texto alterados são numerados na ordem de leitura; a nota da margem repete o número.
  const reescritos = [data.summary, ...data.experience.flatMap((item) => item.bullets)].filter((trecho) => normalizar(trecho).changed)
  const adicionadas = data.skills.filter((trecho) => normalizar(trecho).changed).length
  const mudancas = reescritos.length + adicionadas
  const metadados = [docId, updatedAt].filter(Boolean).join(' · ')
  const comMargem = showOrigins && mostrar && mudancas > 0 && largura >= MINIMO_COM_MARGEM
  const larguraDoPalco = comMargem ? FOLHA + MARGEM : FOLHA
  const escala = largura > 0 ? Math.min(1, largura / larguraDoPalco) : 1

  const bloco = (trecho: TrechoCurriculo, recuo = 24) => {
    const { text, changed, origin } = normalizar(trecho)
    const destacar = Boolean(changed) && mostrar
    return (
      <Alterado destacar={destacar} posicao={reescritos.indexOf(trecho) + 1} origem={comMargem ? origin : undefined} recuo={recuo}>
        {text}
      </Alterado>
    )
  }

  return (
    <div className={cn('flex w-full min-w-0 flex-col overflow-hidden rounded-ds-lg border border-ds-border bg-ds-bg-subtle', className)}>
      <div className="flex flex-wrap items-center gap-x-12 gap-y-8 border-b border-ds-border bg-ds-surface px-16 py-10">
        <span className="flex min-w-0 flex-1 items-center gap-8">
          <span className="flex size-32 shrink-0 items-center justify-center rounded-ds-sm border border-ds-border bg-ds-bg-subtle text-ds-fg-secondary">
            <Icon icon={DocumentText} size={16} />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-ds-mono text-ds-caption1 font-medium text-ds-fg">{fileName}</span>
            {metadados && <span className="ds-rotulo truncate">{metadados}</span>}
          </span>
        </span>
        {mudancas > 0 && (
          <Pill size="sm" variant="muted" selected={mostrar} onClick={alternar}>
            {mudancas} {mudancas === 1 ? 'ajuste' : 'ajustes'}
          </Pill>
        )}
        {onDownload && (
          <Button size="sm" variant="tertiary" leftIcon={DocumentDownload} loading={downloading} onClick={onDownload}>
            Baixar
          </Button>
        )}
      </div>

      <div className="ds-grade p-16 md:p-24">
        {/* Mede-se a largura livre aqui fora: a caixa de dentro já depende da escala. */}
        {/* O palco é absoluto para a largura fixa da folha não empurrar o contêiner. */}
        <div ref={moldura} className="relative w-full" style={{ height: altura * escala || undefined }}>
          <div
            ref={palco}
            className="absolute top-0"
            style={{
              left: Math.max(0, (largura - larguraDoPalco * escala) / 2),
              width: larguraDoPalco,
              transform: `scale(${escala})`,
              transformOrigin: 'top left',
            }}
          >
            <article
              aria-label={`Currículo de ${data.name}`}
              className="flex flex-col gap-20 rounded-ds-xs border border-ds-border bg-ds-surface text-ds-fg shadow-ds-2"
              style={{ width: FOLHA, minHeight: 842, padding: `${RECUO}px ${RECUO}px` }}
            >
              <header className="flex flex-col gap-4">
                <p className="ds-rotulo mb-12 flex justify-between gap-12 border-b border-ds-border pb-8">
                  <span>{docId ?? 'Currículo'}</span>
                  <span aria-hidden="true">A4 · 1/1</span>
                </p>
                <h3 className="text-ds-title1 text-ds-fg">{data.name}</h3>
                <p className="text-ds-subheadline font-medium text-ds-fg-secondary">{data.headline}</p>
                <p className="flex flex-wrap gap-x-10 font-ds-mono text-ds-caption2 text-ds-fg-muted">
                  {data.contact.map((item, indice) => (
                    <span key={item} className="flex gap-10">
                      {indice > 0 && <span aria-hidden="true">·</span>}
                      {item}
                    </span>
                  ))}
                </p>
              </header>

              <Parte titulo="Resumo">
                <p className="text-ds-caption1 text-ds-fg-secondary">{bloco(data.summary)}</p>
              </Parte>

              <Parte titulo="Experiência">
                <div className="flex flex-col gap-14">
                  {data.experience.map((item) => (
                    <div key={`${item.role}-${item.company}`} className="flex flex-col gap-6">
                      <div className="flex items-baseline justify-between gap-12">
                        <p className="text-ds-footnote font-semibold text-ds-fg">
                          {item.role} <span className="font-normal text-ds-fg-muted">· {item.company}</span>
                        </p>
                        <p className="shrink-0 font-ds-mono text-ds-caption2 text-ds-fg-subtle">{item.period}</p>
                      </div>
                      <ul role="list" className="flex flex-col gap-4 text-ds-caption1 text-ds-fg-secondary">
                        {item.bullets.map((linha, indice) => (
                          <li key={indice} className="flex gap-6">
                            <span aria-hidden="true" className="text-ds-fg-subtle">
                              •
                            </span>
                            {/* Recuo maior: o número precisa passar por cima do marcador da lista até a margem. */}
                            <span className="min-w-0 flex-1">{bloco(linha, 36)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Parte>

              <Parte titulo="Formação">
                <div className="flex flex-col gap-6">
                  {data.education.map((item) => (
                    <div key={item.course} className="flex items-baseline justify-between gap-12">
                      <p className="text-ds-caption1 text-ds-fg">
                        <span className="font-semibold">{item.course}</span> <span className="text-ds-fg-muted">· {item.school}</span>
                      </p>
                      <p className="shrink-0 font-ds-mono text-ds-caption2 text-ds-fg-subtle">{item.period}</p>
                    </div>
                  ))}
                </div>
              </Parte>

              <Parte titulo="Habilidades">
                <ul role="list" className="flex flex-wrap gap-6">
                  {data.skills.map((habilidade) => {
                    const { text, changed } = normalizar(habilidade)
                    const destacar = Boolean(changed) && mostrar
                    return (
                      <li
                        key={text}
                        className={cn(
                          'flex h-20 items-center gap-4 rounded-ds-xs px-6 font-ds-mono text-ds-caption2 font-medium',
                          destacar ? 'ds-espectro-borda text-ds-fg' : 'border border-ds-border text-ds-fg-secondary',
                        )}
                      >
                        {destacar && <Mais />}
                        {text}
                        {destacar && <span className="sr-only"> (adicionada pelo Fitcheck)</span>}
                      </li>
                    )
                  })}
                </ul>
              </Parte>
            </article>
          </div>
        </div>
      </div>

      {mudancas > 0 && mostrar && (
        <p className="flex items-center gap-8 border-t border-ds-border bg-ds-surface px-16 py-10 text-ds-caption1 text-ds-fg-muted">
          <span className="ds-espectro-trecho shrink-0 px-6 py-2 font-ds-mono text-ds-caption2 font-medium text-ds-fg">Trecho reescrito</span>
          Só o que está marcado mudou. O resto é o seu texto original.
        </p>
      )}
    </div>
  )
}

function Parte({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex items-center gap-10">
        <h4 className="ds-rotulo">{titulo}</h4>
        <span aria-hidden="true" className="ds-costura flex-1" />
      </div>
      {children}
    </section>
  )
}

function Mais() {
  return (
    <svg
      aria-hidden="true"
      width="8"
      height="8"
      viewBox="0 0 8 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      className="shrink-0"
    >
      <path d="M4 1v6M1 4h6" />
    </svg>
  )
}

type AlteradoProps = { destacar: boolean; posicao: number; origem?: string; /** Distância do número até o trecho, em px. */ recuo: number; children: ReactNode }

/** Trecho reescrito: fundo em espectro suave, número na margem esquerda e, se houver, a nota de origem na margem direita. */
function Alterado({ destacar, posicao, origem, recuo, children }: AlteradoProps) {
  if (!destacar) return <span>{children}</span>

  return (
    <span className="ds-espectro-trecho relative block px-6 py-2 text-ds-fg">
      <span aria-hidden="true" className="absolute top-2 font-ds-mono text-ds-caption2 text-ds-fg-subtle" style={{ left: -recuo }}>
        {numero(posicao)}
      </span>
      <span className="sr-only">Trecho reescrito: </span>
      {children}
      {origem && (
        <span className="absolute top-0 left-full flex items-start" style={{ width: RECUO + MARGEM }}>
          <span aria-hidden="true" className="ds-costura mt-10 shrink-0" style={{ width: RECUO + 12 }} />
          <span className="ml-6 flex gap-6 rounded-ds-xs border border-ds-border bg-ds-surface px-8 py-4 font-ds-mono text-ds-caption2 text-ds-fg-secondary">
            <span aria-hidden="true" className="text-ds-fg-subtle">
              {numero(posicao)}
            </span>
            <span>
              <span className="sr-only">Origem: </span>
              {origem}
            </span>
          </span>
        </span>
      )}
    </span>
  )
}
