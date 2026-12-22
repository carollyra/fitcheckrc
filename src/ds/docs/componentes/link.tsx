import { Link } from '../../components/Link'
import type { ComponenteDoc } from '../tipos'

export const doc: ComponenteDoc = {
  slug: 'link',
  titulo: 'Link',
  descricao: 'Link de texto, para navegar dentro ou fora do Fitcheck.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <>
        <Link href="/historico">Ver todas as análises</Link>
        <Link href="/analise" variant="standalone">
          Ver exemplo de análise
        </Link>
      </>
    ),
    codigo: `
<Link href="/historico">Ver todas as análises</Link>
<Link href="/analise" variant="standalone">Ver exemplo de análise</Link>
`,
  },
  Vitrine: () => (
    <Link href="/analise" variant="standalone">
      Ver exemplo de análise
    </Link>
  ),
  instalacao: {
    principal: `import { Link } from '@/ds'`,
    granular: `import { Link } from '@/ds/components/Link'`,
  },
  uso: `
import { Link } from '@/ds'

export function Rodape() {
  return (
    <p>
      Dúvidas sobre a nota? <Link to="/historico">Veja as suas análises</Link>.
    </p>
  )
}
`,
  quandoUsar: [
    'Para levar a outra página ou a outro site, dentro de um texto ou sozinho.',
    'Com to, para rotas do Fitcheck, sem recarregar a página.',
    'Com external, para sites de fora, que abrem em nova aba.',
  ],
  quandoNaoUsar: [
    'Para uma ação que muda algo na tela, como salvar ou excluir: use Button.',
    'Para um link com peso de botão: use Button com href.',
    'Para a navegação principal: use Navbar ou Sidebar.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Com href renderiza uma âncora comum. Com to, usa a rota interna.',
      codigo: `
<Link href="/historico">Ver todas as análises</Link>
<Link to="/conta">Ir para a minha conta</Link>
`,
      Preview: () => (
        <>
          <Link href="/historico">Ver todas as análises</Link>
          <Link to="/conta">Ir para a minha conta</Link>
        </>
      ),
    },
    {
      titulo: 'Em texto corrido',
      descricao: 'Sem size, o link herda o tamanho do texto em volta. O sublinhado o separa do texto sem depender da cor.',
      codigo: `
<p className="text-ds-corpo text-ds-default">
  A nota de aderência compara a vaga com o seu currículo. Veja{' '}
  <Link href="/analise">um exemplo de análise</Link> antes de enviar o seu.
</p>
`,
      Preview: () => (
        <p className="max-w-[460px] text-ds-corpo text-ds-default">
          A nota de aderência compara a vaga com o seu currículo. Veja <Link href="/analise">um exemplo de análise</Link> antes de enviar o seu.
        </p>
      ),
    },
    {
      titulo: 'Externo',
      descricao: 'external abre em nova aba, põe rel="noopener noreferrer", mostra o ícone e avisa o leitor de tela.',
      codigo: `<Link href="https://www.linkedin.com/jobs" external>Abrir a vaga no LinkedIn</Link>`,
      Preview: () => (
        <Link href="https://www.linkedin.com/jobs" external>
          Abrir a vaga no LinkedIn
        </Link>
      ),
    },
    {
      titulo: 'Variantes',
      descricao: 'inline é o padrão, sublinhado e na cor de link. muted é o discreto, para rodapés e listas. standalone fica sozinho, com seta.',
      codigo: `
<Link href="/analise">Padrão</Link>
<Link href="/analise" variant="muted">Discreto</Link>
<Link href="/analise" variant="standalone">Sozinho, com seta</Link>
`,
      Preview: () => (
        <>
          <Link href="/analise" size="md">
            Padrão
          </Link>
          <Link href="/analise" variant="muted">
            Discreto
          </Link>
          <Link href="/analise" variant="standalone">
            Sozinho, com seta
          </Link>
        </>
      ),
    },
    {
      titulo: 'Desabilitado',
      descricao: 'O link perde o destino, ganha aria-disabled e continua no caminho do Tab.',
      codigo: `
<Link href="/historico" disabled>Ver todas as análises</Link>
<Link href="/analise" variant="standalone" disabled>Ver exemplo de análise</Link>
`,
      Preview: () => (
        <>
          <Link href="/historico" size="md" disabled>
            Ver todas as análises
          </Link>
          <Link href="/analise" variant="standalone" disabled>
            Ver exemplo de análise
          </Link>
        </>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Texto do link',
      texto: 'O texto diz para onde o link leva: "Ver todas as análises". Evite "clique aqui" e "saiba mais", que não dizem nada fora da frase.',
    },
    {
      titulo: 'Link ou botão',
      texto: 'Link navega, botão age. Se o clique muda de página, é Link. Se muda algo na tela ou na conta, é Button.',
    },
    {
      titulo: 'Quando usar o discreto',
      texto: 'Em rodapés, legendas e listas com muitos links, onde a cor de link em todos pesaria demais. Em texto corrido, fique no padrão: o discreto só ganha sublinhado no hover.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nome acessível',
      texto: 'O texto do link é o nome. Links com o mesmo texto na mesma tela devem levar ao mesmo lugar.',
    },
    {
      titulo: 'Nova aba',
      texto: 'Com external, o leitor de tela ouve "(abre em nova aba)" depois do texto. O ícone é decorativo.',
    },
    {
      titulo: 'Desabilitado',
      texto: 'Sem destino, o elemento mantém role="link" com aria-disabled="true" e continua focável, para ser anunciado como indisponível.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao link.'],
          ['Enter', 'Segue o link.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'A seta do standalone desliza 4px no hover. Com a preferência por menos movimento, ela fica parada.',
    },
  ],
  api: [
    {
      nome: 'Link',
      props: [
        { nome: 'href', tipo: 'string', descricao: 'Endereço comum: renderiza uma âncora.' },
        { nome: 'to', tipo: 'string', descricao: 'Rota interna, sem recarregar a página.' },
        { nome: 'variant', tipo: "'inline' | 'muted' | 'standalone'", padrao: "'inline'", descricao: 'Padrão sublinhado, discreto ou sozinho com seta.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", descricao: 'Sem ele, o inline herda o tamanho do texto em volta e os outros usam md.' },
        { nome: 'external', tipo: 'boolean', padrao: 'false', descricao: 'Abre em nova aba, com ícone, rel de segurança e aviso.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Tira o destino e marca aria-disabled.' },
        { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Texto do link.' },
        { nome: '...a', tipo: 'AnchorHTMLAttributes', descricao: 'Aceita os atributos nativos da âncora.' },
      ],
    },
  ],
}
