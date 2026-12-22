import { InfoCircle } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { duracao, transicao } from '../tokens/motion'
import { Icon } from './Icon'

export type GrupoDeOpcoesProps = {
  /** Id do grupo. Dele saem os ids da legenda (`-legenda`), da descrição (`-dica`) e do erro (`-erro`). */
  id: string
  /** Papel do grupo. O fieldset já é um grupo; o Radio troca por `radiogroup`. */
  role?: 'radiogroup'
  legend: ReactNode
  hideLegend?: boolean
  description?: ReactNode
  /** Mensagem de erro. Com `true`, o grupo fica inválido sem mensagem. */
  error?: ReactNode
  disabled?: boolean
  required?: boolean
  orientation?: 'vertical' | 'horizontal'
  /** Opções em cartão: na horizontal, dividem a largura por igual. */
  card?: boolean
  className?: string
  children: ReactNode
}

/**
 * Casca dos grupos de Checkbox, Radio e Switch: um fieldset com a legenda em cima, as opções no meio
 * e a descrição ou o erro embaixo, com o erro no lugar da descrição.
 */
export function GrupoDeOpcoes({
  id,
  role,
  legend,
  hideLegend = false,
  description,
  error,
  disabled = false,
  required,
  orientation = 'vertical',
  card = false,
  className,
  children,
}: GrupoDeOpcoesProps) {
  const reduzir = useReducedMotion()
  const mensagemDeErro = error && error !== true ? error : null
  const descritoPor = mensagemDeErro ? `${id}-erro` : description ? `${id}-dica` : undefined

  return (
    <fieldset
      id={id}
      role={role}
      aria-labelledby={role ? `${id}-legenda` : undefined}
      aria-describedby={descritoPor}
      aria-invalid={role && error ? true : undefined}
      aria-required={role && required ? true : undefined}
      aria-orientation={role ? orientation : undefined}
      className={cn('m-0 w-full min-w-0 border-0 p-0', className)}
    >
      <legend
        id={`${id}-legenda`}
        className={hideLegend ? 'sr-only' : cn('mb-12 p-0 text-ds-legenda font-medium', disabled ? 'text-ds-placeholder' : 'text-ds-strong')}
      >
        {legend}
        {required && (
          <span aria-hidden="true" className="ml-2 text-ds-erro-texto">
            *
          </span>
        )}
      </legend>
      <div
        className={cn(
          'flex',
          orientation === 'vertical' ? 'flex-col' : 'flex-wrap',
          card ? 'gap-12' : orientation === 'vertical' ? 'gap-12' : 'gap-x-24 gap-y-12',
          card && orientation === 'horizontal' && '*:min-w-[180px] *:flex-1',
        )}
      >
        {children}
      </div>
      {mensagemDeErro ? (
        <motion.p
          id={`${id}-erro`}
          role="alert"
          initial={reduzir ? { opacity: 0 } : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transicao(duracao.rapida)}
          className="mt-10 flex min-w-0 gap-4 text-ds-legenda text-ds-erro-texto"
        >
          <Icon icon={InfoCircle} size={14} className="mt-[3px]" />
          <span className="min-w-0">{mensagemDeErro}</span>
        </motion.p>
      ) : (
        description && (
          <p id={`${id}-dica`} className={cn('mt-10 text-ds-legenda', disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>
            {description}
          </p>
        )
      )}
    </fieldset>
  )
}

/** Classes do cartão que envolve um Checkbox ou Radio com `appearance="card"`. */
export function classesDoCartao({ marcado, disabled, invalido }: { marcado: boolean; disabled: boolean; invalido: boolean }) {
  return cn(
    'w-full rounded-ds-md border p-16 transition-colors duration-200 ease-ds',
    'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ds-focus',
    disabled
      ? 'border-ds-hairline bg-ds-recessed'
      : marcado
        ? 'border-ds-brand bg-ds-brand-tint'
        : invalido
          ? 'border-ds-erro bg-ds-base'
          : 'border-ds-line bg-ds-base hover:border-ds-subtle',
  )
}
