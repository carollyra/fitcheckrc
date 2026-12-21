import { Footer, type FooterColumn, type FooterLink } from '../../ds/components/Footer'
import { Marca } from '../../ds/components/Marca'

const colunas: FooterColumn[] = [
  {
    title: 'Produto',
    links: [
      { label: 'Como funciona', href: '#como-funciona' },
      { label: 'Recursos', href: '#recursos' },
      { label: 'Planos', href: '#planos' },
      { label: 'Perguntas', href: '#perguntas' },
    ],
  },
  {
    title: 'Conta',
    links: [
      { label: 'Entrar', to: '/login' },
      { label: 'Criar conta', to: '/login' },
      { label: 'Histórico', to: '/historico' },
    ],
  },
]

/* O projeto ainda não tem páginas de termos e privacidade: a linha final só leva ao repositório. */
const externos: FooterLink[] = [{ label: 'GitHub', href: 'https://github.com/carollyra/fitcheckrc', external: true }]

const ANO = new Date().getFullYear()

export function Rodape() {
  return (
    <Footer
      brand={<Marca />}
      tagline="Seu currículo na medida de cada vaga."
      columns={colunas}
      copyright={`© ${ANO} Fitcheck`}
      legal={externos}
      extra={<p className="ds-rotulo">Feito no Brasil</p>}
    />
  )
}
