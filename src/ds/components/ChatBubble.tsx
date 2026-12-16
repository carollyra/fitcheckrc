import { DocumentText } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'
import { Icon } from './Icon'

export type ChatAuthor = 'user' | 'assistant'
export type ChatAttachment = { name: string; /** Detalhe curto, como tamanho ou tipo do arquivo. */ meta?: string }

const baloes: Record<ChatAuthor, string> = {
  user: 'rounded-br-ds-xs bg-ds-brand text-ds-on-brand',
  assistant: 'rounded-bl-ds-xs bg-ds-bg-muted text-ds-fg',
}

export type ChatBubbleProps = {
  author: ChatAuthor
  /** Troca o texto por três pontos em onda, enquanto a resposta não chega. */
  typing?: boolean
  /** Endereço da foto do autor. Sem foto e com `name`, mostra a inicial. */
  avatar?: string
  name?: string
  /** Hora já formatada, como "14:32". */
  time?: string
  attachments?: ChatAttachment[]
  /** Ações ligadas à mensagem, como um botão "Aplicar". */
  actions?: ReactNode
  /** Entrada com mola ao montar: o usuário vem da direita, o assistente da esquerda. */
  animated?: boolean
  className?: string
  children?: ReactNode
}

/** Balão de conversa da edição por chat. */
export function ChatBubble({
  author,
  typing = false,
  avatar,
  name,
  time,
  attachments,
  actions,
  animated = true,
  className,
  children,
}: ChatBubbleProps) {
  const reduzir = useReducedMotion()
  const doUsuario = author === 'user'
  const temFoto = avatar !== undefined || name !== undefined
  const quem = name ?? (doUsuario ? 'Você' : 'Assistente')
  // Nome, anexos e ações alinham com o balão: pulam a foto (32 + 8) quando ela existe.
  const recuo = temFoto ? (doUsuario ? 'pr-40' : 'pl-40') : undefined

  return (
    <motion.div
      initial={animated && !reduzir ? { opacity: 0, x: doUsuario ? 24 : -24, scale: 0.96 } : false}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={molaSuave}
      style={{ transformOrigin: doUsuario ? 'bottom right' : 'bottom left' }}
      className={cn('flex w-full flex-col gap-6', doUsuario ? 'items-end' : 'items-start', className)}
    >
      {(name || time) && (
        <p className={cn('flex items-baseline gap-6 text-ds-caption1 text-ds-fg-muted', recuo)}>
          {name && <span className="font-medium text-ds-fg-secondary">{name}</span>}
          {time && <time>{time}</time>}
        </p>
      )}

      {/* A foto acompanha a base do balão, não a dos anexos e ações que vêm depois. */}
      <div className={cn('flex max-w-full items-end gap-8', doUsuario && 'flex-row-reverse')}>
        {temFoto &&
          (avatar ? (
            <img src={avatar} alt="" className="size-32 shrink-0 rounded-ds-full bg-ds-bg-muted object-cover" />
          ) : (
            <span
              aria-hidden="true"
              className="flex size-32 shrink-0 items-center justify-center rounded-ds-full bg-ds-brand-subtle text-ds-footnote font-semibold text-ds-brand-fg"
            >
              {quem.charAt(0).toUpperCase()}
            </span>
          ))}

        {typing ? (
          <div className={cn('flex h-40 items-center gap-4 rounded-ds-lg px-16', baloes[author])}>
            <span className="sr-only">{quem} está digitando</span>
            {[0, 1, 2].map((ponto) => (
              <motion.span
                key={ponto}
                aria-hidden="true"
                className="size-6 rounded-ds-full bg-current opacity-60"
                animate={reduzir ? undefined : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.1, ease: 'easeInOut', repeat: Infinity, delay: ponto * 0.14 }}
              />
            ))}
          </div>
        ) : (
          children && (
            <div className={cn('min-w-0 rounded-ds-lg px-16 py-10 text-ds-subheadline wrap-break-word', !temFoto && 'max-w-4/5', baloes[author])}>
              {!name && <span className="sr-only">{quem}: </span>}
              {children}
            </div>
          )
        )}
      </div>

      {attachments && attachments.length > 0 && (
        <ul role="list" aria-label="Anexos" className={cn('flex max-w-full flex-wrap gap-6', doUsuario && 'justify-end', recuo)}>
          {attachments.map((anexo) => (
            <li
              key={anexo.name}
              className="flex max-w-full items-center gap-8 rounded-ds-md border border-ds-border bg-ds-surface py-6 pr-12 pl-6"
            >
              <span className="flex size-32 shrink-0 items-center justify-center rounded-ds-sm bg-ds-brand-subtle text-ds-brand-fg">
                <Icon icon={DocumentText} size={16} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-ds-footnote font-medium text-ds-fg">{anexo.name}</span>
                {anexo.meta && <span className="text-ds-caption2 text-ds-fg-muted">{anexo.meta}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}

      {actions && <div className={cn('flex flex-wrap items-center gap-6', doUsuario && 'justify-end', recuo)}>{actions}</div>}
    </motion.div>
  )
}

export type ChatThreadProps = {
  /** Nome da conversa para leitores de tela. */
  'aria-label'?: string
  className?: string
  children: ReactNode
}

/** Contêiner da conversa: mensagens novas são anunciadas com educação por leitores de tela. */
export function ChatThread({ 'aria-label': rotulo = 'Conversa', className, children }: ChatThreadProps) {
  return (
    <div role="log" aria-live="polite" aria-relevant="additions" aria-label={rotulo} className={cn('flex w-full flex-col gap-16', className)}>
      {children}
    </div>
  )
}
