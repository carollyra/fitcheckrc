import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { LinhaCriterio } from '../components/LinhaCriterio'
import { Nota } from '../components/Nota'
import { TopoApp } from '../components/TopoApp'
import { Button } from '../components/ui/Button'
import { resultadoAnalise } from '../data/analise'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useVaga } from '../state/useVaga'

export function Analise() {
  const { cargo, empresa } = useVaga()
  useDocumentTitle('Resultado da análise · Fitcheck')
  const tituloRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    tituloRef.current?.focus()
  }, [])

  return (
    <div className="flex min-h-dvh flex-col bg-neutral-0">
      <TopoApp cargo={cargo} empresa={empresa} />

      <main className="flex flex-1 flex-col items-center px-20 pt-120 pb-80 max-sm:pt-64">
        <h1 ref={tituloRef} tabIndex={-1} className="sr-only">
          Resultado da análise para {cargo} · {empresa}
        </h1>

        <Nota valor={resultadoAnalise.nota} rotulo={resultadoAnalise.rotulo} tom="success" />

        <section aria-label="Critérios avaliados" className="mt-64 w-full max-w-criteria">
          <ul className="flex flex-col gap-16">
            {resultadoAnalise.criterios.map((criterio) => (
              <LinhaCriterio key={criterio.titulo} {...criterio} />
            ))}
          </ul>
        </section>

        <div className="sticky bottom-24 mt-112">
          <Button as={Link} to="/chat" variant="elevated" size="lg">
            <span aria-hidden="true" className="text-primary-500">
              ✦
            </span>
            Editar currículo com IA
          </Button>
        </div>
      </main>
    </div>
  )
}
