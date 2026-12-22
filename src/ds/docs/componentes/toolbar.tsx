import { Add, CloseCircle, DocumentDownload, Edit2, ExportSquare, Filter, Refresh2, SearchNormal1, Trash } from 'iconsax-react'
import { useId, useState } from 'react'
import { Button } from '../../components/Button'
import { Combobox } from '../../components/Combobox'
import { Icon } from '../../components/Icon'
import { Input } from '../../components/Input'
import { Select } from '../../components/Select'
import { Toolbar } from '../../components/Toolbar'
import { Tooltip } from '../../components/Tooltip'
import type { ComponenteDoc } from '../tipos'

type Analise = { vaga: string; empresa: string; nota: number }

const historico: Analise[] = [
  { vaga: 'Product Designer Pleno', empresa: 'Nubank', nota: 86 },
  { vaga: 'UX Designer Sênior', empresa: 'iFood', nota: 72 },
  { vaga: 'Designer de Produto', empresa: 'Stone', nota: 48 },
  { vaga: 'UX Researcher', empresa: 'Mercado Livre', nota: 91 },
]

const faixas = [
  { value: 'todas', label: 'Todas as notas' },
  { value: 'alta', label: '75 ou mais' },
  { value: 'media', label: 'De 50 a 74' },
  { value: 'baixa', label: 'Abaixo de 50' },
]

const naFaixa = (nota: number, faixa: string) =>
  faixa === 'alta' ? nota >= 75 : faixa === 'media' ? nota >= 50 && nota < 75 : faixa === 'baixa' ? nota < 50 : true

const contem = (texto: string, termo: string) => texto.toLowerCase().includes(termo.trim().toLowerCase())

/** Lista filtrada embaixo da barra, com a contagem anunciada a cada mudança. */
function Resultado({ itens }: { itens: Analise[] }) {
  return (
    <div className="flex flex-col gap-8">
      <p aria-live="polite" className="text-ds-pequeno text-ds-subtle">
        {itens.length === 0 ? 'Nenhuma análise encontrada' : itens.length === 1 ? '1 análise' : `${itens.length} análises`}
      </p>
      <ul role="list" className="flex flex-col gap-4 text-ds-legenda text-ds-default">
        {itens.map((item) => (
          <li key={item.empresa} className="flex justify-between gap-16 rounded-ds-sm bg-ds-base px-12 py-8">
            <span className="min-w-0 truncate">
              {item.vaga} · {item.empresa}
            </span>
            <span className="font-medium text-ds-strong">{item.nota}/100</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Principal() {
  const [termo, setTermo] = useState('')
  const [faixa, setFaixa] = useState('todas')
  const itens = historico.filter((item) => contem(`${item.vaga} ${item.empresa}`, termo) && naFaixa(item.nota, faixa))
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-16">
      <Toolbar.Root aria-label="Filtrar histórico">
        <Input
          size="sm"
          type="search"
          aria-label="Buscar por vaga"
          placeholder="Buscar por vaga"
          leftIcon={SearchNormal1}
          value={termo}
          onChange={(evento) => setTermo(evento.target.value)}
          className="min-w-144 flex-1"
        />
        <Select size="sm" aria-label="Filtrar por nota" options={faixas} value={faixa} onValueChange={setFaixa} className="w-[164px]" />
        <Toolbar.Separator />
        <Toolbar.Button
          icon={Refresh2}
          onClick={() => {
            setTermo('')
            setFaixa('todas')
          }}
        >
          Limpar
        </Toolbar.Button>
      </Toolbar.Root>
      <Resultado itens={itens} />
    </div>
  )
}

function Busca() {
  const [termo, setTermo] = useState('')
  return (
    <div className="mx-auto flex w-full max-w-[520px] flex-col gap-16">
      <Toolbar.Root aria-label="Buscar no histórico">
        <Input
          size="sm"
          type="search"
          aria-label="Buscar por vaga ou empresa"
          placeholder="Buscar por vaga ou empresa"
          leftIcon={SearchNormal1}
          value={termo}
          onChange={(evento) => setTermo(evento.target.value)}
          className="min-w-144 flex-1"
        />
        {termo !== '' && (
          <Toolbar.Button icon={CloseCircle} onClick={() => setTermo('')}>
            Limpar
          </Toolbar.Button>
        )}
      </Toolbar.Root>
      <Resultado itens={historico.filter((item) => contem(`${item.vaga} ${item.empresa}`, termo))} />
    </div>
  )
}

function Filtro() {
  const [faixa, setFaixa] = useState('todas')
  const opcoes = [
    { valor: 'todas', rotulo: 'Todas' },
    { valor: 'alta', rotulo: '75 ou mais' },
    { valor: 'media', rotulo: '50 a 74' },
    { valor: 'baixa', rotulo: 'Abaixo de 50' },
  ]
  return (
    <div className="mx-auto flex w-full max-w-[520px] flex-col gap-16">
      <Toolbar.Root aria-label="Filtros do histórico">
        <span aria-hidden="true" className="flex items-center gap-6 px-6 text-ds-subtle">
          <Icon icon={Filter} size={16} />
          Nota
        </span>
        <Toolbar.Group aria-label="Filtrar por nota">
          {opcoes.map((opcao) => (
            <Toolbar.Button key={opcao.valor} pressed={faixa === opcao.valor} onClick={() => setFaixa(opcao.valor)}>
              {opcao.rotulo}
            </Toolbar.Button>
          ))}
        </Toolbar.Group>
      </Toolbar.Root>
      <Resultado itens={historico.filter((item) => naFaixa(item.nota, faixa))} />
    </div>
  )
}

function Compostos() {
  const [faixa, setFaixa] = useState('todas')
  const [empresa, setEmpresa] = useState<string | null>(null)
  const itens = historico.filter((item) => naFaixa(item.nota, faixa) && (empresa === null || item.empresa === empresa))
  return (
    <div className="mx-auto flex w-full max-w-[520px] flex-col gap-16">
      <Toolbar.Root aria-label="Filtrar histórico por nota e empresa">
        <Select size="sm" aria-label="Nota" options={faixas} value={faixa} onValueChange={setFaixa} className="w-[164px]" />
        <Combobox
          size="sm"
          aria-label="Empresa"
          placeholder="Empresa"
          items={historico.map((item) => item.empresa)}
          value={empresa}
          onValueChange={setEmpresa}
          className="min-w-144 flex-1"
        />
      </Toolbar.Root>
      <Resultado itens={itens} />
    </div>
  )
}

function Botoes() {
  const [aviso, setAviso] = useState('')
  const [fixado, setFixado] = useState(false)
  return (
    <div className="flex flex-col items-center gap-12">
      <Toolbar.Root aria-label="Ações do currículo">
        <Toolbar.Button icon={Add} onClick={() => setAviso('Nova análise iniciada')}>
          Nova análise
        </Toolbar.Button>
        <Toolbar.Button icon={Edit2} onClick={() => setAviso('Editando o currículo')}>
          Editar
        </Toolbar.Button>
        <Toolbar.Button pressed={fixado} onClick={() => setFixado((valor) => !valor)}>
          Fixar no topo
        </Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Button icon={DocumentDownload} disabled>
          Baixar PDF
        </Toolbar.Button>
        <Button size="sm" variant="tertiary" leftIcon={Trash} onClick={() => setAviso('Currículo movido para a lixeira')}>
          Excluir
        </Button>
      </Toolbar.Root>
      <p aria-live="polite" className="min-h-20 text-ds-legenda text-ds-subtle">
        {aviso}
      </p>
    </div>
  )
}

function Rotulos() {
  const id = useId()
  return (
    <div className="flex flex-col items-center gap-8">
      <p id={id} className="ds-rotulo">
        Versão para a vaga do Nubank
      </p>
      <Toolbar.Root aria-labelledby={id}>
        <Toolbar.Group aria-label="Editar">
          <Tooltip content="Editar currículo">
            <Toolbar.Button iconOnly={Edit2} aria-label="Editar currículo" />
          </Tooltip>
          <Tooltip content="Analisar de novo">
            <Toolbar.Button iconOnly={Refresh2} aria-label="Analisar de novo" />
          </Tooltip>
        </Toolbar.Group>
        <Toolbar.Separator />
        <Toolbar.Group aria-label="Exportar">
          <Tooltip content="Baixar PDF">
            <Toolbar.Button iconOnly={DocumentDownload} aria-label="Baixar PDF" />
          </Tooltip>
          <Tooltip content="Excluir versão">
            <Toolbar.Button iconOnly={Trash} aria-label="Excluir versão" />
          </Tooltip>
        </Toolbar.Group>
      </Toolbar.Root>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'toolbar',
  titulo: 'Toolbar',
  descricao: 'Agrupa controles relacionados em uma barra que ocupa uma só parada do Tab.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela'],
  principal: {
    Preview: Principal,
    disposicao: 'livre',
    codigo: `
<Toolbar.Root aria-label="Filtrar histórico">
  <Input size="sm" type="search" aria-label="Buscar por vaga" placeholder="Buscar por vaga" leftIcon={SearchNormal1} value={termo} onChange={(evento) => setTermo(evento.target.value)} />
  <Select size="sm" aria-label="Filtrar por nota" options={faixas} value={faixa} onValueChange={setFaixa} />
  <Toolbar.Separator />
  <Toolbar.Button icon={Refresh2} onClick={limpar}>Limpar</Toolbar.Button>
</Toolbar.Root>
`,
  },
  Vitrine: () => (
    <Toolbar.Root aria-label="Ações do currículo">
      <Toolbar.Button icon={Edit2}>Editar</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button iconOnly={DocumentDownload} aria-label="Baixar PDF" />
      <Toolbar.Button iconOnly={Trash} aria-label="Excluir" />
    </Toolbar.Root>
  ),
  instalacao: {
    principal: `import { Toolbar } from '@/ds'`,
    granular: `import { Toolbar } from '@/ds/components/Toolbar'`,
  },
  uso: `
import { Toolbar } from '@/ds'

export function AcoesDoCurriculo() {
  return (
    <Toolbar.Root aria-label="Ações do currículo">
      <Toolbar.Button icon={Edit2} onClick={editar}>Editar</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button iconOnly={DocumentDownload} aria-label="Baixar PDF" onClick={baixar} />
    </Toolbar.Root>
  )
}
`,
  quandoUsar: [
    'Para três ou mais controles que agem sobre o mesmo conteúdo: filtros do histórico, ações de um currículo.',
    'Quando passar por todos os controles com Tab atrasaria quem navega pelo teclado.',
    'Para compor busca, seletores e botões em uma única faixa acima de uma lista ou tabela.',
  ],
  quandoNaoUsar: [
    'Para um ou dois botões: deixe-os soltos, cada um com sua parada do Tab.',
    'Para a navegação principal do produto: use Navbar ou Sidebar.',
    'Para trocar o conteúdo de uma área: use Tabs.',
    'Para um formulário com vários campos de texto: as setas ficariam presas aos campos.',
  ],
  exemplos: [
    {
      titulo: 'Busca',
      descricao: 'Um Input de busca dentro da barra. O botão Limpar entra quando há texto, e a barra o inclui no caminho das setas.',
      disposicao: 'livre',
      codigo: `
const [termo, setTermo] = useState('')

<Toolbar.Root aria-label="Buscar no histórico">
  <Input
    size="sm"
    type="search"
    aria-label="Buscar por vaga ou empresa"
    placeholder="Buscar por vaga ou empresa"
    leftIcon={SearchNormal1}
    value={termo}
    onChange={(evento) => setTermo(evento.target.value)}
  />
  {termo !== '' && (
    <Toolbar.Button icon={CloseCircle} onClick={() => setTermo('')}>Limpar</Toolbar.Button>
  )}
</Toolbar.Root>
`,
      Preview: Busca,
    },
    {
      titulo: 'Filtro',
      descricao: 'Botões de alternar com pressed, reunidos em um grupo com nome. O filtro ligado leva aria-pressed.',
      disposicao: 'livre',
      codigo: `
const [faixa, setFaixa] = useState('todas')

<Toolbar.Root aria-label="Filtros do histórico">
  <Toolbar.Group aria-label="Filtrar por nota">
    <Toolbar.Button pressed={faixa === 'todas'} onClick={() => setFaixa('todas')}>Todas</Toolbar.Button>
    <Toolbar.Button pressed={faixa === 'alta'} onClick={() => setFaixa('alta')}>75 ou mais</Toolbar.Button>
    <Toolbar.Button pressed={faixa === 'media'} onClick={() => setFaixa('media')}>50 a 74</Toolbar.Button>
    <Toolbar.Button pressed={faixa === 'baixa'} onClick={() => setFaixa('baixa')}>Abaixo de 50</Toolbar.Button>
  </Toolbar.Group>
</Toolbar.Root>
`,
      Preview: Filtro,
    },
    {
      titulo: 'Select e Combobox compostos',
      descricao: 'Select e Combobox entram na barra como qualquer controle. As setas para cima e para baixo continuam abrindo a lista; esquerda e direita seguem para o vizinho. No Combobox, que é um campo de texto, só quando o cursor está na borda.',
      disposicao: 'livre',
      codigo: `
<Toolbar.Root aria-label="Filtrar histórico por nota e empresa">
  <Select size="sm" aria-label="Nota" options={faixas} value={faixa} onValueChange={setFaixa} />
  <Combobox size="sm" aria-label="Empresa" placeholder="Empresa" items={['Nubank', 'iFood', 'Stone', 'Mercado Livre']} value={empresa} onValueChange={setEmpresa} />
</Toolbar.Root>
`,
      Preview: Compostos,
    },
    {
      titulo: 'Links',
      descricao: 'Toolbar.Link é um link de verdade, com a altura dos botões. Para a página atual, use current.',
      codigo: `
<Toolbar.Root aria-label="Atalhos da análise">
  <Toolbar.Link href="#analise" current>Análise</Toolbar.Link>
  <Toolbar.Link href="#curriculo">Currículo</Toolbar.Link>
  <Toolbar.Link href="#versoes">Versões</Toolbar.Link>
  <Toolbar.Separator />
  <Toolbar.Link href="https://www.linkedin.com/jobs" target="_blank" icon={ExportSquare}>Abrir a vaga</Toolbar.Link>
</Toolbar.Root>
`,
      Preview: () => (
        <Toolbar.Root aria-label="Atalhos da análise">
          <Toolbar.Link href="#analise" current onClick={(evento) => evento.preventDefault()}>
            Análise
          </Toolbar.Link>
          <Toolbar.Link href="#curriculo" onClick={(evento) => evento.preventDefault()}>
            Currículo
          </Toolbar.Link>
          <Toolbar.Link href="#versoes" onClick={(evento) => evento.preventDefault()}>
            Versões
          </Toolbar.Link>
          <Toolbar.Separator />
          <Toolbar.Link href="https://www.linkedin.com/jobs" target="_blank" icon={ExportSquare}>
            Abrir a vaga
          </Toolbar.Link>
        </Toolbar.Root>
      ),
    },
    {
      titulo: 'Botões',
      descricao: 'Toolbar.Button com ícone, de alternar e desabilitado. O Button do design system também funciona dentro da barra, para a ação de mais peso.',
      codigo: `
<Toolbar.Root aria-label="Ações do currículo">
  <Toolbar.Button icon={Add} onClick={novaAnalise}>Nova análise</Toolbar.Button>
  <Toolbar.Button icon={Edit2} onClick={editar}>Editar</Toolbar.Button>
  <Toolbar.Button pressed={fixado} onClick={() => setFixado(!fixado)}>Fixar no topo</Toolbar.Button>
  <Toolbar.Separator />
  <Toolbar.Button icon={DocumentDownload} disabled>Baixar PDF</Toolbar.Button>
  <Button size="sm" variant="tertiary" leftIcon={Trash} onClick={excluir}>Excluir</Button>
</Toolbar.Root>
`,
      Preview: Botoes,
    },
    {
      titulo: 'Rótulos acessíveis',
      descricao: 'A barra é nomeada pelo título visível, cada grupo tem aria-label e cada botão só de ícone tem aria-label mais uma dica para quem usa o mouse.',
      codigo: `
<p id="titulo-da-barra" className="ds-rotulo">Versão para a vaga do Nubank</p>
<Toolbar.Root aria-labelledby="titulo-da-barra">
  <Toolbar.Group aria-label="Editar">
    <Tooltip content="Editar currículo">
      <Toolbar.Button iconOnly={Edit2} aria-label="Editar currículo" />
    </Tooltip>
    <Tooltip content="Analisar de novo">
      <Toolbar.Button iconOnly={Refresh2} aria-label="Analisar de novo" />
    </Tooltip>
  </Toolbar.Group>
  <Toolbar.Separator />
  <Toolbar.Group aria-label="Exportar">
    <Tooltip content="Baixar PDF">
      <Toolbar.Button iconOnly={DocumentDownload} aria-label="Baixar PDF" />
    </Tooltip>
    <Tooltip content="Excluir versão">
      <Toolbar.Button iconOnly={Trash} aria-label="Excluir versão" />
    </Tooltip>
  </Toolbar.Group>
</Toolbar.Root>
`,
      Preview: Rotulos,
    },
  ],
  secoes: [
    {
      titulo: 'Comportamento',
      descricao: 'A barra usa foco itinerante: só um controle por vez fica no caminho do Tab.',
      topicos: [
        {
          titulo: 'Como o foco anda',
          texto: [
            'Tab entra na barra uma única vez e para no último controle que teve foco. Na primeira visita, para no primeiro.',
            'Dentro da barra, as setas esquerda e direita passam de um controle ao outro, na ordem em que aparecem. Home e End vão para as pontas. Com loop, a seta na última posição volta para a primeira.',
            'Clicar em um controle também o torna a parada do Tab, então mouse e teclado nunca discordam sobre onde o foco está.',
          ],
        },
        {
          titulo: 'Quando o Tab sai',
          texto: 'Tab e Shift+Tab sempre saem da barra, para o próximo elemento focável da página ou para o anterior. A barra nunca prende o foco, e ao voltar ela lembra onde você estava.',
        },
        {
          titulo: 'Setas dentro de campos e seletores',
          lista: [
            'Em um campo de texto, as setas movem o cursor. A barra só assume quando o cursor já está na borda do texto: no fim, a seta direita segue para o próximo controle; no começo, a esquerda volta para o anterior.',
            'Home e End, em um campo de texto, continuam indo para o começo e o fim do texto.',
            'Em um Select, as setas para cima e para baixo abrem a lista e andam pelas opções. Com a lista aberta, a barra não mexe no foco.',
            'Controles desabilitados com aria-disabled continuam alcançáveis pelas setas, para serem anunciados. Os com o atributo disabled são pulados.',
          ],
        },
        {
          titulo: 'Barra vertical',
          texto: 'Com orientation="vertical", as setas para cima e para baixo andam entre os controles, e esquerda e direita ficam livres. Evite seletores e campos de texto em barras verticais: eles precisam dessas setas.',
        },
        {
          titulo: 'Controles que entram e saem',
          texto: 'A barra observa os próprios filhos. Se um controle aparece, some ou é desabilitado, o caminho das setas se refaz sozinho; se o controle em foco some, o primeiro passa a ser a parada do Tab.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Ordem dos controles',
      texto: 'Do mais geral ao mais específico: busca, filtros, depois ações. A ação destrutiva fica por último, separada por Toolbar.Separator.',
    },
    {
      titulo: 'Um campo de texto por barra',
      texto: 'Cada campo de texto segura as setas enquanto há texto para percorrer. Com mais de um, a barra perde a vantagem sobre o Tab.',
    },
    {
      titulo: 'Tamanho dos controles',
      texto: 'Use Input e Select no tamanho sm: têm os mesmos 32px de altura de Toolbar.Button.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Toda barra precisa de aria-label ou aria-labelledby dizendo sobre o que os controles agem: "Filtrar histórico". Sem nome, o leitor de tela anuncia só "barra de ferramentas".',
    },
    {
      titulo: 'Papel de grupo',
      texto: 'Toolbar.Root tem role="toolbar" e aria-orientation. Toolbar.Group tem role="group" e aceita aria-label; Toolbar.Separator tem role="separator" e não recebe foco.',
    },
    {
      titulo: 'Controles sem texto',
      texto: 'Botões só de ícone, campos e seletores sem rótulo visível precisam de aria-label. A Tooltip ajuda quem vê, mas não substitui o nome.',
    },
    {
      titulo: 'Estado dos botões',
      texto: 'pressed vira aria-pressed, anunciado como "pressionado". disabled vira aria-disabled, e o botão continua no caminho das setas.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Entra na barra, no último controle focado. De dentro, sai para o próximo elemento da página.'],
          ['Shift + Tab', 'Sai da barra para o elemento anterior.'],
          ['Seta direita / esquerda', 'Vai para o próximo controle ou o anterior. Em campo de texto, só com o cursor na borda.'],
          ['Seta para baixo / cima', 'Na barra vertical, anda entre os controles. Na horizontal, fica com o controle (abre um Select).'],
          ['Home / End', 'Vai para o primeiro ou o último controle. Em campo de texto, move o cursor.'],
          ['Enter / Espaço', 'Ativa o botão ou segue o link em foco.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Toolbar.Root',
      props: [
        { nome: 'aria-label', tipo: 'string', obrigatoria: true, descricao: 'Nome da barra. Pode ser trocado por aria-labelledby.' },
        { nome: 'orientation', tipo: "'horizontal' | 'vertical'", padrao: "'horizontal'", descricao: 'Direção da barra e das setas que andam entre os controles.' },
        { nome: 'variant', tipo: "'surface' | 'plain'", padrao: "'surface'", descricao: 'surface desenha borda e fundo; plain só alinha os controles.' },
        { nome: 'loop', tipo: 'boolean', padrao: 'true', descricao: 'Da última posição, a seta volta para a primeira.' },
      ],
    },
    {
      nome: 'Toolbar.Button',
      props: [
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
        { nome: 'iconOnly', tipo: 'Icon', descricao: 'Botão quadrado só com o ícone. Exige aria-label.' },
        { nome: 'pressed', tipo: 'boolean', descricao: 'Botão de alternar: marca aria-pressed.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o clique e marca aria-disabled.' },
        { nome: '...button', tipo: 'ButtonHTMLAttributes', descricao: 'Aceita os atributos nativos.' },
      ],
    },
    {
      nome: 'Toolbar.Link',
      props: [
        { nome: 'href', tipo: 'string', obrigatoria: true, descricao: 'Destino do link.' },
        { nome: 'current', tipo: 'boolean', padrao: 'false', descricao: 'Página atual: marca aria-current="page".' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
        { nome: 'target', tipo: 'string', descricao: 'Com _blank, o rel de segurança entra sozinho.' },
      ],
    },
    {
      nome: 'Toolbar.Group',
      descricao: 'Contêiner com role="group".',
      props: [{ nome: 'aria-label', tipo: 'string', descricao: 'Nome do grupo para leitores de tela.' }],
    },
    { nome: 'Toolbar.Separator', descricao: 'Linha com role="separator".', props: [] },
  ],
}
