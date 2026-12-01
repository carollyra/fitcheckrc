import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { LinhaCriterio } from '../components/LinhaCriterio'
import { Nota } from '../components/Nota'
import { TopoApp } from '../components/TopoApp'
import { Button } from '../components/ui/Button'
import { aderenciaDaNota, resultadoAnalise } from '../data/analise'
import { cn } from '../lib/cn'
import { useModoDemo } from '../state/useModoDemo'
import { useVaga } from '../state/useVaga'

export function TelaAnalise({ className }: { className?: string }) {
  const { cargo, empresa } = useVaga()
  const demo = useModoDemo()
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const Titulo = demo ? 'h3' : 'h1'

  useEffect(() => {
    if (!demo) tituloRef.current?.focus()
  }, [demo])

  const conteudoBotao = (
    <>
      <span aria-hidden="true" className="text-primary-500">
        ✦
      </span>
      Editar currículo com IA
    </>
  )

  return (
    <div className={cn('flex flex-col bg-neutral-0', className)}>
      <TopoApp cargo={cargo} empresa={empresa} />

      <main className="flex flex-1 flex-col items-center px-20 pt-120 pb-80 @max-tela-sm:pt-64">
        <Titulo ref={tituloRef} tabIndex={demo ? undefined : -1} className="sr-only">
          Resultado da análise para {cargo} · {empresa}
        </Titulo>

        <Nota valor={resultadoAnalise.nota} {...aderenciaDaNota(resultadoAnalise.nota)} />

        <section aria-label="Critérios avaliados" className="mt-64 w-full max-w-criteria">
          <ul className="flex flex-col gap-16">
            {resultadoAnalise.criterios.map((criterio) => (
              <LinhaCriterio key={criterio.titulo} {...criterio} />
            ))}
          </ul>
        </section>

        {/* Na demonstração a tela já cabe inteira; o sticky prenderia o botão à moldura reduzida. */}
        <div className={cn('mt-112', !demo && 'sticky bottom-24')}>
          {demo ? (
            <Button as="span" variant="elevated" size="lg" className="cursor-default">
              {conteudoBotao}
            </Button>
          ) : (
            <Button as={Link} to="/chat" variant="elevated" size="lg">
              {conteudoBotao}
            </Button>
          )}
        </div>
      </main>
    </div>
  )
}
