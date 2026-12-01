import { ArrowLeft } from 'iconsax-react'
import { useEffect, useEffectEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { cn } from '../lib/cn'
import { nomeDaRota, type EstadoNavegacao } from '../state/navegacao'
import { useAuth } from '../state/useAuth'
import { Icon } from './ui/Icon'

/**
 * Voltar no estilo iOS ("‹ Chat"). Volta no histórico do navegador; se a página
 * foi aberta direto pelo link, vai para o chat (logado) ou para a Home. Esc também volta.
 */
export function BotaoVoltar({ className }: { className?: string }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { usuario } = useAuth()
  const de = (location.state as EstadoNavegacao)?.de
  const destino = de ? nomeDaRota(de) : undefined

  const voltar = () => {
    if (location.key !== 'default') navigate(-1)
    else navigate(usuario ? '/chat' : '/', { replace: true })
  }

  const aoTeclar = useEffectEvent((event: KeyboardEvent) => {
    if (event.key !== 'Escape' || event.defaultPrevented) return
    // Com um modal ou menu aberto, o Esc fecha só ele.
    if (document.querySelector('[role="dialog"], [role="menu"]')) return
    voltar()
  })

  useEffect(() => {
    const ouvir = (event: KeyboardEvent) => aoTeclar(event)
    document.addEventListener('keydown', ouvir)
    return () => document.removeEventListener('keydown', ouvir)
  }, [])

  return (
    <button
      type="button"
      onClick={voltar}
      aria-label={destino ? `Voltar para ${destino}` : 'Voltar'}
      className={cn(
        'flex cursor-pointer items-center gap-4 self-start rounded-xs text-label text-neutral-500 transition-colors duration-180 ease-out hover:text-neutral-900',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400',
        className,
      )}
    >
      <Icon icon={ArrowLeft} />
      {destino ?? 'Voltar'}
    </button>
  )
}
