import { ClipboardText, CloseCircle, Link21, TextalignLeft } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useId, useLayoutEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { curvaVaiEVolta, duracao, molaSuave, transicao } from '../tokens/motion'
import { Button } from './Button'
import { Field, caixaBase, caixaDesabilitada, caixaErro, caixaNormal } from './Field'
import { Icon } from './Icon'

export type VagaKind = 'link' | 'text'

const COMECO_DE_LINK = /^(https?:\/\/|www\.)/i
const DOMINIO_SOLTO = /^[\w-]+(\.[\w-]+)+(\/\S*)?$/

/** Sem espaços e com cara de endereço é link; todo o resto é o texto da vaga. */
function lerVaga(valor: string): { tipo: VagaKind | null; valido: boolean } {
  const limpo = valor.trim()
  if (!limpo) return { tipo: null, valido: true }
  if (/\s/.test(limpo) || !(COMECO_DE_LINK.test(limpo) || DOMINIO_SOLTO.test(limpo))) return { tipo: 'text', valido: true }
  try {
    const { hostname } = new URL(/^https?:\/\//i.test(limpo) ? limpo : `https://${limpo}`)
    return { tipo: 'link', valido: /^[\w-]+(\.[\w-]+)*\.[a-z]{2,}$/i.test(hostname) }
  } catch {
    return { tipo: 'link', valido: false }
  }
}

const selos: Record<VagaKind, string> = { link: 'Link', text: 'Texto' }

const numero = new Intl.NumberFormat('pt-BR')

export type CampoVagaProps = {
  value?: string
  defaultValue?: string
  /** Recebe o valor e o que foi detectado: `link`, `text` ou `null` quando vazio. */
  onValueChange?: (value: string, kind: VagaKind | null) => void
  label?: ReactNode
  hint?: ReactNode
  /** Mensagem de erro de fora (vaga fora do ar, por exemplo). Link incompleto o próprio campo acusa ao perder o foco. */
  error?: ReactNode
  /** Vaga sendo lida: trava a edição e mostra "Lendo a vaga…". */
  loading?: boolean
  disabled?: boolean
  required?: boolean
  placeholder?: string
  /** Limite de caracteres do texto colado. */
  maxLength?: number
  /** Altura mínima, em linhas. O campo cresce com o conteúdo. */
  rows?: number
  id?: string
  name?: string
  className?: string
  /** Classes da caixa (borda e fundo). */
  boxClassName?: string
  ref?: Ref<HTMLTextAreaElement>
}

/**
 * Campo de colar a vaga. Aceita o link ou o texto do anúncio e descobre sozinho qual dos dois chegou,
 * trocando o selo no rodapé. Enquanto a vaga é lida, um feixe com o espectro varre o campo.
 */
export function CampoVaga({
  value,
  defaultValue = '',
  onValueChange,
  label = 'Vaga',
  hint,
  error,
  loading = false,
  disabled = false,
  required,
  placeholder = 'Cole o link ou o texto da vaga',
  maxLength = 8000,
  rows = 3,
  id: idExterno,
  name,
  className,
  boxClassName,
  ref,
}: CampoVagaProps) {
  const reduzir = useReducedMotion()
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const campo = useRef<HTMLTextAreaElement | null>(null)
  const [interno, setInterno] = useState(defaultValue)
  const [tocado, setTocado] = useState(false)
  const texto = value ?? interno
  const { tipo, valido } = lerVaga(texto)

  const erro = error || (tocado && !valido ? 'Esse link parece incompleto. Confira o endereço ou cole o texto da vaga.' : undefined)
  const invalido = Boolean(erro)
  const parado = disabled || loading
  const mensagem = erro && erro !== true ? `${id}-erro` : hint ? `${id}-dica` : undefined

  useLayoutEffect(() => {
    const no = campo.current
    if (!no) return
    no.style.height = 'auto'
    no.style.height = `${Math.min(no.scrollHeight, 240)}px`
    no.style.overflowY = no.scrollHeight > 240 ? 'auto' : 'hidden'
  }, [texto])

  const ligar = (no: HTMLTextAreaElement | null) => {
    campo.current = no
    if (typeof ref === 'function') ref(no)
    else if (ref) ref.current = no
  }

  const definir = (novo: string) => {
    const cortado = novo.slice(0, maxLength)
    setInterno(cortado)
    onValueChange?.(cortado, lerVaga(cortado).tipo)
  }

  const colar = async () => {
    try {
      const copiado = await navigator.clipboard.readText()
      if (copiado.trim()) {
        definir(copiado.trim())
        setTocado(true)
      }
    } catch {
      // Sem permissão para ler a área de transferência: o foco vai para o campo e a pessoa cola pelo teclado.
    }
    campo.current?.focus()
  }

  const limpar = () => {
    definir('')
    setTocado(false)
    campo.current?.focus()
  }

  return (
    <Field id={id} label={label} hint={hint} error={erro} required={required} disabled={disabled} className={className}>
      <div
        className={cn(
          caixaBase,
          'flex-col rounded-ds-md text-ds-subheadline',
          disabled ? caixaDesabilitada : invalido ? caixaErro : caixaNormal,
          boxClassName,
        )}
      >
        <textarea
          ref={ligar}
          id={id}
          name={name}
          data-campo=""
          rows={rows}
          value={texto}
          maxLength={maxLength}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={loading}
          required={required}
          spellCheck={tipo === 'link' ? false : undefined}
          aria-invalid={invalido || undefined}
          aria-busy={loading || undefined}
          aria-describedby={mensagem}
          onChange={(evento) => definir(evento.target.value)}
          onBlur={() => setTocado(true)}
          className={cn(
            'block w-full min-w-0 resize-none bg-transparent px-14 pt-12 pb-8 outline-none placeholder:text-ds-fg-subtle',
            'disabled:cursor-not-allowed disabled:placeholder:text-ds-fg-disabled',
            loading && 'text-ds-fg-muted',
          )}
        />

        {/* Feixe de leitura: vai e volta sobre o campo enquanto a vaga é lida. Sem movimento, o divisor acende no lugar. */}
        {loading && !reduzir && (
          <span aria-hidden="true" data-feixe="" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ borderRadius: 'inherit' }}>
            <motion.span
              initial={{ left: '0%', opacity: 0 }}
              animate={{ left: '100%', opacity: 1 }}
              transition={{
                left: { duration: 1.6, ease: curvaVaiEVolta, repeat: Infinity, repeatType: 'mirror' },
                opacity: transicao(),
              }}
              className="absolute inset-y-0 flex w-48 -translate-x-1/2 justify-center"
              style={{
                backgroundImage:
                  'linear-gradient(90deg, transparent, color-mix(in srgb, var(--ds-espectro-violeta) 14%, transparent), transparent)',
              }}
            >
              <span className="h-full w-px" style={{ backgroundImage: 'linear-gradient(to bottom, var(--ds-espectro-pontos))' }} />
            </motion.span>
          </span>
        )}

        <div aria-hidden="true" className={cn('mx-14', loading && reduzir ? 'h-px bg-ds-espectro' : 'ds-costura')} />

        <div className="flex min-h-48 items-center justify-between gap-12 py-8 pr-8 pl-14">
          <div role="status" className="flex min-w-0 items-center">
            <AnimatePresence mode="popLayout" initial={false}>
              {loading ? (
                <motion.span
                  key="lendo"
                  initial={reduzir ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: transicao(duracao.instante) }}
                  transition={transicao()}
                  className="flex items-center gap-8 text-ds-footnote text-ds-fg-muted"
                >
                  <span className="size-6 rounded-ds-full bg-ds-espectro-diagonal motion-safe:animate-ds-pulso" />
                  Lendo a vaga…
                </motion.span>
              ) : tipo ? (
                <motion.span
                  key={tipo}
                  initial={reduzir ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: transicao(duracao.instante) }}
                  transition={molaSuave}
                  className={cn(
                    'ds-rotulo flex h-24 items-center gap-6 rounded-ds-xs border border-ds-border bg-ds-bg-subtle pr-8 pl-6',
                    disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-secondary',
                  )}
                >
                  <Icon icon={tipo === 'link' ? Link21 : TextalignLeft} size={14} className={disabled ? undefined : 'text-ds-brand-fg'} />
                  <span className="sr-only">Detectado: </span>
                  {selos[tipo]}
                </motion.span>
              ) : (
                <motion.span
                  key="vazio"
                  initial={reduzir ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: transicao(duracao.instante) }}
                  transition={transicao()}
                  className={cn('text-ds-footnote', disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-subtle')}
                >
                  Aceita link ou texto
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="flex shrink-0 items-center gap-8">
            {tipo === 'text' && (
              <span aria-hidden="true" className={cn('font-ds-mono text-ds-caption1', disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted')}>
                {numero.format(texto.length)} / {numero.format(maxLength)}
              </span>
            )}
            {tipo ? (
              <Button variant="ghost" size="sm" leftIcon={CloseCircle} disabled={parado} onClick={limpar}>
                Limpar
              </Button>
            ) : (
              <Button variant="tertiary" size="sm" leftIcon={ClipboardText} disabled={parado} onClick={colar}>
                Colar
              </Button>
            )}
          </div>
        </div>
      </div>
    </Field>
  )
}
