import { LogoutCurve } from 'iconsax-react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { GrupoConfig } from '../components/conta/GrupoConfig'
import { LinhaConfig } from '../components/conta/LinhaConfig'
import { ModalAssinatura, ModalExcluir, ModalNome } from '../components/conta/ModaisConta'
import { BotaoVoltar } from '../components/BotaoVoltar'
import { TopoApp } from '../components/TopoApp'
import { Button } from '../components/ui/Button'
import { Pill } from '../components/ui/Pill'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { apagarDadosLocais } from '../lib/armazenamento'
import { cn } from '../lib/cn'
import { dataRenovacao } from '../lib/tempo'
import type { Provedor } from '../state/auth-context'
import { useAuth } from '../state/useAuth'
import { useLimite } from '../state/useLimite'
import { useVaga } from '../state/useVaga'

const nomesLogin: Record<Provedor, string> = {
  email: 'E-mail e senha',
  google: 'Conectado com Google',
  apple: 'Conectado com Apple',
  linkedin: 'Conectado com LinkedIn',
}

type ModalAberto = 'nome' | 'excluir' | 'assinatura' | null

export function Conta() {
  useDocumentTitle('Sua conta · Fitcheck')
  const navigate = useNavigate()
  const { usuario, atualizar, sair } = useAuth()
  const { usadas, limite, zerar } = useLimite()
  const { setVaga } = useVaga()
  const [modal, setModal] = useState<ModalAberto>(null)
  // Ao sair, a sessão some antes da troca de rota: evita o desvio para o login.
  const [saindo, setSaindo] = useState(false)

  if (!usuario) return saindo ? null : <Navigate to="/login" replace />

  const nome = usuario.nome?.trim() || usuario.email?.split('@')[0] || 'Sua conta'
  const pro = usuario.plano === 'pro'
  const fechar = () => setModal(null)

  const encerrar = (apagarTudo: boolean) => {
    setSaindo(true)
    navigate('/', { replace: true, flushSync: true })
    sair()
    if (apagarTudo) {
      zerar()
      setVaga('')
      apagarDadosLocais()
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-neutral-50">
      <TopoApp />

      <main className="flex-1 px-20 pt-32 pb-96 @max-tela-sm:pt-16">
        <div className="mx-auto flex w-full max-w-conta flex-col gap-12">
          <BotaoVoltar />
          <div className="flex w-full flex-col gap-40">
            <div className="flex flex-col items-center gap-12 text-center">
              <span
                aria-hidden="true"
                className="flex size-64 items-center justify-center rounded-full bg-primary-50 font-display text-title text-primary-500"
              >
                {nome[0].toUpperCase()}
              </span>
              <div className="flex min-w-0 flex-col gap-4">
                <h1 className="truncate font-display text-title text-neutral-900">{nome}</h1>
                {usuario.email && <p className="truncate text-body-sm text-neutral-500">{usuario.email}</p>}
              </div>
            </div>

            <div className="flex flex-col gap-24">
              <GrupoConfig titulo="Plano" className={cn('border border-neutral-100 px-24 pt-24', pro ? 'pb-8' : 'pb-24')}>
                <div className="flex items-center justify-between gap-16">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-label text-neutral-900">{pro ? 'Pro' : 'Grátis'}</h3>
                    <p className="text-caption text-neutral-500">
                      {pro ? `Renova em ${dataRenovacao(usuario.proDesde)}` : 'Renova à meia-noite'}
                    </p>
                  </div>
                  <Pill>Plano atual</Pill>
                </div>

                {pro ? (
                  <div className="mt-20 divide-y divide-neutral-100">
                    <LinhaConfig recuo={false} rotulo="Análises" valor="Ilimitadas" />
                    <LinhaConfig recuo={false} rotulo="Gerenciar assinatura" onClick={() => setModal('assinatura')} />
                  </div>
                ) : (
                  <>
                    <div className="mt-20 flex flex-col gap-8">
                      <div aria-hidden="true" className="flex gap-6">
                        {Array.from({ length: limite }, (_, i) => (
                          <span key={i} className={cn('h-8 w-28 rounded-full', i < usadas ? 'bg-neutral-900' : 'bg-neutral-200')} />
                        ))}
                      </div>
                      <p className="text-caption text-neutral-500">
                        {Math.min(usadas, limite)} de {limite} análises usadas hoje
                      </p>
                    </div>

                    <div className="mt-20 flex items-center justify-between gap-16 rounded-lg bg-primary-50 p-16">
                      <div className="flex flex-col gap-2">
                        <p className="flex items-center gap-4 text-label text-neutral-900">
                          <span aria-hidden="true" className="text-primary-500">
                            ✦
                          </span>
                          Fitcheck Pro
                        </p>
                        <p className="text-caption text-primary-600">Análises ilimitadas, todo dia</p>
                      </div>
                      <Button size="xs" className="font-display font-normal" onClick={() => atualizar({ plano: 'pro', proDesde: new Date().toISOString() })}>
                        Assinar Pro
                      </Button>
                    </div>
                  </>
                )}
              </GrupoConfig>

              <GrupoConfig titulo="Conta" className="divide-y divide-neutral-100">
                <LinhaConfig rotulo="Nome" valor={nome} onClick={() => setModal('nome')} />
                <LinhaConfig rotulo="E-mail" valor={usuario.email ?? 'Não informado'} />
                <LinhaConfig rotulo="Login" valor={nomesLogin[usuario.provedor]} />
                <LinhaConfig
                  rotulo="Histórico de análises"
                  valor={String(usuario.analises.length)}
                  onClick={() => navigate('/historico', { state: { de: '/conta' } })}
                />
              </GrupoConfig>

              <div className="overflow-hidden rounded-2xl border border-neutral-100 bg-neutral-50">
                <LinhaConfig rotulo="Sair" icone={LogoutCurve} onClick={() => encerrar(false)} className="hover:bg-neutral-100" />
              </div>

              <button
                type="button"
                onClick={() => setModal('excluir')}
                className="cursor-pointer self-center rounded-xs text-caption text-red-500 transition-colors duration-200 ease-apple hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
              >
                Excluir conta
              </button>
            </div>
          </div>
        </div>
      </main>

      <ModalNome
        aberto={modal === 'nome'}
        onFechar={fechar}
        nome={nome}
        onSalvar={(novo) => {
          atualizar({ nome: novo })
          fechar()
        }}
      />
      <ModalAssinatura
        aberto={modal === 'assinatura'}
        onFechar={fechar}
        renovacao={dataRenovacao(usuario.proDesde)}
        onCancelarAssinatura={() => {
          atualizar({ plano: 'gratis', proDesde: undefined })
          fechar()
        }}
      />
      <ModalExcluir aberto={modal === 'excluir'} onFechar={fechar} onExcluir={() => encerrar(true)} />
    </div>
  )
}
