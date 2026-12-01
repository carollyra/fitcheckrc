import { useEffect, useRef, useState } from 'react'
import { BarraProgresso } from '../components/BarraProgresso'
import { EtapaAnalise, type StatusEtapa } from '../components/EtapaAnalise'
import { TopoApp } from '../components/TopoApp'
import { etapasAnalise } from '../data/analise'
import { cn } from '../lib/cn'
import { useModoDemo } from '../state/useModoDemo'
import { useVaga } from '../state/useVaga'

const DURACAO_ETAPA_MS = 1500
const PAUSA_FINAL_MS = 600

type TelaAnalisandoProps = {
  /** Enquanto `false`, as etapas ficam paradas no início. */
  ativo?: boolean
  /** Chamado depois que as 3 etapas terminam. */
  onConcluir?: () => void
  className?: string
}

export function TelaAnalisando({ ativo = true, onConcluir, className }: TelaAnalisandoProps) {
  const { cargo, empresa } = useVaga()
  const demo = useModoDemo()
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const [concluidas, setConcluidas] = useState(0)
  const total = etapasAnalise.length
  const Titulo = demo ? 'h3' : 'h1'

  useEffect(() => {
    if (!demo) tituloRef.current?.focus()
  }, [demo])

  useEffect(() => {
    if (!ativo) return
    if (concluidas < total) {
      const timer = window.setTimeout(() => setConcluidas((n) => n + 1), DURACAO_ETAPA_MS)
      return () => window.clearTimeout(timer)
    }
    if (!onConcluir) return
    const timer = window.setTimeout(onConcluir, PAUSA_FINAL_MS)
    return () => window.clearTimeout(timer)
  }, [ativo, concluidas, total, onConcluir])

  const statusDa = (indice: number): StatusEtapa =>
    indice < concluidas ? 'concluida' : indice === concluidas ? 'ativa' : 'pendente'

  const anuncio =
    concluidas < total
      ? `Etapa ${concluidas + 1} de ${total}: ${etapasAnalise[concluidas].titulo}`
      : 'Análise concluída.'

  return (
    <div className={cn('flex flex-col gap-10 bg-neutral-0', className)}>
      <TopoApp cargo={cargo} empresa={empresa} />

      <main className="flex flex-1 flex-col items-center justify-center gap-32 px-20 pb-64">
        <div className="flex flex-col items-center gap-12 text-center">
          <span aria-hidden="true" className="text-sparkle text-primary-500">
            ✦
          </span>
          <Titulo
            ref={tituloRef}
            tabIndex={demo ? undefined : -1}
            className="font-display text-title font-semibold text-neutral-900 outline-none"
          >
            Analisando seu currículo
          </Titulo>
          <p className="text-body-sm text-neutral-500">Isso leva uns 10 segundos.</p>
        </div>

        <section
          aria-label="Etapas da análise"
          className="flex w-full max-w-steps flex-col gap-4 rounded-2xl bg-neutral-0 p-24 shadow-lg"
        >
          <ol className="flex flex-col gap-4">
            {etapasAnalise.map((etapa, indice) => (
              <EtapaAnalise key={etapa.titulo} {...etapa} status={statusDa(indice)} />
            ))}
          </ol>

          <div className="flex flex-col items-center gap-8 px-12 pt-16">
            <BarraProgresso atual={concluidas} total={total} label="Progresso da análise" />
            <p aria-hidden="true" className="text-caption text-neutral-400">
              {concluidas} de {total} etapas
            </p>
          </div>
        </section>

        {ativo && (
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            {anuncio}
          </p>
        )}
      </main>
    </div>
  )
}
