import { ArrowUp, CloseCircle, MessageEdit, RotateLeft, TickCircle } from 'iconsax-react'
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { ChatBubble, ChatThread } from '../components/ChatBubble'
import { DiffTexto } from '../components/DiffTexto'
import { Empty } from '../components/Empty'
import { Icon } from '../components/Icon'
import { InputArea } from '../components/InputArea'

export type SugestaoChat = {
  /** Linha como está no currículo. */
  before: string
  /** Linha proposta. */
  after: string
  status?: 'pendente' | 'aplicada' | 'recusada'
}

export type MensagemChat = {
  id: string
  /** `fitcheck` é o lado do produto. `assistant` é o nome antigo e cai no mesmo lado. */
  author: 'user' | 'fitcheck' | 'assistant'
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
  /** Metadado à direita do cabeçalho, como "CV-0427 · v3". */
  meta?: string
  messages: MensagemChat[]
  /** O Fitcheck está escrevendo: mostra os três pontos e segura o envio. */
  typing?: boolean
  /** Sugestões rápidas de pedido. O clique envia o texto direto. */
  suggestions?: string[]
  /** Nome antigo de `suggestions`. */
  shortcuts?: string[]
  onSend: (texto: string) => void
  /** Aplica o ajuste proposto na mensagem. */
  onApply?: (id: string) => void
  onReject?: (id: string) => void
  /** Desfaz um ajuste já aplicado. Sem ele, o botão "Desfazer" não aparece. */
  onUndo?: (id: string) => void
  /** Foto de quem escreve, usada nos balões do usuário. */
  userAvatar?: string
  userName?: string
  placeholder?: string
  /** Título do estado vazio, enquanto não há mensagens. */
  emptyTitle?: ReactNode
  /** Texto do estado vazio. */
  emptyText?: ReactNode
  /** Bloqueia o campo e as sugestões. */
  disabled?: boolean
  /** Altura da área de mensagens, em px. */
  height?: number
  /** Conteúdo à direita do cabeçalho, como um botão de fechar. */
  headerAction?: ReactNode
  className?: string
}

/**
 * Painel de conversa para ajustar o currículo: a pessoa pede, o Fitcheck propõe uma troca
 * e nada muda no currículo antes do Aplicar. O que foi aplicado pode ser desfeito.
 */
export function PainelChatEdicao({
  title = 'Edição por chat',
  subtitle,
  meta,
  messages,
  typing = false,
  suggestions,
  shortcuts,
  onSend,
  onApply,
  onReject,
  onUndo,
  userAvatar,
  userName,
  placeholder = 'Peça um ajuste no currículo',
  emptyTitle = 'Peça um ajuste com as suas palavras',
  emptyText = 'Você vê o antes e o depois de cada mudança e decide se aplica.',
  disabled = false,
  height = 440,
  headerAction,
  className,
}: PainelChatEdicaoProps) {
  const idTitulo = useId()
  const [rascunho, setRascunho] = useState('')
  const rolagem = useRef<HTMLDivElement>(null)
  const parado = disabled || typing
  const rapidas = suggestions ?? shortcuts ?? []
  const vazio = messages.length === 0 && !typing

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

  const listaDeSugestoes = (centro: boolean) => (
    <ul role="list" aria-label="Sugestões de pedido" className={cn('flex flex-wrap gap-6', centro && 'justify-center')}>
      {rapidas.map((sugestao) => (
        <li key={sugestao} className="flex max-w-full">
          <Button variant="tertiary" size="sm" disabled={parado} onClick={() => enviar(sugestao)}>
            {sugestao}
          </Button>
        </li>
      ))}
    </ul>
  )

  return (
    <section
      aria-labelledby={idTitulo}
      className={cn('@container flex w-full min-w-0 flex-col overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-base font-ds-sans text-ds-strong', className)}
    >
      <header className="flex items-center gap-12 border-b border-ds-hairline px-16 py-12">
        <span aria-hidden="true" className="flex size-36 shrink-0 items-center justify-center rounded-ds-sm border border-ds-hairline bg-ds-tint text-ds-default">
          <Icon icon={MessageEdit} size={16} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 id={idTitulo} className="truncate text-ds-corpo font-semibold text-ds-strong">
            {title}
          </h3>
          {subtitle && <p className="truncate text-ds-legenda text-ds-subtle">{subtitle}</p>}
        </div>
        {meta && <p className="ds-rotulo hidden shrink-0 @min-[420px]:block">{meta}</p>}
        {headerAction}
      </header>

      <div ref={rolagem} tabIndex={0} role="group" aria-label="Mensagens" className="ds-foco overflow-y-auto bg-ds-tint px-16 py-20" style={{ height }}>
        {vazio && (
          <div className="flex min-h-full items-center justify-center">
            <Empty size="sm" illustration={null} titleAs="h4" title={emptyTitle} description={emptyText} actions={rapidas.length > 0 ? listaDeSugestoes(true) : undefined} />
          </div>
        )}
        <ChatThread aria-label={title}>
          {messages.map((mensagem) => {
            const doUsuario = mensagem.author === 'user'
            const sugestao = mensagem.suggestion
            const estado = sugestao?.status ?? 'pendente'
            return (
              <div key={mensagem.id} className="flex flex-col gap-8">
                <ChatBubble
                  author={doUsuario ? 'user' : 'fitcheck'}
                  time={mensagem.time}
                  avatar={doUsuario ? userAvatar : undefined}
                  name={doUsuario ? userName : 'Fitcheck'}
                >
                  {mensagem.text}
                </ChatBubble>
                {sugestao && (
                  <div className="flex flex-col items-start gap-8 @min-[420px]:pl-40">
                    <DiffTexto
                      mode="empilhado"
                      before={sugestao.before}
                      after={sugestao.after}
                      labels={{ before: 'No currículo', after: estado === 'aplicada' ? 'Aplicado' : 'Sugestão' }}
                      acceptLabel="Aplicar ajuste"
                      rejectLabel="Recusar"
                      onAccept={estado === 'pendente' && onApply ? () => onApply(mensagem.id) : undefined}
                      onReject={estado === 'pendente' && onReject ? () => onReject(mensagem.id) : undefined}
                    />
                    {estado === 'aplicada' && (
                      <div className="flex flex-wrap items-center gap-8">
                        <Badge variant="success" icon={TickCircle}>
                          Aplicado ao currículo
                        </Badge>
                        {onUndo && (
                          <Button variant="ghost" size="sm" leftIcon={RotateLeft} onClick={() => onUndo(mensagem.id)}>
                            Desfazer
                          </Button>
                        )}
                      </div>
                    )}
                    {estado === 'recusada' && (
                      <Badge variant="neutral" icon={CloseCircle}>
                        Recusado, nada mudou
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            )
          })}
          {typing && <ChatBubble author="fitcheck" name="Fitcheck" typing />}
        </ChatThread>
      </div>

      <div className="flex flex-col gap-10 border-t border-ds-hairline p-12">
        {/* Com a conversa vazia, as sugestões já estão no meio do painel. */}
        {rapidas.length > 0 && !vazio && listaDeSugestoes(false)}
        <form onSubmit={aoEnviar} className="flex items-end gap-8">
          <InputArea
            aria-label="Mensagem"
            placeholder={placeholder}
            autoResize
            minRows={1}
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
