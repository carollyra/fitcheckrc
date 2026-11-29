import { CartaoAnalise } from '../components/historico/CartaoAnalise'
import { TopoApp } from '../components/TopoApp'
import { analisesSalvas, tomDaNota } from '../data/historico'
import { cn } from '../lib/cn'
import { useModoDemo } from '../state/useModoDemo'

export function TelaHistorico({ className }: { className?: string }) {
  const demo = useModoDemo()
  const Titulo = demo ? 'h3' : 'h1'
  const total = analisesSalvas.length

  return (
    <div className={cn('flex flex-col gap-10 bg-neutral-0', className)}>
      <TopoApp />

      <main className="flex-1 bg-neutral-50 px-20 pt-64 pb-80 @max-tela-sm:pt-40">
        <div className="mx-auto flex w-full max-w-historico flex-col gap-48">
          <div className="flex flex-col gap-4">
            <Titulo className="font-display text-h2 font-semibold text-neutral-900">Suas análises</Titulo>
            <p className="text-body-md text-neutral-500">
              {total} {total === 1 ? 'currículo ajustado' : 'currículos ajustados'}
            </p>
          </div>

          <ul className="grid grid-cols-3 gap-40 @max-tela-md:grid-cols-2 @max-tela-sm:grid-cols-1">
            <li>
              <CartaoAnalise to="/" titulo="Nova análise" descricao="Currículo + vaga em 10 segundos" />
            </li>
            {analisesSalvas.map((analise) => (
              <li key={analise.id}>
                <CartaoAnalise
                  to="/analise"
                  titulo={analise.cargo}
                  descricao={`${analise.empresa} · ${analise.quando}`}
                  nota={analise.nota}
                  tom={tomDaNota(analise.nota)}
                />
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}
