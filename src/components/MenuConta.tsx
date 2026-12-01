import { TickCircle } from 'iconsax-react'
import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { cn } from '../lib/cn'
import { itemLista, navegarComSetas } from '../lib/lista'
import { useAuth } from '../state/useAuth'
import { Icon } from './ui/Icon'

const foco = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400'

const destinos = [
  { rotulo: 'Histórico', para: '/historico' },
  { rotulo: 'Conta', para: '/conta' },
]

/** Avatar do topo com o menu da conta: Histórico, Conta e Sair. */
export function MenuConta({ letra }: { letra: string }) {
  const { usuario, sair } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const menuId = useId()
  const raizRef = useRef<HTMLDivElement>(null)
  const botaoRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [aberto, setAberto] = useState(false)
  const [pelaTecla, setPelaTecla] = useState(false)

  useEffect(() => {
    if (!aberto) return
    // Pelo teclado, o foco vai para o primeiro item; pelo mouse, nenhum item fica destacado.
    if (pelaTecla) menuRef.current?.querySelector<HTMLElement>('[data-item]')?.focus()
    else menuRef.current?.focus()

    const aoClicarFora = (event: PointerEvent) => {
      if (!raizRef.current?.contains(event.target as Node)) setAberto(false)
    }
    document.addEventListener('pointerdown', aoClicarFora)
    return () => document.removeEventListener('pointerdown', aoClicarFora)
  }, [aberto, pelaTecla])

  const fechar = (devolverFoco = true) => {
    setAberto(false)
    if (devolverFoco) botaoRef.current?.focus()
  }

  const ir = (para: string) => {
    fechar(false)
    if (para !== location.pathname) navigate(para, { state: { de: location.pathname } })
  }

  const alternar = (event: MouseEvent<HTMLButtonElement>) => {
    setPelaTecla(event.detail === 0)
    setAberto((valor) => !valor)
  }

  return (
    <div ref={raizRef} className="relative">
      <button
        ref={botaoRef}
        type="button"
        aria-label="Menu da conta"
        aria-haspopup="menu"
        aria-expanded={aberto}
        aria-controls={menuId}
        onClick={alternar}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && !aberto) {
            event.preventDefault()
            setPelaTecla(true)
            setAberto(true)
          }
        }}
        className={cn(
          'flex size-32 cursor-pointer items-center justify-center rounded-full bg-neutral-100 font-display text-label text-neutral-700 transition-colors duration-200 ease-apple hover:bg-neutral-200',
          foco,
        )}
      >
        <span aria-hidden="true">{letra}</span>
      </button>

      {aberto && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label="Menu da conta"
          tabIndex={-1}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              fechar()
            } else if (event.key === 'Tab') {
              fechar(false)
            } else {
              navegarComSetas(event)
            }
          }}
          className="absolute top-full right-0 z-40 mt-8 flex w-240 animate-fade-up flex-col rounded-xl bg-neutral-0 p-4 shadow-md outline-none"
        >
          <div className="flex flex-col px-12 pt-8 pb-10">
            <span className="truncate text-label text-neutral-900">{usuario?.nome ?? 'Visitante'}</span>
            <span className="truncate text-caption text-neutral-500">
              {usuario?.email ?? (usuario ? 'Conta conectada' : 'Entre para salvar suas análises')}
            </span>
          </div>

          {destinos.map(({ rotulo, para }) => {
            const atual = location.pathname === para
            return (
              <button
                key={para}
                type="button"
                role="menuitem"
                data-item
                aria-current={atual ? 'page' : undefined}
                onClick={() => ir(para)}
                className={cn(
                  'flex w-full cursor-pointer items-center justify-between gap-8 rounded-lg px-12 py-8 text-left text-body-sm text-neutral-900',
                  itemLista,
                  atual ? 'border-transparent bg-neutral-50 font-medium' : 'border-transparent',
                )}
              >
                {rotulo}
                {atual && <Icon icon={TickCircle} className="text-neutral-500" />}
              </button>
            )
          })}

          {usuario && (
            <>
              <div role="separator" className="mx-12 my-4 h-px bg-neutral-100" />
              <button
                type="button"
                role="menuitem"
                data-item
                onClick={() => {
                  fechar(false)
                  // A rota troca antes de a sessão sumir, para as páginas da conta não desviarem para o login.
                  navigate('/', { replace: true, flushSync: true })
                  sair()
                }}
                className={cn(
                  'flex w-full cursor-pointer items-center rounded-lg border-transparent px-12 py-8 text-left text-body-sm text-neutral-900',
                  itemLista,
                )}
              >
                Sair
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
