import { useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { curriculoBase, statusInicial, sugestoes, type IdMudanca } from '../data/curriculo'
import { vagaAnalisada } from '../data/analise'
import { ListaSugestoes } from './chat/ListaSugestoes'
import { MensagemAssistente, MensagemUsuario } from './chat/Mensagens'
import { BarraFolha } from './curriculo/BarraFolha'
import { FolhaCurriculo } from './curriculo/FolhaCurriculo'
import { PromptBox } from './PromptBox'
import { TopoApp } from './TopoApp'

/**
 * Mockup da tela de chat do Fitcheck.
 *
 * No Figma a tela aparece reduzida a 75% (1080 × 675). Aqui ela é montada em
 * escala real (1440 × 900) com os mesmos componentes da tela de chat e
 * reduzida para caber na moldura em qualquer largura.
 */
const APP_WIDTH = 1440
const aplicadasNoMockup = new Set<IdMudanca>(['figma'])

export function ChatPreview() {
  const screenRef = useRef<HTMLDivElement>(null)
  const scale = useScaleToFit(screenRef, APP_WIDTH)

  return (
    <figure
      aria-label="Prévia do Fitcheck: chat com sugestões ao lado do currículo sendo editado"
      className="relative aspect-mockup w-full max-w-mockup overflow-hidden rounded-2xl bg-neutral-50"
    >
      <div
        ref={screenRef}
        className="absolute top-1/16 left-1/20 aspect-app w-9/10 overflow-hidden rounded-lg bg-neutral-0 shadow-lg"
      >
        <div
          inert
          aria-hidden="true"
          className="flex h-app-height w-app origin-top-left flex-col select-none"
          style={{ transform: `scale(${scale})` }}
        >
          <TopoApp cargo={vagaAnalisada.cargo} empresa={vagaAnalisada.empresa} />
          <div className="flex min-h-0 flex-1">
            <div className="flex min-w-chat flex-1 flex-col gap-24 border-r border-neutral-100 px-40 pt-32 pb-24">
              <div className="flex min-h-0 flex-1 flex-col gap-24 overflow-hidden p-10">
                <MensagemAssistente>
                  Analisei seu currículo para a vaga de {vagaAnalisada.cargo}. Sua nota é 78. Separei 3
                  ajustes que podem subir essa nota.
                </MensagemAssistente>
                <ListaSugestoes sugestoes={sugestoes} status={statusInicial} />
                <MensagemUsuario>Pode deixar o resumo mais curto?</MensagemUsuario>
                <MensagemAssistente className="max-w-bubble">
                  Encurtei para 2 linhas, mantendo os números. A mudança já está no currículo ao lado.
                </MensagemAssistente>
              </div>
              <PromptBox placeholder="Peça uma mudança no currículo…" />
            </div>

            <div className="flex min-w-0 flex-1 flex-col items-center gap-16 overflow-hidden bg-linear-125 from-primary-100 from-4% to-mint-200 to-96% px-10 pt-40">
              <BarraFolha arquivo={curriculoBase.arquivo} />
              <FolhaCurriculo aplicadas={aplicadasNoMockup} destacar className="flex-1" />
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}

function useScaleToFit(ref: RefObject<HTMLElement | null>, baseWidth: number) {
  const [scale, setScale] = useState(0.75)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setScale(el.clientWidth / baseWidth)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, baseWidth])

  return scale
}
