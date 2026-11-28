import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { BarraProgresso } from '../components/BarraProgresso'
import { EtapaAnalise, type StatusEtapa } from '../components/EtapaAnalise'
import { TopoApp } from '../components/TopoApp'
import { etapasAnalise, vagaAnalisada } from '../data/analise'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useVaga } from '../state/useVaga'

const DURACAO_ETAPA_MS = 1500
const PAUSA_FINAL_MS = 600

export function Analisando() {
  const { vaga } = useVaga()

  // Sem a vaga não há o que analisar: volta para a Home.
  if (!vaga.trim()) return <Navigate to="/" replace />

  return <AnalisandoConteudo />
}

function AnalisandoConteudo() {
  useDocumentTitle('Analisando seu currículo · Fitcheck')
  const navigate = useNavigate()
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const [concluidas, setConcluidas] = useState(0)
  const total = etapasAnalise.length

  useEffect(() => {
    tituloRef.current?.focus()
  }, [])

  useEffect(() => {
    if (concluidas < total) {
      const timer = window.setTimeout(() => setConcluidas((n) => n + 1), DURACAO_ETAPA_MS)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => navigate('/analise', { replace: true }), PAUSA_FINAL_MS)
    return () => window.clearTimeout(timer)
  }, [concluidas, total, navigate])

  const statusDa = (indice: number): StatusEtapa =>
    indice < concluidas ? 'concluida' : indice === concluidas ? 'ativa' : 'pendente'

  const anuncio =
    concluidas < total
      ? `Etapa ${concluidas + 1} de ${total}: ${etapasAnalise[concluidas].titulo}`
      : 'Análise concluída. Abrindo o resultado.'

  return (
    <div className="flex min-h-dvh flex-col gap-10 bg-neutral-0">
      <TopoApp cargo={vagaAnalisada.cargo} empresa={vagaAnalisada.empresa} />

      <main className="flex flex-1 flex-col items-center justify-center gap-32 px-20 pb-64">
        <div className="flex flex-col items-center gap-12 text-center">
          <span aria-hidden="true" className="text-sparkle text-primary-500">
            ✦
          </span>
          <h1
            ref={tituloRef}
            tabIndex={-1}
            className="font-display text-title font-semibold text-neutral-900 outline-none"
          >
            Analisando seu currículo
          </h1>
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
            <p aria-hidden="true" className="text-caption text-neutral-500">
              {concluidas} de {total} etapas
            </p>
          </div>
        </section>

        <p aria-live="polite" aria-atomic="true" className="sr-only">
          {anuncio}
        </p>
      </main>
    </div>
  )
}
