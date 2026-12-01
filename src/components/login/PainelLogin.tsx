import { Link } from 'react-router'
import { mensagensLogin } from '../../data/login'
import { cn } from '../../lib/cn'
import { Logo } from '../Logo'
import { CartaoVidro } from './CartaoVidro'

/** Lado visual do login: degradê, marca, chamada e o cartão de vidro. */
export function PainelLogin({ className }: { className?: string }) {
  return (
    <aside
      aria-label="Sobre o Fitcheck"
      className={cn(
        'painel-login relative isolate w-full max-w-painel-login min-w-0 flex-col justify-between gap-40 overflow-hidden rounded-2xl p-40',
        className,
      )}
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10">
        <span className="elipse-login elipse-login-1" />
        <span className="elipse-login elipse-login-2" />
        <span className="elipse-login elipse-login-3" />
        <span className="elipse-login elipse-login-4" />
      </span>

      <Link
        to="/"
        aria-label="Fitcheck, página inicial"
        className="self-start rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500"
      >
        <Logo />
      </Link>

      <div className="flex flex-col gap-24">
        <div className="flex flex-col gap-8">
          <p className="text-label text-primary-50">Para cada vaga, um currículo</p>
          <p className="max-w-chamada font-display text-h2 font-semibold text-primary-50">
            Seu currículo, ajustado para a vaga que você quer
          </p>
        </div>
        <CartaoVidro mensagens={mensagensLogin} />
      </div>
    </aside>
  )
}
