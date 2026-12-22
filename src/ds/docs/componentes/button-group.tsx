import { Copy, DocumentDownload, DocumentText, Edit2, TextalignCenter, TextalignLeft, TextalignRight, Trash } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { ButtonGroup } from '../../components/ButtonGroup'
import { Tooltip } from '../../components/Tooltip'
import type { ComponenteDoc } from '../tipos'

function BotaoDividido({ compacto = false }: { compacto?: boolean }) {
  const [ultimo, setUltimo] = useState('')
  return (
    <div className="flex flex-col items-center gap-12">
      <ButtonGroup aria-label="Baixar currículo" size={compacto ? 'sm' : undefined}>
        <Button leftIcon={DocumentDownload} onClick={() => setUltimo('PDF')}>
          Baixar PDF
        </Button>
        <ButtonGroup.Menu
          label="Outros formatos"
          items={[
            { label: 'Word', icon: DocumentText, onSelect: () => setUltimo('Word') },
            { label: 'TXT', icon: DocumentText, onSelect: () => setUltimo('TXT') },
          ]}
        />
      </ButtonGroup>
      {!compacto && (
        <p aria-live="polite" className="text-ds-pequeno text-ds-subtle">
          {ultimo ? `Formato escolhido: ${ultimo}` : 'Nenhum formato escolhido ainda.'}
        </p>
      )}
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'button-group',
  titulo: 'ButtonGroup',
  descricao: 'Junta botões relacionados em uma peça só e faz o botão dividido, com ação principal e menu.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <BotaoDividido />,
    codigo: `
<ButtonGroup aria-label="Baixar currículo">
  <Button leftIcon={DocumentDownload} onClick={baixarPdf}>Baixar PDF</Button>
  <ButtonGroup.Menu
    label="Outros formatos"
    items={[
      { label: 'Word', icon: DocumentText, onSelect: baixarWord },
      { label: 'TXT', icon: DocumentText, onSelect: baixarTxt },
    ]}
  />
</ButtonGroup>
`,
  },
  Vitrine: () => <BotaoDividido compacto />,
  instalacao: {
    principal: `import { Button, ButtonGroup } from '@/ds'`,
    granular: `import { ButtonGroup } from '@/ds/components/ButtonGroup'`,
  },
  uso: `
import { Button, ButtonGroup } from '@/ds'

export function AcoesDaVersao() {
  return (
    <ButtonGroup variant="tertiary" aria-label="Ações da versão">
      <Button onClick={editar}>Editar</Button>
      <Button onClick={duplicar}>Duplicar</Button>
      <Button onClick={excluir}>Excluir</Button>
    </ButtonGroup>
  )
}
`,
  quandoUsar: [
    'Para ações do mesmo peso sobre o mesmo objeto: editar, duplicar e excluir uma versão.',
    'Para uma ação principal com variações: baixar em PDF, com Word e TXT no menu.',
    'Para uma barra de ferramentas pequena, só com ícones.',
  ],
  quandoNaoUsar: [
    'Para escolher uma opção que fica marcada: use SegmentedControl ou ToggleGroup.',
    'Para ações sem relação entre si: deixe os botões separados.',
    'Para mais de quatro ou cinco ações: passe as menos usadas para um menu.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'variant e size do grupo valem para todos os botões. Os cantos de dentro ficam retos e um fio de 1px separa cada botão.',
      codigo: `
<ButtonGroup variant="tertiary" aria-label="Ações da versão">
  <Button>Editar</Button>
  <Button>Duplicar</Button>
  <Button>Excluir</Button>
</ButtonGroup>
`,
      Preview: () => (
        <ButtonGroup variant="tertiary" aria-label="Ações da versão">
          <Button>Editar</Button>
          <Button>Duplicar</Button>
          <Button>Excluir</Button>
        </ButtonGroup>
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'Os mesmos do Button: 36, 43 e 52px de altura.',
      codigo: `
<ButtonGroup size="sm" variant="tertiary" aria-label="Ações da versão, pequeno">…</ButtonGroup>
<ButtonGroup size="md" variant="tertiary" aria-label="Ações da versão, médio">…</ButtonGroup>
<ButtonGroup size="lg" variant="tertiary" aria-label="Ações da versão, grande">…</ButtonGroup>
`,
      Preview: () => (
        <div className="flex flex-col items-center gap-16">
          {(['sm', 'md', 'lg'] as const).map((tamanho) => (
            <ButtonGroup key={tamanho} size={tamanho} variant="tertiary" aria-label={`Ações da versão, tamanho ${tamanho}`}>
              <Button>Editar</Button>
              <Button>Duplicar</Button>
              <Button>Excluir</Button>
            </ButtonGroup>
          ))}
        </div>
      ),
    },
    {
      titulo: 'Só ícones',
      descricao: 'Cada botão precisa de aria-label. Com Tooltip em volta, quem usa o mouse também vê o nome da ação.',
      codigo: `
<ButtonGroup variant="tertiary" aria-label="Alinhamento do texto">
  <Tooltip content="Alinhar à esquerda">
    <Button iconOnly={TextalignLeft} aria-label="Alinhar à esquerda" />
  </Tooltip>
  <Tooltip content="Centralizar">
    <Button iconOnly={TextalignCenter} aria-label="Centralizar" />
  </Tooltip>
  <Tooltip content="Alinhar à direita">
    <Button iconOnly={TextalignRight} aria-label="Alinhar à direita" />
  </Tooltip>
</ButtonGroup>
`,
      Preview: () => (
        <ButtonGroup variant="tertiary" aria-label="Alinhamento do texto">
          <Tooltip content="Alinhar à esquerda">
            <Button iconOnly={TextalignLeft} aria-label="Alinhar à esquerda" />
          </Tooltip>
          <Tooltip content="Centralizar">
            <Button iconOnly={TextalignCenter} aria-label="Centralizar" />
          </Tooltip>
          <Tooltip content="Alinhar à direita">
            <Button iconOnly={TextalignRight} aria-label="Alinhar à direita" />
          </Tooltip>
        </ButtonGroup>
      ),
    },
    {
      titulo: 'Botão dividido',
      descricao: 'A ação mais comum fica no botão. ButtonGroup.Menu abre as variações em um menu, com setas e Esc.',
      codigo: `
<ButtonGroup aria-label="Baixar currículo">
  <Button leftIcon={DocumentDownload} onClick={baixarPdf}>Baixar PDF</Button>
  <ButtonGroup.Menu
    label="Outros formatos"
    items={[
      { label: 'Word', icon: DocumentText, onSelect: baixarWord },
      { label: 'TXT', icon: DocumentText, onSelect: baixarTxt },
    ]}
  />
</ButtonGroup>
`,
      Preview: () => <BotaoDividido />,
    },
    {
      titulo: 'Desabilitado',
      descricao: 'disabled no grupo vale para todos. Um botão também pode ser desabilitado sozinho.',
      codigo: `
<ButtonGroup variant="tertiary" disabled aria-label="Ações da versão">
  <Button>Editar</Button>
  <Button>Duplicar</Button>
  <Button>Excluir</Button>
</ButtonGroup>

<ButtonGroup variant="tertiary" aria-label="Ações da versão">
  <Button>Editar</Button>
  <Button>Duplicar</Button>
  <Button disabled>Excluir</Button>
</ButtonGroup>
`,
      Preview: () => (
        <>
          <ButtonGroup variant="tertiary" disabled aria-label="Ações da versão, indisponíveis">
            <Button>Editar</Button>
            <Button>Duplicar</Button>
            <Button>Excluir</Button>
          </ButtonGroup>
          <ButtonGroup variant="tertiary" aria-label="Ações da versão, com excluir indisponível">
            <Button>Editar</Button>
            <Button>Duplicar</Button>
            <Button disabled>Excluir</Button>
          </ButtonGroup>
        </>
      ),
    },
    {
      titulo: 'Vertical',
      descricao: 'Para colunas estreitas. Os botões ocupam a largura do grupo.',
      codigo: `
<ButtonGroup orientation="vertical" variant="tertiary" aria-label="Ações da versão">
  <Button leftIcon={Edit2}>Editar</Button>
  <Button leftIcon={Copy}>Duplicar</Button>
  <Button leftIcon={Trash}>Excluir</Button>
</ButtonGroup>
`,
      Preview: () => (
        <ButtonGroup orientation="vertical" variant="tertiary" aria-label="Ações da versão, na vertical">
          <Button leftIcon={Edit2}>Editar</Button>
          <Button leftIcon={Copy}>Duplicar</Button>
          <Button leftIcon={Trash}>Excluir</Button>
        </ButtonGroup>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Uma variante por grupo',
      texto: 'Todos os botões do grupo usam a mesma variante e o mesmo tamanho. Misturar pesos dentro da peça desfaz a ideia de conjunto.',
    },
    {
      titulo: 'No botão dividido, o padrão fica de fora',
      texto: 'O botão mostra a opção que a maioria quer. O menu guarda só variações da mesma ação: outros formatos, e não ações diferentes.',
    },
    {
      titulo: 'Ordem',
      texto: 'Da ação mais usada para a menos usada. A ação destrutiva vai por último.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Papel de grupo',
      texto: 'O contêiner tem role="group". Passe aria-label ou aria-labelledby dizendo o que as ações têm em comum: "Ações da versão".',
    },
    {
      titulo: 'Rótulo obrigatório',
      texto: 'ButtonGroup.Menu só mostra uma seta, então label é obrigatório: ele nomeia o botão e o menu. Botões só de ícone precisam de aria-label.',
    },
    {
      titulo: 'Menu do botão dividido',
      texto: 'O botão da seta anuncia aria-haspopup="menu" e aria-expanded. O menu tem role="menu" e os itens, role="menuitem". Ao escolher ou fechar, o foco volta para o botão da seta.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa por cada botão do grupo, na ordem.'],
          ['Enter ou Espaço', 'Ativa o botão. Na seta, abre o menu e foca o primeiro item.'],
          ['Seta para baixo', 'Na seta, abre o menu no primeiro item. No menu, vai ao próximo item.'],
          ['Seta para cima', 'Na seta, abre o menu no último item. No menu, vai ao item anterior.'],
          ['Home / End', 'Vai ao primeiro ou ao último item do menu.'],
          ['Letra', 'Vai ao próximo item que começa com ela.'],
          ['Esc', 'Fecha o menu e devolve o foco à seta.'],
          ['Tab (no menu)', 'Fecha o menu e segue a ordem da página.'],
        ],
      },
    },
    {
      titulo: 'Desabilitado',
      texto: 'Como no Button, os botões desabilitados usam aria-disabled e continuam no caminho do Tab.',
    },
  ],
  api: [
    {
      nome: 'ButtonGroup',
      props: [
        { nome: 'orientation', tipo: "'horizontal' | 'vertical'", padrao: "'horizontal'", descricao: 'Direção do grupo.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", descricao: 'Tamanho de todos os botões. Um botão com size próprio mantém o dele.' },
        { nome: 'variant', tipo: 'ButtonVariant', descricao: 'Variante de todos os botões. Um botão com variant própria mantém a dele.' },
        { nome: 'disabled', tipo: 'boolean', descricao: 'Desabilita o grupo inteiro.' },
        { nome: 'fullWidth', tipo: 'boolean', padrao: 'false', descricao: 'Ocupa a largura do contêiner e divide o espaço entre os botões.' },
        { nome: 'aria-label', tipo: 'string', descricao: 'Nome do grupo para leitores de tela.' },
        { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Button, ButtonGroup.Menu ou um deles dentro de Tooltip.' },
      ],
    },
    {
      nome: 'ButtonGroup.Menu',
      descricao: 'O botão da seta e o menu do botão dividido. Aceita também as props do Button, como variant e size.',
      props: [
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome do botão da seta e do menu.' },
        { nome: 'items', tipo: 'ButtonGroupMenuItem[]', obrigatoria: true, descricao: 'Itens do menu: label, icon, onSelect, href, target e disabled.' },
        { nome: 'placement', tipo: 'Posicao', padrao: "'bottom-end'", descricao: 'Lado e alinhamento do menu. Vira para o lado oposto se faltar espaço.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Avisa quando o menu abre ou fecha.' },
      ],
    },
  ],
}
