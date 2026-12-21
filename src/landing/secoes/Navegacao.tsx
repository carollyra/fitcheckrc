import { useNavigate } from 'react-router'
import { Button } from '../../ds/components/Button'
import { Marca } from '../../ds/components/Marca'
import { Navbar, NavbarAcao, type NavbarLink } from '../../ds/components/Navbar'
import { useAuth } from '../../state/useAuth'
import { ROTA_ANALISE } from '../rotas'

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
          <NavbarAcao onClick={() => navigate(usuario ? '/conta' : '/login')}>{usuario ? 'Minha conta' : 'Entrar'}</NavbarAcao>
          <Button onClick={() => navigate(ROTA_ANALISE)}>Analisar currículo</Button>
        </>
      }
    />
  )
}
