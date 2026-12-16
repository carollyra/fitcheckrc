import { InfoCircle } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { duracao, transicao } from '../tokens/motion'
import { Icon } from './Icon'

export type FieldSize = 'sm' | 'md' | 'lg'

/*
 * Classes da "caixa" dos campos de texto (Input, Textarea, CampoVaga). O controle de dentro leva
 * `data-campo`, e é o foco dele, não o de um botão vizinho, que acende a borda e o halo.
 */
export const caixaBase =
  'group/caixa relative flex w-full border text-ds-fg outline-4 outline-transparent transition-colors duration-200 ease-ds'
export const caixaNormal =
  'border-ds-border-strong bg-ds-surface hover:border-ds-fg-subtle has-[[data-campo]:focus]:border-ds-focus has-[[data-campo]:focus]:outline-ds-focus/20'
export const caixaErro =
  'border-ds-danger-solid bg-ds-surface has-[[data-campo]:focus]:outline-ds-danger-solid/20'
export const caixaSomenteLeitura = 'border-ds-border bg-ds-bg-subtle has-[[data-campo]:focus]:border-ds-border-strong'
export const caixaDesabilitada = 'cursor-not-allowed border-ds-border bg-ds-bg-muted text-ds-fg-disabled'

const rotulos: Record<FieldSize, string> = {
  sm: 'text-ds-footnote',
  md: 'text-ds-subheadline',
  lg: 'text-ds-subheadline',
}

export type FieldProps = {
  /** Id do controle. Dele saem os ids do rótulo (`-rotulo`), da dica (`-dica`) e do erro (`-erro`). */
  id: string
  label?: ReactNode
  /** Texto de apoio embaixo do controle. Some enquanto houver mensagem de erro. */
  hint?: ReactNode
  /** Mensagem de erro. Com `true`, o campo fica inválido sem mensagem. */
  error?: ReactNode
  required?: boolean
  disabled?: boolean
  size?: FieldSize
  /** Conteúdo à direita do rodapé, como um contador de caracteres. */
  counter?: ReactNode
  /** `label` liga o rótulo ao controle por htmlFor. `span` serve a grupos, que usam aria-labelledby. */
  labelAs?: 'label' | 'span'
  className?: string
  children: ReactNode
}

/**
 * Base dos campos de formulário: rótulo em cima, controle no meio, dica ou erro embaixo.
 * Quem usa liga a mensagem ao controle com `aria-describedby` apontando para `id-erro` ou `id-dica`.
 */
export function Field({
  id,
  label,
  hint,
  error,
  required = false,
  disabled = false,
  size = 'md',
  counter,
  labelAs = 'label',
  className,
  children,
}: FieldProps) {
  const reduzir = useReducedMotion()
  const mensagemDeErro = error && error !== true ? error : null
  const classesDoRotulo = cn('font-medium', rotulos[size], disabled ? 'text-ds-fg-disabled' : 'text-ds-fg')
  const asterisco = required && (
    <span aria-hidden="true" className="ml-2 text-ds-danger-fg">
      *
    </span>
  )

  return (
    <div className={cn('flex w-full min-w-0 flex-col gap-6', className)}>
      {label &&
        (labelAs === 'label' ? (
          <label id={`${id}-rotulo`} htmlFor={id} className={classesDoRotulo}>
            {label}
            {asterisco}
          </label>
        ) : (
          <span id={`${id}-rotulo`} className={classesDoRotulo}>
            {label}
            {asterisco}
          </span>
        ))}
      {children}
      {(mensagemDeErro || hint || counter) && (
        <div className="flex items-start justify-between gap-12 text-ds-footnote">
          {mensagemDeErro ? (
            <motion.p
              id={`${id}-erro`}
              initial={reduzir ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transicao(duracao.rapida)}
              className="flex min-w-0 gap-4 text-ds-danger-fg"
            >
              <Icon icon={InfoCircle} size={14} className="mt-2" />
              <span className="min-w-0">{mensagemDeErro}</span>
            </motion.p>
          ) : hint ? (
            <p id={`${id}-dica`} className={cn('min-w-0', disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted')}>
              {hint}
            </p>
          ) : (
            <span />
          )}
          {counter && <div className="shrink-0 text-ds-fg-muted">{counter}</div>}
        </div>
      )}
    </div>
  )
}
