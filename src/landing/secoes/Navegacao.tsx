import { useNavigate } from 'react-router'
import { Button } from '../../ds/components/Button'
import { Marca } from '../../ds/components/Marca'
import { Navbar, type NavbarLink } from '../../ds/components/Navbar'
import { useAuth } from '../../state/useAuth'
import { irParaCampoDaVaga } from '../foco'

/* A rolagem suave até as âncoras vem do `scroll-behavior` da página, que já respeita menos movimento. */
const links: NavbarLink[] = [
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Recursos', href: '#recursos' },
  { label: 'Planos', href: '#planos' },
  { label: 'Perguntas', href: '#perguntas' },
]

export function Navegacao() {
  const { usuario } = useAuth()
  const navigate = useNavigate()

  return (
    <Navbar
      brand={<Marca to="/" onClick={() => window.scrollTo({ top: 0 })} />}
      links={links}
      actions={
        <>
          <Button variant="ghost" size="sm" onClick={() => navigate(usuario ? '/conta' : '/login')}>
            {usuario ? 'Minha conta' : 'Entrar'}
          </Button>
          <Button size="sm" onClick={irParaCampoDaVaga}>
            Analisar currículo
          </Button>
        </>
      }
    />
  )
}
