import { Copy, DocumentDownload, Edit2, Eye, More, Setting2, Trash } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { Dropdown, type DropdownPlacement } from '../../components/Dropdown'
import type { ComponenteDoc } from '../tipos'

function Principal() {
  const [ultima, setUltima] = useState('')
  return (
    <div className="flex flex-col items-center gap-12">
      <Dropdown.Root>
        <Dropdown.Trigger>
          <Button variant="tertiary" iconOnly={More} aria-label="Ações do currículo" />
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item icon={Eye} onSelect={() => setUltima('Ver')}>
            Ver
          </Dropdown.Item>
          <Dropdown.Item icon={Edit2} onSelect={() => setUltima('Editar')}>
            Editar
          </Dropdown.Item>
          <Dropdown.Item icon={Copy} onSelect={() => setUltima('Duplicar')}>
            Duplicar
          </Dropdown.Item>
          <Dropdown.Item icon={DocumentDownload} onSelect={() => setUltima('Baixar PDF')}>
            Baixar PDF
          </Dropdown.Item>
          <Dropdown.Separator />
          <Dropdown.Item icon={Trash} variant="destructive" onSelect={() => setUltima('Excluir')}>
            Excluir
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown.Root>
      <p role="status" className="min-h-20 text-ds-legenda text-ds-subtle">
        {ultima ? `Última ação: ${ultima}` : 'Abra o menu e escolha uma ação.'}
      </p>
    </div>
  )
}

function Marcaveis() {
  const [colunas, setColunas] = useState({ nota: true, vaga: true, data: false })
  const visiveis = [colunas.nota && 'Nota de aderência', colunas.vaga && 'Vaga', colunas.data && 'Data da análise'].filter(Boolean)
  return (
    <div className="flex flex-col items-center gap-12">
      <Dropdown.Root>
        <Dropdown.Trigger>
          <Button variant="tertiary" leftIcon={Setting2}>
            Colunas
          </Button>
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Group>
            <Dropdown.Label>Mostrar no histórico</Dropdown.Label>
            <Dropdown.CheckboxItem checked={colunas.nota} onCheckedChange={(nota) => setColunas({ ...colunas, nota })}>
              Nota de aderência
            </Dropdown.CheckboxItem>
            <Dropdown.CheckboxItem checked={colunas.vaga} onCheckedChange={(vaga) => setColunas({ ...colunas, vaga })}>
              Vaga
            </Dropdown.CheckboxItem>
            <Dropdown.CheckboxItem checked={colunas.data} onCheckedChange={(data) => setColunas({ ...colunas, data })}>
              Data da análise
            </Dropdown.CheckboxItem>
          </Dropdown.Group>
        </Dropdown.Content>
      </Dropdown.Root>
      <p role="status" className="text-ds-legenda text-ds-subtle">
        {visiveis.length > 0 ? `Visíveis: ${visiveis.join(', ')}` : 'Nenhuma coluna visível.'}
      </p>
    </div>
  )
}

const lados: { placement: DropdownPlacement; rotulo: string }[] = [
  { placement: 'bottom-start', rotulo: 'Embaixo, início' },
  { placement: 'bottom-end', rotulo: 'Embaixo, fim' },
  { placement: 'top-start', rotulo: 'Em cima' },
  { placement: 'right-start', rotulo: 'À direita' },
]

export const doc: ComponenteDoc = {
  slug: 'dropdown',
  titulo: 'Dropdown',
  descricao: 'Menu de ações que abre a partir de um botão.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: Principal,
    codigo: `
<Dropdown.Root>
  <Dropdown.Trigger>
    <Button variant="tertiary" iconOnly={More} aria-label="Ações do currículo" />
  </Dropdown.Trigger>
  <Dropdown.Content>
    <Dropdown.Item icon={Eye} onSelect={ver}>Ver</Dropdown.Item>
    <Dropdown.Item icon={Edit2} onSelect={editar}>Editar</Dropdown.Item>
    <Dropdown.Item icon={Copy} onSelect={duplicar}>Duplicar</Dropdown.Item>
    <Dropdown.Item icon={DocumentDownload} onSelect={baixar}>Baixar PDF</Dropdown.Item>
    <Dropdown.Separator />
    <Dropdown.Item icon={Trash} variant="destructive" onSelect={excluir}>Excluir</Dropdown.Item>
  </Dropdown.Content>
</Dropdown.Root>
`,
  },
  Vitrine: () => (
    <Dropdown.Root>
      <Dropdown.Trigger>
        <Button variant="tertiary" rightIcon={More}>
          Ações
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Item icon={Eye}>Ver</Dropdown.Item>
        <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
        <Dropdown.Item icon={DocumentDownload}>Baixar PDF</Dropdown.Item>
      </Dropdown.Content>
    </Dropdown.Root>
  ),
  instalacao: {
    principal: `import { Dropdown } from '@/ds'`,
    granular: `import { Dropdown } from '@/ds/components/Dropdown'`,
  },
  uso: `
import { Button, Dropdown } from '@/ds'

export function AcoesDoCurriculo() {
  return (
    <Dropdown.Root>
      <Dropdown.Trigger>
        <Button variant="tertiary">Ações</Button>
      </Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Item onSelect={editar}>Editar</Dropdown.Item>
        <Dropdown.Item onSelect={baixar}>Baixar PDF</Dropdown.Item>
      </Dropdown.Content>
    </Dropdown.Root>
  )
}
`,
  quandoUsar: [
    'Para reunir as ações secundárias de um item: ver, editar, duplicar, baixar, excluir.',
    'Quando não há espaço para um botão por ação, como na linha de uma tabela ou num card.',
    'Para ligar e desligar opções de exibição, com itens marcáveis.',
  ],
  quandoNaoUsar: [
    'Para escolher o valor de um campo de formulário: use Select ou Combobox.',
    'Para a ação principal da tela: ela fica visível, num Button.',
    'Para conteúdo livre, com texto e campos: use Popover.',
    'Para navegar entre páginas do produto: use Sidebar, Tabs ou Breadcrumbs.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Root guarda o estado, Trigger envolve o botão e Content lista os itens. Escolher um item fecha o menu e devolve o foco ao botão.',
      codigo: `
<Dropdown.Root>
  <Dropdown.Trigger>
    <Button variant="tertiary">Ações do currículo</Button>
  </Dropdown.Trigger>
  <Dropdown.Content>
    <Dropdown.Item>Ver</Dropdown.Item>
    <Dropdown.Item>Editar</Dropdown.Item>
    <Dropdown.Item>Duplicar</Dropdown.Item>
    <Dropdown.Item>Baixar PDF</Dropdown.Item>
  </Dropdown.Content>
</Dropdown.Root>
`,
      Preview: () => (
        <Dropdown.Root>
          <Dropdown.Trigger>
            <Button variant="tertiary">Ações do currículo</Button>
          </Dropdown.Trigger>
          <Dropdown.Content>
            <Dropdown.Item>Ver</Dropdown.Item>
            <Dropdown.Item>Editar</Dropdown.Item>
            <Dropdown.Item>Duplicar</Dropdown.Item>
            <Dropdown.Item>Baixar PDF</Dropdown.Item>
          </Dropdown.Content>
        </Dropdown.Root>
      ),
    },
    {
      titulo: 'Com ícones',
      descricao: 'O ícone ajuda a achar a ação de relance. Use em todos os itens do menu ou em nenhum.',
      codigo: `
<Dropdown.Content>
  <Dropdown.Item icon={Eye}>Ver</Dropdown.Item>
  <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
  <Dropdown.Item icon={Copy}>Duplicar</Dropdown.Item>
  <Dropdown.Item icon={DocumentDownload}>Baixar PDF</Dropdown.Item>
</Dropdown.Content>
`,
      Preview: () => (
        <Dropdown.Root>
          <Dropdown.Trigger>
            <Button variant="tertiary">Ações do currículo</Button>
          </Dropdown.Trigger>
          <Dropdown.Content>
            <Dropdown.Item icon={Eye}>Ver</Dropdown.Item>
            <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
            <Dropdown.Item icon={Copy}>Duplicar</Dropdown.Item>
            <Dropdown.Item icon={DocumentDownload}>Baixar PDF</Dropdown.Item>
          </Dropdown.Content>
        </Dropdown.Root>
      ),
    },
    {
      titulo: 'Com atalhos',
      descricao: 'shortcut mostra o atalho à direita. Ele só informa: quem registra o atalho de verdade é a tela.',
      codigo: `
<Dropdown.Content>
  <Dropdown.Item icon={Edit2} shortcut={['E']}>Editar</Dropdown.Item>
  <Dropdown.Item icon={Copy} shortcut={['⌘', 'D']}>Duplicar</Dropdown.Item>
  <Dropdown.Item icon={DocumentDownload} shortcut={['⌘', 'P']}>Baixar PDF</Dropdown.Item>
</Dropdown.Content>
`,
      Preview: () => (
        <Dropdown.Root>
          <Dropdown.Trigger>
            <Button variant="tertiary">Ações do currículo</Button>
          </Dropdown.Trigger>
          <Dropdown.Content>
            <Dropdown.Item icon={Edit2} shortcut={['E']}>
              Editar
            </Dropdown.Item>
            <Dropdown.Item icon={Copy} shortcut={['⌘', 'D']}>
              Duplicar
            </Dropdown.Item>
            <Dropdown.Item icon={DocumentDownload} shortcut={['⌘', 'P']}>
              Baixar PDF
            </Dropdown.Item>
          </Dropdown.Content>
        </Dropdown.Root>
      ),
    },
    {
      titulo: 'Item destrutivo',
      descricao: 'A ação que apaga algo fica por último, separada das outras e em vinho. Ela ainda pede confirmação num Dialog.',
      codigo: `
<Dropdown.Content>
  <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
  <Dropdown.Item icon={Copy}>Duplicar</Dropdown.Item>
  <Dropdown.Separator />
  <Dropdown.Item icon={Trash} variant="destructive">Excluir currículo</Dropdown.Item>
</Dropdown.Content>
`,
      Preview: () => (
        <Dropdown.Root>
          <Dropdown.Trigger>
            <Button variant="tertiary">Ações do currículo</Button>
          </Dropdown.Trigger>
          <Dropdown.Content>
            <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
            <Dropdown.Item icon={Copy}>Duplicar</Dropdown.Item>
            <Dropdown.Separator />
            <Dropdown.Item icon={Trash} variant="destructive">
              Excluir currículo
            </Dropdown.Item>
          </Dropdown.Content>
        </Dropdown.Root>
      ),
    },
    {
      titulo: 'Itens desabilitados',
      descricao: 'O item aparece apagado e as setas pulam por ele. Prefira esconder o que nunca vai valer para a pessoa.',
      codigo: `
<Dropdown.Content>
  <Dropdown.Item icon={Eye}>Ver</Dropdown.Item>
  <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
  <Dropdown.Item icon={DocumentDownload} disabled>Baixar PDF</Dropdown.Item>
</Dropdown.Content>
`,
      Preview: () => (
        <Dropdown.Root>
          <Dropdown.Trigger>
            <Button variant="tertiary">Ações do currículo</Button>
          </Dropdown.Trigger>
          <Dropdown.Content>
            <Dropdown.Item icon={Eye}>Ver</Dropdown.Item>
            <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
            <Dropdown.Item icon={DocumentDownload} disabled>
              Baixar PDF
            </Dropdown.Item>
          </Dropdown.Content>
        </Dropdown.Root>
      ),
    },
    {
      titulo: 'Com grupos e separador',
      descricao: 'Group junta itens parecidos, Label dá nome ao grupo e Separator marca a troca de assunto.',
      codigo: `
<Dropdown.Content>
  <Dropdown.Group>
    <Dropdown.Label>Currículo</Dropdown.Label>
    <Dropdown.Item icon={Eye}>Ver</Dropdown.Item>
    <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
    <Dropdown.Item icon={Copy}>Duplicar</Dropdown.Item>
  </Dropdown.Group>
  <Dropdown.Separator />
  <Dropdown.Group>
    <Dropdown.Label>Exportar</Dropdown.Label>
    <Dropdown.Item icon={DocumentDownload}>Baixar PDF</Dropdown.Item>
  </Dropdown.Group>
  <Dropdown.Separator />
  <Dropdown.Item icon={Trash} variant="destructive">Excluir</Dropdown.Item>
</Dropdown.Content>
`,
      Preview: () => (
        <Dropdown.Root>
          <Dropdown.Trigger>
            <Button variant="tertiary">Ações do currículo</Button>
          </Dropdown.Trigger>
          <Dropdown.Content>
            <Dropdown.Group>
              <Dropdown.Label>Currículo</Dropdown.Label>
              <Dropdown.Item icon={Eye}>Ver</Dropdown.Item>
              <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
              <Dropdown.Item icon={Copy}>Duplicar</Dropdown.Item>
            </Dropdown.Group>
            <Dropdown.Separator />
            <Dropdown.Group>
              <Dropdown.Label>Exportar</Dropdown.Label>
              <Dropdown.Item icon={DocumentDownload}>Baixar PDF</Dropdown.Item>
            </Dropdown.Group>
            <Dropdown.Separator />
            <Dropdown.Item icon={Trash} variant="destructive">
              Excluir
            </Dropdown.Item>
          </Dropdown.Content>
        </Dropdown.Root>
      ),
    },
    {
      titulo: 'Itens marcáveis',
      descricao: 'CheckboxItem liga e desliga uma opção. O menu continua aberto, para marcar várias de uma vez.',
      codigo: `
const [colunas, setColunas] = useState({ nota: true, vaga: true, data: false })

<Dropdown.Content>
  <Dropdown.Group>
    <Dropdown.Label>Mostrar no histórico</Dropdown.Label>
    <Dropdown.CheckboxItem checked={colunas.nota} onCheckedChange={(nota) => setColunas({ ...colunas, nota })}>
      Nota de aderência
    </Dropdown.CheckboxItem>
    <Dropdown.CheckboxItem checked={colunas.vaga} onCheckedChange={(vaga) => setColunas({ ...colunas, vaga })}>
      Vaga
    </Dropdown.CheckboxItem>
    <Dropdown.CheckboxItem checked={colunas.data} onCheckedChange={(data) => setColunas({ ...colunas, data })}>
      Data da análise
    </Dropdown.CheckboxItem>
  </Dropdown.Group>
</Dropdown.Content>
`,
      Preview: Marcaveis,
    },
    {
      titulo: 'Posicionamento',
      descricao: 'placement escolhe o lado e o alinhamento. Se não couber, o menu vira para o lado oposto e nunca sai da tela.',
      codigo: `
<Dropdown.Root placement="bottom-start">…</Dropdown.Root>
<Dropdown.Root placement="bottom-end">…</Dropdown.Root>
<Dropdown.Root placement="top-start">…</Dropdown.Root>
<Dropdown.Root placement="right-start">…</Dropdown.Root>
`,
      Preview: () => (
        <>
          {lados.map(({ placement, rotulo }) => (
            <Dropdown.Root key={placement} placement={placement}>
              <Dropdown.Trigger>
                <Button variant="tertiary" size="sm">
                  {rotulo}
                </Button>
              </Dropdown.Trigger>
              <Dropdown.Content>
                <Dropdown.Item icon={Eye}>Ver</Dropdown.Item>
                <Dropdown.Item icon={Edit2}>Editar</Dropdown.Item>
                <Dropdown.Item icon={DocumentDownload}>Baixar PDF</Dropdown.Item>
              </Dropdown.Content>
            </Dropdown.Root>
          ))}
        </>
      ),
    },
  ],
  secoes: [
    {
      titulo: 'Dropdown, Select ou Popover',
      topicos: [
        {
          titulo: 'Como escolher',
          tabela: {
            colunas: ['Componente', 'O que faz', 'Papel'],
            linhas: [
              ['Dropdown', 'Dispara ações ou liga e desliga opções.', 'menu'],
              ['Select', 'Guarda o valor de um campo.', 'listbox'],
              ['Popover', 'Mostra conteúdo livre: texto, campos, botões.', 'dialog'],
            ],
          },
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Verbos curtos',
      texto: 'Cada item começa pelo verbo e diz o que acontece: "Baixar PDF", "Duplicar". Sem pontuação no fim.',
    },
    {
      titulo: 'Ordem',
      texto: 'As ações mais usadas vêm primeiro. A destrutiva fica por último, depois de um separador.',
    },
    {
      titulo: 'Tamanho do menu',
      texto: 'Até sete itens. Passando disso, agrupe com rótulos ou repense quais ações precisam mesmo estar ali.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nome do gatilho',
      texto: 'O botão precisa de nome: o texto dele ou, se for só ícone, aria-label com o alvo das ações ("Ações do currículo"). O menu herda esse nome por aria-labelledby.',
    },
    {
      titulo: 'Papéis',
      texto: 'O gatilho recebe aria-haspopup menu, aria-expanded e aria-controls. Content é um menu; Item é menuitem; CheckboxItem é menuitemcheckbox com aria-checked; Group é group, com o Label de dentro como nome; Separator é separator.',
    },
    {
      titulo: 'Foco',
      texto: 'Ao abrir, o foco vai para o primeiro item (ou para o último, com a seta para cima). Ao fechar com Esc ou ao escolher um item, volta para o gatilho.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Enter, Espaço ou seta para baixo no gatilho', 'Abre o menu no primeiro item.'],
          ['Seta para cima no gatilho', 'Abre o menu no último item.'],
          ['Seta para baixo / para cima', 'Anda pelos itens habilitados, dando a volta nas pontas.'],
          ['Home / End', 'Vai para o primeiro ou o último item.'],
          ['Letras', 'Vão para o próximo item que começa com o texto digitado.'],
          ['Enter ou Espaço', 'Ativa o item. Itens marcáveis mantêm o menu aberto.'],
          ['Esc', 'Fecha o menu e devolve o foco ao gatilho.'],
          ['Tab', 'Fecha o menu e segue para o próximo controle da página.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'O menu entra com um leve deslize. Com a preferência por menos movimento, ele só aparece e some.',
    },
  ],
  api: [
    {
      nome: 'Dropdown.Root',
      descricao: 'Guarda o estado e liga o gatilho ao menu. Não desenha nada.',
      props: [
        { nome: 'open', tipo: 'boolean', descricao: 'Menu aberto, no modo controlado.' },
        { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Começa aberto, no modo não controlado.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado quando o menu abre ou fecha.' },
        { nome: 'placement', tipo: "'bottom-start' | 'bottom-end' | 'top-start' | 'right-start' | …", padrao: "'bottom-start'", descricao: 'Lado (top, bottom, left, right) e alinhamento (-start, -end ou centro).' },
      ],
    },
    {
      nome: 'Dropdown.Trigger',
      descricao: 'Envolve um único elemento interativo e entrega a ele o clique, as setas e os atributos ARIA.',
      props: [{ nome: 'children', tipo: 'ReactElement', descricao: 'O gatilho, de preferência um Button.', obrigatoria: true }],
    },
    {
      nome: 'Dropdown.Content',
      descricao: 'O menu flutuante. Aceita também os atributos HTML de uma div.',
      props: [
        { nome: 'aria-label', tipo: 'string', descricao: 'Nome do menu. Sem ele, vale o nome do gatilho.' },
        { nome: 'maxHeight', tipo: 'number', padrao: '360', descricao: 'Altura máxima em px; passando disso, o menu rola.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes extras, como uma largura mínima.' },
      ],
    },
    {
      nome: 'Dropdown.Item',
      props: [
        { nome: 'onSelect', tipo: '() => void', descricao: 'Chamado ao ativar o item com clique, Enter ou Espaço.' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
        { nome: 'shortcut', tipo: 'string[]', descricao: "Atalho mostrado à direita, uma tecla por item: ['⌘', 'D']." },
        { nome: 'variant', tipo: "'default' | 'destructive'", padrao: "'default'", descricao: 'destructive pinta o item de vinho.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Apaga o item e o tira do caminho das setas.' },
        { nome: 'closeOnSelect', tipo: 'boolean', padrao: 'true', descricao: 'Fecha o menu depois de ativar.' },
      ],
    },
    {
      nome: 'Dropdown.CheckboxItem',
      props: [
        { nome: 'checked', tipo: 'boolean', descricao: 'Marcado, no modo controlado.' },
        { nome: 'defaultChecked', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, no modo não controlado.' },
        { nome: 'onCheckedChange', tipo: '(checked: boolean) => void', descricao: 'Chamado ao marcar ou desmarcar.' },
        { nome: 'shortcut', tipo: 'string[]', descricao: 'Atalho mostrado à direita.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Apaga o item e o tira do caminho das setas.' },
        { nome: 'closeOnSelect', tipo: 'boolean', padrao: 'false', descricao: 'Fecha o menu depois de marcar.' },
      ],
    },
    { nome: 'Dropdown.Separator', descricao: 'Linha fina entre blocos de itens.', props: [] },
    { nome: 'Dropdown.Label', descricao: 'Título de um bloco de itens. Dentro de um Group, dá nome ao grupo.', props: [] },
    {
      nome: 'Dropdown.Group',
      descricao: 'Agrupa itens para leitores de tela.',
      props: [{ nome: 'aria-label', tipo: 'string', descricao: 'Nome do grupo quando não há um Label dentro dele.' }],
    },
  ],
}
