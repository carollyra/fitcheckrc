import { Add, CloseCircle, Danger, InfoCircle, Notification, TickCircle } from 'iconsax-react'
import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon, type Glifo } from './Icon'

export type AlertTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral'

const tons: Record<AlertTone, { caixa: string; icone: string; glifo: Glifo }> = {
  info: { caixa: 'border-ds-info-borda bg-ds-info-tint', icone: 'text-ds-info-texto', glifo: InfoCircle },
  success: { caixa: 'border-ds-sucesso-borda bg-ds-sucesso-tint', icone: 'text-ds-sucesso-texto', glifo: TickCircle },
  warning: { caixa: 'border-ds-alerta-borda bg-ds-alerta-tint', icone: 'text-ds-alerta-texto', glifo: Danger },
  danger: { caixa: 'border-ds-erro-borda bg-ds-erro-tint', icone: 'text-ds-erro-texto', glifo: CloseCircle },
  neutral: { caixa: 'border-ds-hairline bg-ds-recessed', icone: 'text-ds-subtle', glifo: Notification },
}

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  tone?: AlertTone
  title?: ReactNode
  /** Troca o ícone do tom. `false` tira o ícone. */
  icon?: Glifo | false
  /** Botões ou links embaixo do texto. */
  actions?: ReactNode
  /** Com esta prop, aparece o botão de fechar. Quem usa decide tirar o aviso da tela. */
  onClose?: () => void
  /** Texto do aviso. */
  children?: ReactNode
}

/**
 * @deprecated Use Banner, que tem ação adaptada à variante, tamanho compacto e saída suave.
 *
 * Aviso em linha, dentro do fluxo da página. `danger` e `warning` interrompem o leitor de tela
 * (`role="alert"`); os outros tons esperam a vez (`role="status"`).
 */
export function Alert({ tone = 'info', title, icon, actions, onClose, role, className, children, ...resto }: AlertProps) {
  const tom = tons[tone]
  const glifo = icon === false ? null : (icon ?? tom.glifo)

  return (
    <div
      role={role ?? (tone === 'danger' || tone === 'warning' ? 'alert' : 'status')}
      className={cn('flex w-full gap-12 rounded-ds-md border p-16 font-ds-sans text-ds-strong', tom.caixa, className)}
      {...resto}
    >
      {glifo && (
        <span className={cn('flex h-20 items-center', tom.icone)}>
          <Icon icon={glifo} size={20} variant="Bold" />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {title && <p className="text-ds-legenda font-semibold text-ds-strong">{title}</p>}
        {children && <div className="text-ds-legenda text-ds-default">{children}</div>}
        {actions && <div className="mt-10 flex flex-wrap items-center gap-8">{actions}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          aria-label="Fechar aviso"
          onClick={onClose}
          className="ds-foco -m-6 flex size-32 shrink-0 cursor-pointer items-center justify-center rounded-ds-full text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed"
        >
          <Icon icon={Add} size={24} className="rotate-45" />
        </button>
      )}
    </div>
  )
}
