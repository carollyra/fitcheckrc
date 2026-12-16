import { DocumentDownload, DocumentText } from 'iconsax-react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from '../components/Badge'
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
  /** Clique em baixar. Sem ele, o botão não aparece. */
  onDownload?: () => void
  /** Mostra o indicador no botão enquanto o arquivo é gerado. */
  downloading?: boolean
  /** Destaca os trechos alterados. Controlado; use `defaultShowChanges` para o modo não controlado. */
  showChanges?: boolean
  defaultShowChanges?: boolean
  onShowChangesChange?: (mostrar: boolean) => void
  /** Mostra, na margem, a origem de cada mudança ligada ao trecho por uma costura. Some quando falta largura. */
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

const contarMudancas = (dados: DadosCurriculo) =>
  [dados.summary, ...dados.skills, ...dados.experience.flatMap((item) => item.bullets)].filter((trecho) => normalizar(trecho).changed).length

/**
 * Folha do currículo em miniatura fiel, com os trechos ajustados em destaque.
 * A folha tem medida fixa e é escalada por inteiro, então o que se vê é o que sai no PDF.
 */
export function PreviewCurriculo({
  data,
  fileName = 'curriculo.pdf',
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

  const mudancas = contarMudancas(data)
  const comMargem = showOrigins && mostrar && mudancas > 0 && largura >= MINIMO_COM_MARGEM
  const larguraDoPalco = comMargem ? FOLHA + MARGEM : FOLHA
  const escala = largura > 0 ? Math.min(1, largura / larguraDoPalco) : 1

  const bloco = (trecho: TrechoCurriculo, extra?: string) => {
    const { text, changed, origin } = normalizar(trecho)
    const destacar = Boolean(changed) && mostrar
    return (
      <Alterado destacar={destacar} origem={comMargem ? origin : undefined} className={extra}>
        {text}
      </Alterado>
    )
  }

  return (
    <div className={cn('flex w-full min-w-0 flex-col overflow-hidden rounded-ds-lg border border-ds-border bg-ds-bg-muted', className)}>
      <div className="flex flex-wrap items-center gap-x-12 gap-y-8 border-b border-ds-border bg-ds-surface px-16 py-10">
        <span className="flex min-w-0 flex-1 items-center gap-8">
          <span className="flex size-32 shrink-0 items-center justify-center rounded-ds-sm bg-ds-brand-subtle text-ds-brand-fg">
            <Icon icon={DocumentText} size={16} />
          </span>
          <span className="truncate text-ds-footnote font-medium text-ds-fg">{fileName}</span>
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

      <div className="p-16 md:p-24">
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
              className="flex flex-col gap-20 rounded-ds-xs bg-ds-surface-raised text-ds-fg shadow-ds-2"
              style={{ width: FOLHA, minHeight: 842, padding: `${RECUO}px ${RECUO}px` }}
            >
              <header className="flex flex-col gap-4">
                <h3 className="text-ds-title1 text-ds-fg">{data.name}</h3>
                <p className="text-ds-subheadline font-medium text-ds-brand-fg">{data.headline}</p>
                <p className="flex flex-wrap gap-x-10 text-ds-caption1 text-ds-fg-muted">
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
                        <p className="shrink-0 text-ds-caption2 text-ds-fg-subtle">{item.period}</p>
                      </div>
                      <ul role="list" className="flex flex-col gap-4 text-ds-caption1 text-ds-fg-secondary">
                        {item.bullets.map((linha, indice) => (
                          <li key={indice} className="flex gap-6">
                            <span aria-hidden="true" className="text-ds-fg-subtle">
                              •
                            </span>
                            <span className="min-w-0 flex-1">{bloco(linha)}</span>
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
                      <p className="shrink-0 text-ds-caption2 text-ds-fg-subtle">{item.period}</p>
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
                          'flex h-20 items-center gap-4 rounded-ds-xs px-6 text-ds-caption2 font-medium transition-colors duration-200 ease-ds',
                          destacar ? 'bg-ds-success-bg text-ds-success-fg' : 'bg-ds-bg-muted text-ds-fg-secondary',
                        )}
                      >
                        {destacar && <Mais />}
                        {text}
                        {destacar && <span className="sr-only"> (adicionada)</span>}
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
          <Badge variant="success" size="sm">
            <Mais />
            Ajustado
          </Badge>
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
        <h4 className="text-ds-caption2 font-semibold tracking-rotulo text-ds-fg-muted uppercase">{titulo}</h4>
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

type AlteradoProps = { destacar: boolean; origem?: string; className?: string; children: ReactNode }

/** Trecho que mudou: fundo suave, marca de adição na margem esquerda e, se houver, a costura até a origem. */
function Alterado({ destacar, origem, className, children }: AlteradoProps) {
  if (!destacar) return <span className={className}>{children}</span>

  return (
    <span className={cn('relative block rounded-ds-xs bg-ds-success-bg px-6 py-2 text-ds-fg', className)}>
      <span
        aria-hidden="true"
        className="absolute top-2 flex size-14 items-center justify-center rounded-ds-full bg-ds-success-solid text-ds-gray-0"
        style={{ left: -22 }}
      >
        <Mais />
      </span>
      <span className="sr-only">Ajustado: </span>
      {children}
      {origem && (
        <span className="absolute top-0 left-full flex items-start" style={{ width: RECUO + MARGEM }}>
          <span aria-hidden="true" className="ds-costura mt-8 shrink-0" style={{ width: RECUO + 12 }} />
          <span className="-mt-2 ml-6 rounded-ds-xs border border-ds-border bg-ds-surface px-8 py-4 text-ds-caption2 font-medium text-ds-fg-secondary shadow-ds-1">
            <span className="sr-only">Origem: </span>
            {origem}
          </span>
        </span>
      )}
    </span>
  )
}
