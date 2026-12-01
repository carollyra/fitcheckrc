import { Link } from 'react-router'
import { Logo } from './Logo'
import { Button } from './ui/Button'

const navLink =
  'rounded-xs text-label text-neutral-700 transition-colors duration-200 ease-apple hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400'

export function Header() {
  return (
    <header className="absolute inset-x-0 top-24 z-20 px-20">
      <div className="mx-auto flex h-40 w-full max-w-header items-center justify-between">
        <Link to="/" aria-label="Fitcheck, página inicial" className="rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400">
          <Logo />
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-24">
          <a href="#planos" className={navLink}>
            Planos
          </a>
          <Link to="/login" className={navLink}>
            Entrar
          </Link>
          <Button as={Link} to="/login" variant="glass">
            Criar conta
          </Button>
        </nav>
      </div>
    </header>
  )
}
