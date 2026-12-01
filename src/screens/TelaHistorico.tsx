import { Add } from 'iconsax-react'
import { CartaoAnalise } from '../components/historico/CartaoAnalise'
import { PastaAnalise } from '../components/historico/PastaAnalise'
import { BotaoVoltar } from '../components/BotaoVoltar'
import { LinkApp } from '../components/LinkApp'
import { TopoApp } from '../components/TopoApp'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { analisesSalvas } from '../data/historico'
import { tomDaNota } from '../lib/nota'
import { cn } from '../lib/cn'
import { quandoFoi } from '../lib/tempo'
import { useAuth } from '../state/useAuth'
import type { EstadoNavegacao } from '../state/navegacao'
import { useModoDemo } from '../state/useModoDemo'

/** "Nova análise" abre o chat com uma conversa vazia. */
const novaAnalise: EstadoNavegacao = { de: '/historico', novaConversa: true }

export function TelaHistorico({ className }: { className?: string }) {
  const demo = useModoDemo()
  const Titulo = demo ? 'h3' : 'h1'
  const { usuario } = useAuth()
  // Na demonstração da Home mostra as pastas de exemplo; no app, as análises da conta.
  const analises = demo ? analisesSalvas : (usuario?.analises ?? [])
  const total = analises.length

  return (
    <div className={cn('flex flex-col gap-10 bg-neutral-0', className)}>
      <TopoApp />

      <main className={cn('flex-1 bg-neutral-50 px-20 pb-80', demo ? 'pt-64 @max-tela-sm:pt-40' : 'pt-32 @max-tela-sm:pt-16')}>
        {!demo && (
          <div className="mx-auto mb-12 flex w-full max-w-historico">
            <BotaoVoltar />
          </div>
        )}
        <div className={cn('mx-auto flex w-full flex-col items-center', total ? 'gap-48' : 'gap-96')}>
          <div className="flex w-full max-w-historico flex-col gap-4">
            <Titulo className="font-display text-h2 text-neutral-900">Suas análises</Titulo>
            <p className="text-body-md text-neutral-500">
              {total === 0
                ? 'Nenhuma análise ainda'
                : `${total} ${total === 1 ? 'currículo ajustado' : 'currículos ajustados'}`}
            </p>
          </div>

          {total === 0 ? (
            <div className="flex w-full max-w-historico-vazio flex-col items-center gap-32 rounded-2xl pt-40 pb-48 text-center">
              <PastaAnalise ilustracao className="w-96" />
              <div className="flex flex-col items-center gap-8">
                <h2 className="font-display text-title text-neutral-900">Sua primeira análise aparece aqui</h2>
                <p className="text-body-sm text-neutral-500">
                  Envie seu currículo e a vaga. Em 10 segundos você vê o que ajustar.
                </p>
              </div>
              <Button as={LinkApp} to="/chat" state={novaAnalise}>
                <Icon icon={Add} />
                Nova análise
              </Button>
            </div>
          ) : (
            <ul className="grid w-full max-w-historico grid-cols-3 gap-40 @max-tela-md:grid-cols-2 @max-tela-sm:grid-cols-1">
              <li>
                <CartaoAnalise
                  to="/chat"
                  state={novaAnalise}
                  titulo="Nova análise"
                  descricao="Currículo + vaga em 10 segundos"
                />
              </li>
              {analises.map((analise) => (
                <li key={analise.id}>
                  <CartaoAnalise
                    to={`/analise/${analise.id}`}
                    state={{ de: '/historico' }}
                    titulo={analise.cargo}
                    descricao={`${analise.empresa} · ${analise.quando ?? quandoFoi(analise.criadaEm ?? '')}`}
                    nota={analise.nota}
                    tom={tomDaNota(analise.nota)}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  )
}
