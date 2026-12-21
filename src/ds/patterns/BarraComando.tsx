import { ArrowUp, Magicpen } from 'iconsax-react'
import { useId, useState, type FormEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import { Icon, type Glifo } from '../components/Icon'
import { Kbd } from '../components/Kbd'

export type SugestaoComando = {
  value: string
  label: string
  icon?: Glifo
}

export type BarraComandoProps = {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Chamado ao enviar, pelo botão ou pelo Enter. */
  onSubmit?: (value: string) => void
  placeholder?: string
  /** Nome do campo para leitores de tela. */
  label?: string
  icon?: Glifo
  /** Teclas do atalho de envio, mostradas ao lado do botão. `null` esconde. */
  shortcut?: string[] | null
  /** Texto curto no rodapé da barra, à esquerda: estado do pedido, contexto, dica. */
  hint?: ReactNode
  suggestions?: SugestaoComando[]
  /** Sugestão acesa com a borda vinho: é a que o Fitcheck está atendendo. */
  activeSuggestion?: string
  onSuggestionSelect?: (value: string) => void
  /** Nome do grupo de sugestões para leitores de tela. */
  suggestionsLabel?: string
  /** O texto não é editável. O envio continua valendo. */
  readOnly?: boolean
  /** Mostra o cursor no fim do texto, para quando o texto é digitado por demonstração. */
  typing?: boolean
  disabled?: boolean
  submitLabel?: string
  className?: string
}

const texto = 'text-ds-callout text-ds-fg'

/**
 * Barra de comando do chat de edição: campo de duas linhas com ícone, atalho e botão de enviar,
 * e sugestões clicáveis embaixo. Enter envia, Shift+Enter quebra a linha.
 */
export function BarraComando({
  value,
  defaultValue = '',
  onValueChange,
  onSubmit,
  placeholder = 'Peça um ajuste…',
  label = 'Pedido de ajuste',
  icon = Magicpen,
  shortcut = ['↵'],
  hint,
  suggestions,
  activeSuggestion,
  onSuggestionSelect,
  suggestionsLabel = 'Sugestões de ajuste',
  readOnly = false,
  typing = false,
  disabled = false,
  submitLabel = 'Enviar pedido',
  className,
}: BarraComandoProps) {
  const id = useId()
  const [interno, setInterno] = useState(defaultValue)
  const atual = value ?? interno
  const vazio = atual.trim() === ''

  const mudar = (novo: string) => {
    if (value === undefined) setInterno(novo)
    onValueChange?.(novo)
  }

  const enviar = (evento?: FormEvent) => {
    evento?.preventDefault()
    if (disabled || vazio) return
    onSubmit?.(atual)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLTextAreaElement>) => {
    if (evento.key !== 'Enter' || evento.shiftKey || evento.nativeEvent.isComposing) return
    evento.preventDefault()
    enviar()
  }

  // Clicar na folga da caixa leva o foco ao campo, como se a caixa inteira fosse o campo.
  const focarCampo = (evento: MouseEvent<HTMLFormElement>) => {
    if ((evento.target as HTMLElement).closest('textarea, button')) return
    evento.preventDefault()
    evento.currentTarget.querySelector('textarea')?.focus()
  }

  return (
    <div className={cn('flex min-w-0 flex-col gap-12 font-ds-sans', className)}>
      <form
        onSubmit={enviar}
        onMouseDown={disabled ? undefined : focarCampo}
        className={cn(
          'flex flex-col gap-8 rounded-ds-lg border bg-ds-surface p-12 shadow-ds-1 transition-colors duration-200 ease-ds',
          disabled
            ? 'border-ds-border bg-ds-bg-muted'
            : 'border-ds-border hover:border-ds-border-strong has-[textarea:focus-visible]:border-ds-brand has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-ds-focus',
        )}
      >
        <div className="flex gap-10 px-4 pt-4">
          <span className="flex h-24 shrink-0 items-center">
            <Icon icon={icon} size={20} className={disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted'} />
          </span>
          <div className="relative min-w-0 flex-1">
            <textarea
              id={`${id}-campo`}
              rows={2}
              value={atual}
              onChange={(evento) => mudar(evento.target.value)}
              onKeyDown={aoTeclar}
              placeholder={placeholder}
              aria-label={label}
              readOnly={readOnly}
              disabled={disabled}
              className={cn(
                'block w-full resize-none bg-transparent outline-none placeholder:text-ds-fg-subtle disabled:cursor-not-allowed disabled:text-ds-fg-disabled disabled:placeholder:text-ds-fg-disabled',
                texto,
                // Durante a digitação quem aparece é a camada de cima, que tem o cursor.
                typing && 'text-transparent placeholder:text-transparent',
              )}
            />
            {typing && (
              <div aria-hidden="true" data-barra-digitando="" className={cn('pointer-events-none absolute inset-0 overflow-hidden wrap-break-word whitespace-pre-wrap', texto)}>
                {atual}
                <span className="ml-px inline-block h-16 w-2 translate-y-2 animate-ds-pulso rounded-ds-full bg-ds-brand motion-reduce:animate-none" />
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-12 pl-4">
          <div className="ds-rotulo min-w-0 truncate">{hint}</div>
          <div className="flex shrink-0 items-center gap-10">
            {shortcut && <Kbd size="sm" keys={shortcut} className="max-sm:hidden" />}
            <Button type="submit" variant="secondary" size="sm" iconOnly={ArrowUp} aria-label={submitLabel} disabled={disabled || vazio} />
          </div>
        </div>
      </form>

      {suggestions && suggestions.length > 0 && (
        <div role="group" aria-label={suggestionsLabel} className="flex flex-wrap gap-8">
          {suggestions.map((sugestao) => {
            const acesa = sugestao.value === activeSuggestion
            return (
              <button
                key={sugestao.value}
                type="button"
                aria-pressed={acesa}
                disabled={disabled}
                data-sugestao={sugestao.value}
                onClick={() => onSuggestionSelect?.(sugestao.value)}
                className={cn(
                  'ds-foco inline-flex h-32 cursor-pointer items-center gap-6 rounded-ds-full px-12 text-ds-footnote font-medium transition-colors duration-200 ease-ds select-none',
                  'disabled:cursor-not-allowed disabled:text-ds-fg-disabled',
                  acesa
                    ? 'border border-ds-brand bg-ds-brand-subtle text-ds-brand-fg'
                    : 'border border-ds-border bg-ds-surface text-ds-fg-muted hover:border-ds-border-strong hover:text-ds-fg active:bg-ds-bg-muted',
                )}
              >
                {sugestao.icon && <Icon icon={sugestao.icon} size={14} />}
                {sugestao.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
