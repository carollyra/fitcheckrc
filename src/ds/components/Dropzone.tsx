import { CloseCircle, Danger, DocumentText, DocumentUpload, Refresh2, TickCircle, Trash } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useId, useRef, useState, type ChangeEvent, type DragEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { molaBrincalhona, molaSuave } from '../tokens/motion'
import { Button } from './Button'
import { Icon } from './Icon'

export type DropzoneStatus = 'idle' | 'dragging' | 'uploading' | 'success' | 'error'
export type DropzoneFile = { name: string; size: number }

const fundos: Record<DropzoneStatus, string> = {
  idle: 'bg-ds-bg-subtle hover:bg-ds-bg-muted',
  dragging: 'bg-ds-brand-subtle',
  uploading: 'border border-ds-border bg-ds-surface',
  success: 'border border-ds-border bg-ds-surface',
  error: 'border border-ds-danger-border bg-ds-danger-bg',
}

function tamanhoLegivel(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB`
}

/** Confere o arquivo contra a lista do `accept`: extensões (.pdf), tipos (application/pdf) ou famílias (image/*). */
function tipoAceito(arquivo: File, accept?: string) {
  if (!accept) return true
  const nome = arquivo.name.toLowerCase()
  return accept
    .split(',')
    .map((regra) => regra.trim().toLowerCase())
    .some((regra) =>
      regra.startsWith('.') ? nome.endsWith(regra) : regra.endsWith('/*') ? arquivo.type.startsWith(regra.slice(0, -1)) : arquivo.type === regra,
    )
}

export type DropzoneProps = {
  /** Controla o estado de fora. Sem ela, o componente vai sozinho de vazio para enviado (ou erro de validação). */
  status?: DropzoneStatus
  /** Arquivo mostrado em `uploading` e `success`. Sem ela, vale o último arquivo escolhido. */
  file?: DropzoneFile | null
  /** Progresso do envio, de 0 a 100. */
  progress?: number
  /** Mensagem do estado de erro. */
  error?: ReactNode
  /** Tipos aceitos, como no input nativo: ".pdf,.docx" ou "application/pdf". */
  accept?: string
  /** Tamanho máximo, em bytes. */
  maxSize?: number
  disabled?: boolean
  /** Chamado com o arquivo já validado contra `accept` e `maxSize`. */
  onFileSelect?: (file: File) => void
  /** Remover o arquivo enviado ou cancelar o envio. */
  onRemove?: () => void
  /** Tentar de novo depois de um erro de envio. Sem ela, o botão reabre o seletor de arquivos. */
  onRetry?: () => void
  title?: ReactNode
  /** Linha de apoio: formatos e tamanho aceitos. */
  hint?: ReactNode
  id?: string
  name?: string
  className?: string
}

/** Área de upload do currículo. Aceita arrastar, clicar e teclado, porque por baixo há um input de arquivo de verdade. */
export function Dropzone({
  status,
  file,
  progress = 0,
  error,
  accept,
  maxSize,
  disabled = false,
  onFileSelect,
  onRemove,
  onRetry,
  title,
  hint,
  id: idExterno,
  name,
  className,
}: DropzoneProps) {
  const reduzir = useReducedMotion()
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const entrada = useRef<HTMLInputElement>(null)
  const dentro = useRef(0)
  const [escolhido, setEscolhido] = useState<File | null>(null)
  const [falha, setFalha] = useState<string | null>(null)
  const [arrastando, setArrastando] = useState(false)

  const base: DropzoneStatus = falha ? 'error' : (status ?? (escolhido ? 'success' : 'idle'))
  const estado: DropzoneStatus = arrastando && base !== 'uploading' ? 'dragging' : base
  const aberto = estado === 'idle' || estado === 'dragging'
  const arquivo = file ?? escolhido
  const porcento = Math.round(Math.min(100, Math.max(0, progress)))

  const receber = (novo: File | undefined) => {
    if (!novo) return
    if (!tipoAceito(novo, accept)) {
      setEscolhido(null)
      setFalha('Esse formato não entra no provador. Envie um arquivo ' + (accept ?? '').replaceAll(',', ', ') + '.')
      return
    }
    if (maxSize !== undefined && novo.size > maxSize) {
      setEscolhido(null)
      setFalha(`O arquivo tem ${tamanhoLegivel(novo.size)}. O limite é ${tamanhoLegivel(maxSize)}.`)
      return
    }
    setFalha(null)
    setEscolhido(novo)
    onFileSelect?.(novo)
  }

  const aoEscolher = (evento: ChangeEvent<HTMLInputElement>) => {
    receber(evento.target.files?.[0])
    // Limpa o input para o mesmo arquivo poder ser escolhido de novo depois de removido.
    evento.target.value = ''
  }

  const comArquivos = (evento: DragEvent) => Array.from(evento.dataTransfer.types).includes('Files')

  // dragenter e dragleave disparam a cada filho atravessado; a contagem diz se o arquivo ainda está sobre a área.
  const aoEntrar = (evento: DragEvent) => {
    if (disabled || !comArquivos(evento)) return
    evento.preventDefault()
    dentro.current += 1
    setArrastando(true)
  }
  const aoSair = () => {
    dentro.current = Math.max(0, dentro.current - 1)
    if (dentro.current === 0) setArrastando(false)
  }
  const aoSoltar = (evento: DragEvent) => {
    if (disabled || !comArquivos(evento)) return
    evento.preventDefault()
    dentro.current = 0
    setArrastando(false)
    if (base !== 'uploading') receber(evento.dataTransfer.files[0])
  }

  const remover = () => {
    setEscolhido(null)
    setFalha(null)
    onRemove?.()
    entrada.current?.focus()
  }

  const tentarDeNovo = () => {
    if (!falha && onRetry) return onRetry()
    setFalha(null)
    entrada.current?.click()
  }

  const dicaPadrao = [accept?.replaceAll('.', '').replaceAll(',', ', ').toUpperCase(), maxSize !== undefined && `até ${tamanhoLegivel(maxSize)}`]
    .filter(Boolean)
    .join(', ')
  const dica = hint ?? dicaPadrao

  const medalha = 'flex size-40 shrink-0 items-center justify-center rounded-ds-sm border border-ds-border bg-ds-surface'

  return (
    <div
      onDragEnter={aoEntrar}
      onDragOver={(evento) => !disabled && comArquivos(evento) && evento.preventDefault()}
      onDragLeave={aoSair}
      onDrop={aoSoltar}
      data-status={estado}
      className={cn(
        'group/zona relative flex min-h-160 w-full flex-col justify-center rounded-ds-lg transition-colors duration-200 ease-ds',
        'has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-ds-focus',
        disabled ? 'bg-ds-bg-muted' : fundos[estado],
        className,
      )}
    >
      <input
        ref={entrada}
        id={id}
        name={name}
        type="file"
        accept={accept}
        disabled={disabled}
        tabIndex={aberto ? undefined : -1}
        aria-describedby={dica && aberto ? `${id}-dica` : undefined}
        onChange={aoEscolher}
        className="sr-only"
      />

      {aberto && (
        <>
          {/* Borda de pesponto: parada quando vazio, costurando em volta enquanto o arquivo está sobre a área. */}
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none">
            <rect
              x="1"
              y="1"
              rx="19"
              style={{ width: 'calc(100% - 2px)', height: 'calc(100% - 2px)' }}
              strokeWidth={estado === 'dragging' ? 2 : 1.5}
              strokeDasharray="8 6"
              strokeLinecap="round"
              className={cn(
                'transition-colors duration-200 ease-ds',
                disabled ? 'stroke-ds-border' : estado === 'dragging' ? 'stroke-ds-brand' : 'stroke-ds-border-strong group-hover/zona:stroke-ds-fg-subtle',
              )}
            >
              {estado === 'dragging' && !reduzir && (
                <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="0.5s" repeatCount="indefinite" />
              )}
            </rect>
          </svg>

          <label
            htmlFor={id}
            className={cn(
              'relative flex flex-1 flex-col items-center justify-center gap-12 p-24 text-center',
              disabled ? 'cursor-not-allowed' : 'cursor-pointer',
            )}
          >
            <motion.span
              animate={estado === 'dragging' && !reduzir ? { y: -6, rotate: -8, scale: 1.12 } : { y: 0, rotate: 0, scale: 1 }}
              transition={molaBrincalhona}
              className={cn(
                'flex size-48 items-center justify-center rounded-ds-md border bg-ds-surface shadow-ds-1',
                disabled ? 'border-ds-border text-ds-fg-disabled' : estado === 'dragging' ? 'border-ds-brand text-ds-brand-fg' : 'border-ds-border text-ds-fg-secondary',
              )}
            >
              <Icon icon={DocumentUpload} size={24} />
            </motion.span>
            <span className="flex flex-col gap-2">
              <span className={cn('text-ds-subheadline font-medium', disabled ? 'text-ds-fg-disabled' : 'text-ds-fg')}>
                {estado === 'dragging'
                  ? 'Pode soltar, a gente segura'
                  : (title ?? (
                      <>
                        Arraste seu currículo ou <span className={disabled ? undefined : 'text-ds-brand-fg'}>escolha um arquivo</span>
                      </>
                    ))}
              </span>
              {dica && (
                <span id={`${id}-dica`} className={cn('text-ds-footnote', disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted')}>
                  {dica}
                </span>
              )}
            </span>
          </label>
        </>
      )}

      {estado === 'uploading' && (
        <div className="flex items-center gap-12 p-20">
          <span className={cn(medalha, 'text-ds-fg-secondary')}>
            <Icon icon={DocumentText} size={20} />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <div className="flex items-baseline justify-between gap-12">
              <span className="truncate text-ds-subheadline font-medium text-ds-fg">{arquivo?.name ?? 'Arquivo'}</span>
              <span className="shrink-0 text-ds-footnote text-ds-fg-muted">{porcento}%</span>
            </div>
            <div
              role="progressbar"
              aria-label={`Enviando ${arquivo?.name ?? 'arquivo'}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={porcento}
              className="h-4 overflow-hidden rounded-ds-full bg-ds-border"
            >
              <motion.div
                initial={false}
                animate={{ width: `${porcento}%` }}
                transition={reduzir ? { duration: 0 } : molaSuave}
                className="h-full rounded-ds-full bg-ds-brand"
              />
            </div>
            <span className="text-ds-footnote text-ds-fg-muted">Enviando…</span>
          </div>
          <Button variant="ghost" size="sm" iconOnly={CloseCircle} aria-label="Cancelar envio" onClick={remover} />
        </div>
      )}

      {estado === 'success' && (
        <div className="flex items-center gap-12 p-20">
          <span className={cn(medalha, 'relative text-ds-fg-secondary')}>
            <Icon icon={DocumentText} size={20} />
            <motion.span
              initial={reduzir ? false : { scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={molaBrincalhona}
              className="absolute -right-6 -bottom-6 flex rounded-ds-full bg-ds-surface text-ds-success-solid"
            >
              <Icon icon={TickCircle} size={16} variant="Bold" />
            </motion.span>
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="truncate text-ds-subheadline font-medium text-ds-fg">{arquivo?.name ?? 'Arquivo'}</span>
            <span role="status" className="text-ds-footnote text-ds-fg-muted">
              {arquivo ? `${tamanhoLegivel(arquivo.size)}, enviado` : 'Enviado'}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconOnly={Trash}
            disabled={disabled}
            aria-label={`Remover ${arquivo?.name ?? 'arquivo'}`}
            onClick={remover}
          />
        </div>
      )}

      {estado === 'error' && (
        <div className="flex flex-wrap items-center gap-12 p-20">
          <span className={cn(medalha, 'border-ds-danger-border text-ds-danger-fg')}>
            <Icon icon={Danger} size={20} />
          </span>
          <div role="alert" className="flex min-w-144 flex-1 flex-col gap-2">
            <span className="text-ds-subheadline font-medium text-ds-fg">Não deu para enviar</span>
            <span className="text-ds-footnote text-ds-danger-fg">{falha ?? error ?? 'Algo saiu do lugar no caminho. Tente outra vez.'}</span>
          </div>
          <Button variant="tertiary" size="sm" leftIcon={Refresh2} disabled={disabled} onClick={tentarDeNovo}>
            Tentar de novo
          </Button>
        </div>
      )}
    </div>
  )
}
