import { ArrowUp, CloseCircle, MessageEdit, TickCircle } from 'iconsax-react'
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { ChatBubble, ChatThread } from '../components/ChatBubble'
import { DiffTexto } from '../components/DiffTexto'
import { Icon } from '../components/Icon'
import { Pill } from '../components/Pill'
import { Textarea } from '../components/Textarea'

export type SugestaoChat = {
  /** Linha como está no currículo. */
  before: string
  /** Linha proposta. */
  after: string
  status?: 'pendente' | 'aplicada' | 'recusada'
}

export type MensagemChat = {
  id: string
  author: 'user' | 'assistant'
  text?: ReactNode
  /** Hora já formatada, como "14:32". */
  time?: string
  /** Proposta de alteração mostrada abaixo do balão, com Aplicar e Recusar. */
  suggestion?: SugestaoChat
}

export type PainelChatEdicaoProps = {
  title?: string
  /** Linha de apoio do cabeçalho, como o cargo e a empresa da vaga. */
  subtitle?: string
  /** Metadado em mono à direita do cabeçalho, como "CV-0427 · v3". */
  meta?: string
  messages: MensagemChat[]
  /** O assistente está escrevendo: mostra os três pontos e segura o envio. */
  typing?: boolean
  /** Atalhos de mensagem. O clique envia o texto direto. */
  shortcuts?: string[]
  onSend: (texto: string) => void
  onApply?: (id: string) => void
  onReject?: (id: string) => void
  /** Foto de quem escreve, usada nos balões do usuário. */
  userAvatar?: string
  userName?: string
  placeholder?: string
  /** Texto mostrado no meio do painel enquanto a conversa está vazia. */
  emptyText?: ReactNode
  /** Bloqueia o campo e os atalhos. */
  disabled?: boolean
  /** Altura da área de mensagens, em px. */
  height?: number
  /** Conteúdo à direita do cabeçalho, como um botão de fechar. */
  headerAction?: ReactNode
  className?: string
}

/**
 * Painel de conversa para ajustar o currículo: o usuário pede, o assistente propõe uma troca
 * e nada muda no currículo antes do Aplicar.
 */
export function PainelChatEdicao({
  title = 'Edição por chat',
  subtitle,
  meta,
  messages,
  typing = false,
  shortcuts = [],
  onSend,
  onApply,
  onReject,
  userAvatar,
  userName,
  placeholder = 'Peça um ajuste no currículo',
  emptyText = 'Peça um ajuste com as suas palavras, como "deixe o resumo mais curto". Você vê o antes e o depois e decide se aplica.',
  disabled = false,
  height = 440,
  headerAction,
  className,
}: PainelChatEdicaoProps) {
  const idTitulo = useId()
  const [rascunho, setRascunho] = useState('')
  const rolagem = useRef<HTMLDivElement>(null)
  const parado = disabled || typing

  // A conversa acompanha a última mensagem, como em qualquer chat.
  useEffect(() => {
    const no = rolagem.current
    if (!no) return
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    no.scrollTo({ top: no.scrollHeight, behavior: suave ? 'smooth' : 'auto' })
  }, [messages, typing])

  const enviar = (texto: string) => {
    const limpo = texto.trim()
    if (!limpo || parado) return
    onSend(limpo)
    setRascunho('')
  }

  const aoEnviar = (evento: FormEvent) => {
    evento.preventDefault()
    enviar(rascunho)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLTextAreaElement>) => {
    if (evento.key === 'Enter' && !evento.shiftKey && !evento.nativeEvent.isComposing) {
      evento.preventDefault()
      enviar(rascunho)
    }
  }

  return (
    <section
      aria-labelledby={idTitulo}
      className={cn('@container flex w-full min-w-0 flex-col overflow-hidden rounded-ds-lg border border-ds-border bg-ds-surface text-ds-fg', className)}
    >
      <header className="flex items-center gap-12 border-b border-ds-border px-16 py-12">
        <span
          aria-hidden="true"
          className="flex size-36 shrink-0 items-center justify-center rounded-ds-sm border border-ds-border bg-ds-bg-subtle text-ds-fg-secondary"
        >
          <Icon icon={MessageEdit} size={16} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 id={idTitulo} className="truncate text-ds-headline text-ds-fg">
            {title}
          </h3>
          {subtitle && <p className="truncate text-ds-footnote text-ds-fg-muted">{subtitle}</p>}
        </div>
        {meta && <p className="ds-rotulo hidden shrink-0 @min-[420px]:block">{meta}</p>}
        {headerAction}
      </header>

      <div ref={rolagem} tabIndex={0} aria-label="Mensagens" className="ds-foco overflow-y-auto bg-ds-bg-subtle px-16 py-20" style={{ height }}>
        {messages.length === 0 && !typing && (
          <p className="mx-auto flex h-full max-w-4/5 items-center text-center text-ds-subheadline text-pretty text-ds-fg-muted">{emptyText}</p>
        )}
        <ChatThread aria-label={title}>
          {messages.map((mensagem) => {
            const doUsuario = mensagem.author === 'user'
            const sugestao = mensagem.suggestion
            const estado = sugestao?.status ?? 'pendente'
            return (
              <div key={mensagem.id} className="flex flex-col gap-8">
                <ChatBubble
                  author={mensagem.author}
                  time={mensagem.time}
                  avatar={doUsuario ? userAvatar : undefined}
                  name={doUsuario ? userName : 'Fitcheck'}
                >
                  {mensagem.text}
                </ChatBubble>
                {sugestao && (
                  <div className="flex flex-col items-start gap-8 pl-40">
                    <DiffTexto
                      mode="empilhado"
                      before={sugestao.before}
                      after={sugestao.after}
                      labels={{ before: 'No currículo', after: 'Sugestão' }}
                      acceptLabel="Aplicar"
                      rejectLabel="Recusar"
                      onAccept={estado === 'pendente' && onApply ? () => onApply(mensagem.id) : undefined}
                      onReject={estado === 'pendente' && onReject ? () => onReject(mensagem.id) : undefined}
                      className={estado === 'recusada' ? 'opacity-60' : undefined}
                    />
                    {estado === 'aplicada' && (
                      <Badge variant="success" icon={TickCircle}>
                        Aplicada ao currículo
                      </Badge>
                    )}
                    {estado === 'recusada' && (
                      <Badge variant="neutral" icon={CloseCircle}>
                        Recusada, nada mudou
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            )
          })}
          {typing && <ChatBubble author="assistant" name="Fitcheck" typing />}
        </ChatThread>
      </div>

      <div className="flex flex-col gap-10 border-t border-ds-border p-12">
        {shortcuts.length > 0 && (
          <ul role="list" aria-label="Atalhos de mensagem" className="-mx-12 flex gap-6 overflow-x-auto px-12 py-2 contain-inline-size">
            {shortcuts.map((atalho) => (
              <li key={atalho} className="flex shrink-0">
                <Pill size="sm" variant="muted" disabled={parado} onClick={() => enviar(atalho)}>
                  {atalho}
                </Pill>
              </li>
            ))}
          </ul>
        )}
        <form onSubmit={aoEnviar} className="flex items-end gap-8">
          <Textarea
            aria-label="Mensagem"
            placeholder={placeholder}
            rows={1}
            autoGrow
            maxRows={5}
            value={rascunho}
            onChange={(evento) => setRascunho(evento.target.value)}
            onKeyDown={aoTeclar}
            disabled={disabled}
            className="min-w-0 flex-1"
          />
          <Button type="submit" iconOnly={ArrowUp} aria-label="Enviar mensagem" disabled={parado || rascunho.trim() === ''} />
        </form>
      </div>
    </section>
  )
}
