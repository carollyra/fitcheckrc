import { DocumentText } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'
import { Icon } from './Icon'

/** `fitcheck` é o lado do produto. `assistant` é o nome antigo desse lado e continua valendo. */
export type ChatAuthor = 'user' | 'fitcheck' | 'assistant'
type Lado = 'user' | 'fitcheck'
export type ChatAttachment = { name: string; /** Detalhe curto, como tamanho ou tipo do arquivo. */ meta?: string }

const baloes: Record<Lado, string> = {
  user: 'rounded-br-ds-xs border border-transparent bg-ds-contrast text-ds-inverse',
  // Tom e borda próprios, para o balão não sumir sobre uma superfície no tema escuro.
  fitcheck: 'rounded-bl-ds-xs border border-ds-hairline bg-ds-elevated text-ds-strong',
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
  /** Ações ligadas à mensagem, como os botões "Aplicar ajuste" e "Desfazer". */
  actions?: ReactNode
  /** Entrada com mola ao montar: quem usa vem da direita, o Fitcheck da esquerda. */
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
  const lado: Lado = author === 'user' ? 'user' : 'fitcheck'
  const doUsuario = lado === 'user'
  const temFoto = avatar !== undefined || name !== undefined
  const quem = name ?? (doUsuario ? 'Você' : 'Fitcheck')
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
        <p className={cn('flex items-baseline gap-6 text-ds-pequeno text-ds-subtle', recuo)}>
          {name && <span className="font-medium text-ds-default">{name}</span>}
          {time && (
            <time className="text-ds-pequeno text-ds-subtle">
              <span className="sr-only">às </span>
              {time}
            </time>
          )}
        </p>
      )}

      {/* A foto acompanha a base do balão, não a dos anexos e ações que vêm depois. */}
      {/* A linha ocupa a largura toda: o limite de 4/5 do balão precisa de um pai que não encolha com ele. */}
      <div className={cn('flex w-full items-end gap-8', doUsuario && 'flex-row-reverse')}>
        {temFoto &&
          (avatar ? (
            <img src={avatar} alt="" className="size-32 shrink-0 rounded-ds-full bg-ds-recessed object-cover" />
          ) : (
            <span
              aria-hidden="true"
              className={cn(
                'flex size-32 shrink-0 items-center justify-center rounded-ds-full text-ds-legenda font-medium text-ds-strong',
                doUsuario ? 'border border-ds-hairline bg-ds-recessed' : 'border border-ds-brand bg-ds-brand-tint text-ds-link',
              )}
            >
              {quem.charAt(0).toUpperCase()}
            </span>
          ))}

        {typing ? (
          <div data-chat-balao className={cn('flex h-40 items-center gap-4 rounded-ds-lg px-16', baloes[lado])}>
            <span className="sr-only">{quem} está digitando</span>
            {[0, 1, 2].map((ponto) => (
              <motion.span
                key={ponto}
                aria-hidden="true"
                className={cn('size-6 rounded-ds-full', doUsuario ? 'bg-current opacity-60' : 'bg-ds-link')}
                animate={reduzir ? undefined : { y: [0, -4, 0], opacity: doUsuario ? [0.4, 1, 0.4] : [0.55, 1, 0.55] }}
                transition={{ duration: 1.1, ease: 'easeInOut', repeat: Infinity, delay: ponto * 0.14 }}
              />
            ))}
          </div>
        ) : (
          children && (
            <div data-chat-balao className={cn('max-w-4/5 min-w-0 rounded-ds-lg px-16 py-10 text-ds-legenda wrap-break-word', baloes[lado])}>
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
              className="flex max-w-full items-center gap-8 rounded-ds-md border border-ds-hairline bg-ds-base py-6 pr-12 pl-6"
            >
              <span className="flex size-32 shrink-0 items-center justify-center rounded-ds-sm bg-ds-recessed text-ds-subtle">
                <Icon icon={DocumentText} size={16} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-ds-legenda font-medium text-ds-strong">{anexo.name}</span>
                {anexo.meta && <span className="text-ds-pequeno text-ds-subtle">{anexo.meta}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}

      {actions && <div className={cn('flex flex-wrap items-center gap-6', doUsuario && 'justify-end', recuo)}>{actions}</div>}
    </motion.div>
  )
}

export type ChatHighlightProps = { className?: string; children: ReactNode }

/** Trecho reescrito dentro do balão, com o marca-texto mostarda. O leitor de tela anuncia onde o trecho começa e termina. */
export function ChatHighlight({ className, children }: ChatHighlightProps) {
  return (
    <mark className={cn('ds-marca-texto bg-transparent font-medium text-inherit', className)}>
      <span className="sr-only">Trecho reescrito: </span>
      {children}
      <span className="sr-only"> (fim do trecho)</span>
    </mark>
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
