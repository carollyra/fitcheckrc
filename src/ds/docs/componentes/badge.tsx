import { Crown, Danger, TickCircle } from 'iconsax-react'
import { Badge } from '../../components/Badge'
import type { ComponenteDoc } from '../tipos'

export const doc: ComponenteDoc = {
  slug: 'badge',
  titulo: 'Badge',
  descricao: 'Selo pequeno para status, contagens e planos.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela'],
  principal: {
    Preview: () => (
      <>
        <Badge variant="success" dot>
          Aprovado
        </Badge>
        <Badge>6 de 6 palavras</Badge>
        <Badge variant="brand" appearance="solid">
          Pro
        </Badge>
        <Badge variant="danger" icon={Danger}>
          Faltando
        </Badge>
      </>
    ),
    codigo: `
<Badge variant="success" dot>Aprovado</Badge>
<Badge>6 de 6 palavras</Badge>
<Badge variant="brand" appearance="solid">Pro</Badge>
<Badge variant="danger" icon={Danger}>Faltando</Badge>
`,
  },
  Vitrine: () => (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <Badge variant="success" dot>
        Aprovado
      </Badge>
      <Badge variant="brand" appearance="solid">
        Pro
      </Badge>
      <Badge variant="danger">Faltando</Badge>
    </div>
  ),
  instalacao: {
    principal: `import { Badge } from '@/ds'`,
    granular: `import { Badge } from '@/ds/components/Badge'`,
  },
  uso: `
import { Badge } from '@/ds'

export function StatusDaAnalise() {
  return <Badge variant="success" dot>Aprovado</Badge>
}
`,
  quandoUsar: [
    'Para o status de um item: aprovado, faltando, em análise.',
    'Para uma contagem curta ao lado de um título: "6 de 6 palavras".',
    'Para marcar o plano ou a novidade de um recurso: "Pro".',
  ],
  quandoNaoUsar: [
    'Para filtros e rótulos que ligam e desligam: use Pill.',
    'Para um aviso com explicação e ação: use Banner.',
    'Para a ação principal de uma área: use Button.',
  ],
  exemplos: [
    {
      titulo: 'Variantes',
      descricao: 'Neutro, marca, info, sucesso, alerta e erro. A cor acompanha o sentido, nunca a decoração.',
      codigo: `
<Badge variant="neutral">6 de 6 palavras</Badge>
<Badge variant="brand">Pro</Badge>
<Badge variant="info">Em análise</Badge>
<Badge variant="success">Aprovado</Badge>
<Badge variant="warning">Revisar</Badge>
<Badge variant="danger">Faltando</Badge>
`,
      Preview: () => (
        <>
          <Badge variant="neutral">6 de 6 palavras</Badge>
          <Badge variant="brand">Pro</Badge>
          <Badge variant="info">Em análise</Badge>
          <Badge variant="success">Aprovado</Badge>
          <Badge variant="warning">Revisar</Badge>
          <Badge variant="danger">Faltando</Badge>
        </>
      ),
    },
    {
      titulo: 'Aparência preenchida',
      descricao: 'solid usa a cor cheia e pesa mais. Guarde para um selo por área, como o plano.',
      codigo: `
<Badge appearance="solid" variant="neutral">6 de 6 palavras</Badge>
<Badge appearance="solid" variant="brand">Pro</Badge>
<Badge appearance="solid" variant="info">Em análise</Badge>
<Badge appearance="solid" variant="success">Aprovado</Badge>
<Badge appearance="solid" variant="warning">Revisar</Badge>
<Badge appearance="solid" variant="danger">Faltando</Badge>
<Badge appearance="outline" variant="neutral">Só contorno</Badge>
`,
      Preview: () => (
        <>
          <Badge appearance="solid" variant="neutral">
            6 de 6 palavras
          </Badge>
          <Badge appearance="solid" variant="brand">
            Pro
          </Badge>
          <Badge appearance="solid" variant="info">
            Em análise
          </Badge>
          <Badge appearance="solid" variant="success">
            Aprovado
          </Badge>
          <Badge appearance="solid" variant="warning">
            Revisar
          </Badge>
          <Badge appearance="solid" variant="danger">
            Faltando
          </Badge>
          <Badge appearance="outline" variant="neutral">
            Só contorno
          </Badge>
        </>
      ),
    },
    {
      titulo: 'Com ponto',
      descricao: 'O ponto reforça que o selo é um status. O texto continua dizendo qual.',
      codigo: `
<Badge variant="success" dot>Aprovado</Badge>
<Badge variant="danger" dot>Faltando</Badge>
<Badge variant="neutral" dot size="lg">Em análise</Badge>
`,
      Preview: () => (
        <>
          <Badge variant="success" dot>
            Aprovado
          </Badge>
          <Badge variant="danger" dot>
            Faltando
          </Badge>
          <Badge variant="neutral" dot size="lg">
            Em análise
          </Badge>
        </>
      ),
    },
    {
      titulo: 'Com ícone',
      descricao: 'O ícone é decorativo: o sentido está no texto.',
      codigo: `
<Badge variant="success" icon={TickCircle}>Aprovado</Badge>
<Badge variant="brand" icon={Crown}>Pro</Badge>
<Badge variant="danger" icon={Danger}>Faltando</Badge>
`,
      Preview: () => (
        <>
          <Badge variant="success" icon={TickCircle}>
            Aprovado
          </Badge>
          <Badge variant="brand" icon={Crown}>
            Pro
          </Badge>
          <Badge variant="danger" icon={Danger}>
            Faltando
          </Badge>
        </>
      ),
    },
    {
      titulo: 'Em uma frase',
      descricao: 'O selo acompanha a linha de base do texto. Em texto corrido, prefira o tamanho sm.',
      codigo: `
<p className="text-ds-legenda text-ds-default">
  Seu currículo tem <Badge size="sm" variant="success">6 de 6 palavras</Badge> da vaga, e o
  download em PDF faz parte do plano <Badge size="sm" variant="brand">Pro</Badge>.
</p>
`,
      Preview: () => (
        <p className="max-w-[420px] text-ds-legenda text-ds-default">
          Seu currículo tem{' '}
          <Badge size="sm" variant="success">
            6 de 6 palavras
          </Badge>{' '}
          da vaga, e o download em PDF faz parte do plano{' '}
          <Badge size="sm" variant="brand">
            Pro
          </Badge>
          .
        </p>
      ),
    },
    {
      titulo: 'Como link',
      descricao: 'Com href, o selo vira um link de verdade: entra no Tab, ganha o anel de foco e sublinha no hover.',
      codigo: `
<Badge href="/conta" variant="brand" icon={Crown}>Pro</Badge>
<Badge href="/historico" variant="danger" dot>Faltando</Badge>
`,
      Preview: () => (
        <>
          <Badge href="/conta" variant="brand" icon={Crown}>
            Pro
          </Badge>
          <Badge href="/historico" variant="danger" dot>
            Faltando
          </Badge>
        </>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Texto curto',
      texto: 'Uma a três palavras. O selo não quebra linha: se o texto precisa de uma frase, o lugar dele é um Banner ou o texto ao lado.',
    },
    {
      titulo: 'Cor com sentido',
      texto: 'Sucesso para o que está pronto, erro para o que falta, alerta para o que pede revisão. Marca fica para plano e novidade. Na dúvida, neutro.',
    },
    {
      titulo: 'Um selo forte por área',
      texto: 'A aparência solid chama mais atenção que o texto em volta. Vários selos cheios lado a lado disputam entre si: deixe os demais em soft.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'A cor não fala sozinha',
      texto: 'O status precisa estar escrito no selo. O ponto e o ícone são decorativos e ficam fora da leitura.',
    },
    {
      titulo: 'Contraste',
      texto: 'Todas as combinações de fundo e texto passam do contraste AA nos dois temas, inclusive a aparência solid.',
    },
    {
      titulo: 'Selo como link',
      texto: 'Com href, o texto do selo é o nome do link. Se o destino não fica claro só por ele, complete com aria-label: "Ver o plano Pro".',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao selo, só quando ele é link.'],
          ['Enter', 'Segue o link.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Badge',
      props: [
        { nome: 'variant', tipo: "'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'danger'", padrao: "'neutral'", descricao: 'Tom do selo.' },
        { nome: 'appearance', tipo: "'soft' | 'solid' | 'outline'", padrao: "'soft'", descricao: 'Fundo suave, cor cheia ou só o contorno.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 20, 24 ou 28px.' },
        { nome: 'dot', tipo: 'boolean', padrao: 'false', descricao: 'Ponto de status antes do texto.' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
        { nome: 'href', tipo: 'string', descricao: 'Renderiza o selo como link.' },
        { nome: 'target', tipo: 'string', descricao: 'Só com href. Com _blank, o rel de segurança entra sozinho.' },
        { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Texto do selo.' },
        { nome: '...span', tipo: 'HTMLAttributes', descricao: 'Aceita os atributos nativos, como title e aria-label.' },
      ],
    },
  ],
}
