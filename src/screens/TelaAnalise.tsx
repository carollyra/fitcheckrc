import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { LinhaCriterio } from '../components/LinhaCriterio'
import { Nota } from '../components/Nota'
import { TopoApp } from '../components/TopoApp'
import { Button } from '../components/ui/Button'
import { resultadoAnalise, type Criterio } from '../data/analise'
import { aderenciaDaNota } from '../lib/nota'
import { cn } from '../lib/cn'
import { useModoDemo } from '../state/useModoDemo'
import { useVaga } from '../state/useVaga'

type TelaAnaliseProps = {
  /** Análise aberta pelo histórico; sem ela, o resultado da análise atual. */
  analise?: { id: string; cargo: string; empresa: string; nota: number; criterios: Criterio[] }
  className?: string
}

export function TelaAnalise({ analise, className }: TelaAnaliseProps) {
  const atual = useVaga()
  const cargo = analise?.cargo ?? atual.cargo
  const empresa = analise?.empresa ?? atual.empresa
  const nota = analise?.nota ?? resultadoAnalise.nota
  const criterios = analise?.criterios ?? resultadoAnalise.criterios
  const destinoChat = analise ? `/chat/${analise.id}` : '/chat'
  const demo = useModoDemo()
  const location = useLocation()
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

        <Nota key={nota} valor={nota} {...aderenciaDaNota(nota)} />

        <section aria-label="Critérios avaliados" className="mt-64 w-full max-w-criteria">
          <ul className="flex flex-col gap-16">
            {criterios.map((criterio) => (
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
            <Button as={Link} to={destinoChat} state={{ de: location.pathname }} variant="elevated" size="lg">
              {conteudoBotao}
            </Button>
          )}
        </div>
      </main>
    </div>
  )
}
