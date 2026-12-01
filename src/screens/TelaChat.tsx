import { useEffect, useRef, useState } from 'react'
import { Atalhos } from '../components/chat/Atalhos'
import { ListaSugestoes } from '../components/chat/ListaSugestoes'
import { IndicadorDigitando, MensagemAssistente, MensagemUsuario } from '../components/chat/Mensagens'
import { BarraFolha } from '../components/curriculo/BarraFolha'
import { FolhaCurriculo } from '../components/curriculo/FolhaCurriculo'
import { PromptBox } from '../components/PromptBox'
import { TopoApp } from '../components/TopoApp'
import { SegmentedControl } from '../components/ui/SegmentedControl'
import { resultadoAnalise } from '../data/analise'
import { curriculoBase, sugestoes, type IdSugestao } from '../data/curriculo'
import { useLarguraElemento } from '../hooks/useLarguraElemento'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { cn } from '../lib/cn'
import { useChat } from '../state/useChat'
import { useModoDemo } from '../state/useModoDemo'
import { useVaga } from '../state/useVaga'

type Aba = 'chat' | 'curriculo'

const opcoesAba = [
  { value: 'chat' as const, label: 'Chat' },
  { value: 'curriculo' as const, label: 'Currículo' },
]

const idsAba = {
  chat: { aba: 'aba-chat', painel: 'painel-chat' },
  curriculo: { aba: 'aba-curriculo', painel: 'painel-curriculo' },
}

const tituloDa = (id: IdSugestao) => sugestoes.find((s) => s.id === id)?.titulo ?? ''

type TelaChatProps = {
  /** Vaga aberta pelo histórico; sem ela, a vaga da análise atual. */
  vaga?: { cargo: string; empresa: string; nota: number }
  /** Conversa vazia, à espera da vaga e do currículo. */
  novaConversa?: boolean
  className?: string
}

export function TelaChat({ vaga, novaConversa = false, className }: TelaChatProps) {
  const atual = useVaga()
  const cargo = vaga?.cargo ?? atual.cargo
  const empresa = vaga?.empresa ?? atual.empresa
  const demo = useModoDemo()
  const raizRef = useRef<HTMLDivElement>(null)
  const Titulo = demo ? 'h3' : 'h1'
  const { mensagens, status, digitando, modo, aviso, aplicadas, enviar, dispatch } = useChat(cargo, vaga?.nota ?? resultadoAnalise.nota, novaConversa)
  const reduzirMovimento = usePrefersReducedMotion()
  // As abas aparecem quando a própria tela tem menos de 1024px (container query).
  const telaLarga = useLarguraElemento(raizRef) >= 1024
  const [aba, setAba] = useState<Aba>('chat')
  const conversaRef = useRef<HTMLDivElement>(null)

  // Mantém a conversa no fim quando chega mensagem nova.
  useEffect(() => {
    const el = conversaRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: reduzirMovimento ? 'auto' : 'smooth' })
  }, [mensagens.length, digitando, reduzirMovimento])

  const papelPainel = (valor: Aba) =>
    telaLarga ? {} : { role: 'tabpanel' as const, 'aria-labelledby': idsAba[valor].aba }

  return (
    <div ref={raizRef} className={cn('flex flex-col bg-neutral-0 print:block print:h-auto', className)}>
      <TopoApp
        cargo={novaConversa ? undefined : cargo}
        empresa={novaConversa ? undefined : empresa}
        className="print:hidden"
      />
      <Titulo className="sr-only">Editar currículo com o Fitcheck</Titulo>

      <div className="flex shrink-0 justify-center border-b border-neutral-100 py-12 @tela-lg:hidden print:hidden">
        <SegmentedControl
          semantica="tabs"
          label="Alternar entre chat e currículo"
          options={opcoesAba}
          value={aba}
          onChange={setAba}
          ids={idsAba}
        />
      </div>

      <div className="flex min-h-0 flex-1 print:block">
        <section
          id="painel-chat"
          aria-label={telaLarga ? 'Chat' : undefined}
          {...papelPainel('chat')}
          className={cn(
            'flex min-w-0 flex-1 flex-col gap-24 border-neutral-100 pb-24 @tela-lg:border-r @tela-xl:min-w-chat @max-tela-sm:pb-16 print:hidden',
            aba !== 'chat' && '@max-tela-lg:hidden',
          )}
        >
          <div ref={conversaRef} className="min-h-0 flex-1 overflow-y-auto px-40 pt-32 @max-tela-sm:px-16 @max-tela-sm:pt-16">
            <div role="log" aria-label="Conversa" className="flex flex-col gap-24 p-10 @max-tela-sm:px-0">
              {mensagens.map((mensagem, indice) => {
                const animar = mensagem.nova ? 'animate-fade-up' : undefined

                if ('sugestoes' in mensagem) {
                  return (
                    <div key={mensagem.id} className={animar}>
                      <ListaSugestoes
                        sugestoes={sugestoes}
                        status={status}
                        onAplicar={(id) => dispatch({ tipo: 'aplicar', id, titulo: tituloDa(id) })}
                        onDescartar={(id) => dispatch({ tipo: 'descartar', id, titulo: tituloDa(id) })}
                        onDesfazer={(id) => dispatch({ tipo: 'desfazer', id, titulo: tituloDa(id) })}
                      />
                    </div>
                  )
                }

                if (mensagem.autor === 'usuario') {
                  return (
                    <div key={mensagem.id} className={animar}>
                      <MensagemUsuario>{mensagem.texto}</MensagemUsuario>
                    </div>
                  )
                }

                return (
                  <div key={mensagem.id} className={cn('flex flex-col gap-24', animar)}>
                    <MensagemAssistente className={indice > 0 ? 'max-w-bubble' : undefined}>
                      {mensagem.texto}
                    </MensagemAssistente>
                    {mensagem.atalhos && <Atalhos itens={mensagem.atalhos} onEscolher={enviar} />}
                  </div>
                )
              })}
              {digitando && (
                <div className="animate-fade-up">
                  <IndicadorDigitando />
                </div>
              )}
            </div>
          </div>

          <div className="shrink-0 px-40 @max-tela-sm:px-16">
            <PromptBox
              variante="chat"
              placeholder="Peça uma mudança no currículo…"
              label="Mensagem para o Fitcheck"
              ocupado={digitando}
              focarAoAbrir={novaConversa}
              onSubmit={({ text }) => enviar(text)}
            />
          </div>
        </section>

        <section
          id="painel-curriculo"
          aria-label={telaLarga ? 'Currículo' : undefined}
          {...papelPainel('curriculo')}
          className={cn(
            'flex min-w-0 flex-1 flex-col bg-linear-125 from-primary-100 from-4% to-mint-200 to-96%',
            'print:block! print:bg-none',
            aba !== 'curriculo' && '@max-tela-lg:hidden',
          )}
        >
          <div className="flex shrink-0 justify-center px-10 pt-40 @max-tela-sm:pt-16 print:hidden">
            <BarraFolha
              arquivo={curriculoBase.arquivo}
              modo={modo}
              onModoChange={(novo) => dispatch({ tipo: 'modo', modo: novo })}
              onBaixar={demo ? undefined : () => window.print()}
            />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-10 pt-16 pb-40 print:overflow-visible print:p-0">
            <FolhaCurriculo
              id="folha-curriculo"
              aplicadas={modo === 'editado' ? aplicadas : new Set()}
              destacar={modo === 'editado'}
              className="mx-auto min-h-folha animate-fade-up print:min-h-0 print:max-w-none print:animate-none print:p-0"
            />
          </div>
        </section>
      </div>

      <p aria-live="polite" className="sr-only">
        {aviso}
      </p>
    </div>
  )
}
