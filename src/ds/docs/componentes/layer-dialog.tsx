import { Trash } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { ButtonGroup } from '../../components/ButtonGroup'
import { Input } from '../../components/Input'
import { LayerDialog } from '../../components/LayerDialog'
import type { ComponenteDoc } from '../tipos'

const esperar = (ms: number) => new Promise<void>((resolver) => window.setTimeout(resolver, ms))

const aviso = 'min-h-20 text-center text-ds-legenda text-ds-subtle'

function ExcluirCurriculo({ rotulo = 'Excluir currículo' }: { rotulo?: string }) {
  const [aberto, setAberto] = useState(false)
  const [resultado, setResultado] = useState('')

  const excluir = async () => {
    await esperar(1400)
    setResultado('Currículo excluído.')
    setAberto(false)
  }

  return (
    <div className="flex flex-col items-center gap-12">
      <LayerDialog
        open={aberto}
        onOpenChange={setAberto}
        role="alertdialog"
        size="sm"
        trigger={
          <Button variant="tertiary" leftIcon={Trash}>
            {rotulo}
          </Button>
        }
        title="Excluir currículo?"
        description="curriculo-marina-2026.pdf e as 4 análises feitas com ele saem da sua conta. Não dá para desfazer."
        action={{ label: 'Excluir currículo', variant: 'destructive', onClick: excluir }}
        cancelText="Manter currículo"
      />
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

function SalvarVersao() {
  const [aberto, setAberto] = useState(false)
  const [nome, setNome] = useState('Product Designer Pleno · Nubank')
  const [resultado, setResultado] = useState('')

  const salvar = (comoRascunho: boolean) => {
    setResultado(comoRascunho ? `Rascunho "${nome}" salvo.` : `Versão "${nome}" salva.`)
    setAberto(false)
  }

  return (
    <div className="flex flex-col items-center gap-12">
      <LayerDialog
        open={aberto}
        onOpenChange={setAberto}
        trigger={<Button>Salvar versão</Button>}
        title="Salvar versão"
        description="Guarda o currículo com os ajustes desta análise."
        cancelText="Cancelar"
        actions={
          <ButtonGroup aria-label="Salvar">
            <Button disabled={nome.trim() === ''} onClick={() => salvar(false)}>
              Salvar
            </Button>
            <ButtonGroup.Menu label="Mais formas de salvar" disabled={nome.trim() === ''} items={[{ label: 'Salvar como rascunho', onSelect: () => salvar(true) }]} />
          </ButtonGroup>
        }
      >
        <div className="flex flex-col gap-16">
          <Input label="Nome da versão" value={nome} onChange={(evento) => setNome(evento.target.value)} data-autofocus />
          <dl className="grid grid-cols-[auto_1fr] gap-x-16 gap-y-6">
            <dt className="text-ds-subtle">Nota de aderência</dt>
            <dd className="text-ds-strong">86/100</dd>
            <dt className="text-ds-subtle">Ajustes aceitos</dt>
            <dd className="text-ds-strong">4 de 6</dd>
          </dl>
        </div>
      </LayerDialog>
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

const RESUMO_ORIGINAL = 'Product Designer com 5 anos de experiência em produtos digitais.'

function SairSemSalvar() {
  const [aberto, setAberto] = useState(false)
  const [confirmando, setConfirmando] = useState(false)
  const [resumo, setResumo] = useState(RESUMO_ORIGINAL)
  const [salvo, setSalvo] = useState(RESUMO_ORIGINAL)
  const [resultado, setResultado] = useState('')
  const alterado = resumo !== salvo

  const mudar = (novo: boolean) => {
    /* Com alterações, qualquer tentativa de fechar (X, Esc, fundo, arrasto) passa pela confirmação. */
    if (!novo && alterado) setConfirmando(true)
    else setAberto(novo)
  }

  return (
    <div className="flex flex-col items-center gap-12">
      <LayerDialog
        open={aberto}
        onOpenChange={mudar}
        trigger={<Button variant="tertiary">Editar resumo</Button>}
        title="Editar resumo"
        description="Altere o texto e tente fechar sem salvar."
        cancelText="Cancelar"
        action={{
          label: 'Salvar',
          disabled: !alterado,
          onClick: () => {
            setSalvo(resumo)
            setResultado('Resumo salvo.')
            setAberto(false)
          },
        }}
      >
        <Input label="Resumo profissional" value={resumo} onChange={(evento) => setResumo(evento.target.value)} data-autofocus />
        <LayerDialog
          open={confirmando}
          onOpenChange={setConfirmando}
          role="alertdialog"
          size="sm"
          title="Sair sem salvar?"
          description="O que você mudou no resumo será perdido."
          cancelText="Continuar editando"
          action={{
            label: 'Sair sem salvar',
            variant: 'destructive',
            onClick: () => {
              setResumo(salvo)
              setResultado('Alterações descartadas.')
              setConfirmando(false)
              setAberto(false)
            },
          }}
        />
      </LayerDialog>
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'layer-dialog',
  titulo: 'LayerDialog',
  descricao: 'Diálogo em camadas: cabeçalho, corpo rolável e rodapé de ações. No celular, vira uma folha presa embaixo.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <ExcluirCurriculo />,
    codigo: `
<LayerDialog
  role="alertdialog"
  size="sm"
  trigger={<Button variant="tertiary" leftIcon={Trash}>Excluir currículo</Button>}
  title="Excluir currículo?"
  description="curriculo-marina-2026.pdf e as 4 análises feitas com ele saem da sua conta. Não dá para desfazer."
  action={{ label: 'Excluir currículo', variant: 'destructive', onClick: excluir }}
  cancelText="Manter currículo"
/>
`,
  },
  Vitrine: () => <ExcluirCurriculo rotulo="Excluir" />,
  instalacao: {
    principal: `import { LayerDialog } from '@/ds'`,
    granular: `import { LayerDialog } from '@/ds/components/LayerDialog'`,
  },
  uso: `
import { Button, LayerDialog } from '@/ds'

export function SalvarVersao() {
  const [aberto, setAberto] = useState(false)

  return (
    <LayerDialog
      open={aberto}
      onOpenChange={setAberto}
      trigger={<Button>Salvar versão</Button>}
      title="Salvar versão"
      description="Guarda o currículo com os ajustes desta análise."
      action={{ label: 'Salvar', onClick: salvar }}
    >
      <Input label="Nome da versão" />
    </LayerDialog>
  )
}
`,
  quandoUsar: [
    'Para um fluxo que termina em uma ação: salvar uma versão, excluir um currículo, sair sem salvar.',
    'Quando o conteúdo pode crescer e o cabeçalho e as ações precisam continuar à vista.',
    'Quando a ação demora e o diálogo não pode fechar no meio.',
    'Quando um diálogo abre outro, como uma confirmação por cima de uma edição.',
  ],
  quandoNaoUsar: [
    'Para um aviso ou conteúdo de leitura, sem rodapé de ações: use Dialog.',
    'Para confirmar algo que dá para desfazer: faça a ação e ofereça "Desfazer" em um Toast.',
    'Para um formulário longo, com várias etapas: é uma página.',
  ],
  exemplos: [
    {
      titulo: 'Excluir currículo',
      descricao: 'Confirmação destrutiva. A ação devolve uma Promise: enquanto ela não termina, o botão mostra o carregamento e nada fecha o diálogo.',
      codigo: `
const excluir = async () => {
  await api.excluirCurriculo(id)
  setAberto(false)
}

<LayerDialog
  open={aberto}
  onOpenChange={setAberto}
  role="alertdialog"
  size="sm"
  trigger={<Button variant="tertiary" leftIcon={Trash}>Excluir currículo</Button>}
  title="Excluir currículo?"
  description="curriculo-marina-2026.pdf e as 4 análises feitas com ele saem da sua conta. Não dá para desfazer."
  action={{ label: 'Excluir currículo', variant: 'destructive', onClick: excluir }}
  cancelText="Manter currículo"
/>
`,
      Preview: () => <ExcluirCurriculo />,
    },
    {
      titulo: 'Salvar versão',
      descricao: 'Corpo com um campo e duas ações principais em um botão dividido: "Salvar" e, no menu, "Salvar como rascunho".',
      codigo: `
<LayerDialog
  open={aberto}
  onOpenChange={setAberto}
  trigger={<Button>Salvar versão</Button>}
  title="Salvar versão"
  description="Guarda o currículo com os ajustes desta análise."
  cancelText="Cancelar"
  actions={
    <ButtonGroup aria-label="Salvar">
      <Button onClick={() => salvar(false)}>Salvar</Button>
      <ButtonGroup.Menu
        label="Mais formas de salvar"
        items={[{ label: 'Salvar como rascunho', onSelect: () => salvar(true) }]}
      />
    </ButtonGroup>
  }
>
  <Input label="Nome da versão" value={nome} onChange={trocarNome} data-autofocus />
</LayerDialog>
`,
      Preview: SalvarVersao,
    },
    {
      titulo: 'Sair sem salvar?',
      descricao: 'Um diálogo por cima de outro. Com alterações pendentes, o onOpenChange segura o fechamento e abre a confirmação; o diálogo de baixo recua um passo.',
      codigo: `
const mudar = (novo: boolean) => {
  if (!novo && alterado) setConfirmando(true)
  else setAberto(novo)
}

<LayerDialog open={aberto} onOpenChange={mudar} title="Editar resumo" cancelText="Cancelar" action={{ label: 'Salvar', onClick: salvar }}>
  <Input label="Resumo profissional" value={resumo} onChange={trocarResumo} />

  <LayerDialog
    open={confirmando}
    onOpenChange={setConfirmando}
    role="alertdialog"
    size="sm"
    title="Sair sem salvar?"
    description="O que você mudou no resumo será perdido."
    cancelText="Continuar editando"
    action={{ label: 'Sair sem salvar', variant: 'destructive', onClick: descartarESair }}
  />
</LayerDialog>
`,
      Preview: SairSemSalvar,
    },
  ],
  secoes: [
    {
      titulo: 'Regras de composição',
      descricao: 'O LayerDialog decide a estrutura para os diálogos de ação ficarem iguais no produto inteiro. Estas são as regras.',
      topicos: [
        {
          titulo: 'Ação padrão',
          texto: 'Passe uma ação principal em action. O botão que fecha sem agir entra sozinho, à esquerda dela, com o texto "Fechar". Você não escreve o rodapé.',
          codigo: `
<LayerDialog
  title="Salvar versão"
  action={{ label: 'Salvar', onClick: salvar }}
>
  …
</LayerDialog>
`,
        },
        {
          titulo: 'Várias ações principais',
          texto: [
            'Quando há mais de um jeito de concluir, junte-os em um botão dividido: a opção mais comum fica no botão e as outras, no menu. Passe o grupo em actions, que substitui action.',
            'Não coloque dois botões primários lado a lado: a pessoa precisa saber qual é o caminho esperado.',
          ],
          codigo: `
<LayerDialog
  title="Salvar versão"
  actions={
    <ButtonGroup aria-label="Salvar">
      <Button onClick={salvar}>Salvar</Button>
      <ButtonGroup.Menu
        label="Mais formas de salvar"
        items={[{ label: 'Salvar como rascunho', onSelect: salvarRascunho }]}
      />
    </ButtonGroup>
  }
/>
`,
        },
        {
          titulo: 'Texto de cancelamento',
          texto: [
            'O padrão é "Fechar", que serve quando nada se perde. Se fechar descarta o que foi preenchido, use "Cancelar". Em confirmações, diga o que acontece ao desistir: "Manter currículo", "Continuar editando".',
            'O X do cabeçalho faz o mesmo que esse botão.',
          ],
          codigo: `<LayerDialog cancelText="Continuar editando" … />`,
        },
        {
          titulo: 'Confirmação e ações destrutivas',
          lista: [
            'Use role="alertdialog": o clique no fundo deixa de fechar e o foco começa no botão de cancelar, a opção segura.',
            'A ação leva variant="destructive" e repete o verbo do título: "Excluir currículo?" e "Excluir currículo".',
            'A descrição diz o que se perde e se dá para desfazer.',
          ],
          codigo: `
<LayerDialog
  role="alertdialog"
  title="Excluir currículo?"
  description="As 4 análises feitas com ele saem da sua conta. Não dá para desfazer."
  action={{ label: 'Excluir currículo', variant: 'destructive', onClick: excluir }}
  cancelText="Manter currículo"
/>
`,
        },
        {
          titulo: 'Diálogos aninhados',
          texto: [
            'Renderize o segundo LayerDialog dentro do primeiro. O de baixo recua e escurece, o Esc fecha só o de cima e o foco volta para o de baixo.',
            'Pare em dois níveis. Se precisar de um terceiro, o fluxo pede uma página.',
          ],
          codigo: `
<LayerDialog open={editando} onOpenChange={mudar} title="Editar resumo">
  …
  <LayerDialog open={confirmando} onOpenChange={setConfirmando} role="alertdialog" title="Sair sem salvar?" />
</LayerDialog>
`,
        },
        {
          titulo: 'Trabalho pendente',
          texto: [
            'Enquanto a ação está em andamento, o diálogo não fecha: X, Esc, clique no fundo, arrasto e o botão de cancelar ficam bloqueados, e o painel marca aria-busy.',
            'Isso acontece sozinho quando o onClick da ação devolve uma Promise. Para controlar por fora, use action.loading ou a prop pending.',
          ],
          codigo: `
// Automático: o diálogo fica pendente até a Promise terminar.
action={{ label: 'Excluir currículo', onClick: async () => { await excluir(); setAberto(false) } }}

// Manual
<LayerDialog pending={enviando} action={{ label: 'Salvar', loading: enviando, onClick: enviar }} />
`,
        },
        {
          titulo: 'Limpeza ao fechar',
          texto: 'Rode a limpeza no onOpenChange, e não no onClick do botão de cancelar. Assim ela vale para todos os caminhos de saída: X, Esc, clique no fundo e arrasto no celular.',
          codigo: `
<LayerDialog
  open={aberto}
  onOpenChange={(novo) => {
    setAberto(novo)
    if (!novo) limparFormulario()
  }}
/>
`,
        },
        {
          titulo: 'Localização',
          texto: 'Os dois textos que o componente escreve sozinho têm prop: cancelText, do botão de cancelar, e closeLabel, o nome acessível do X. O padrão dos dois é "Fechar".',
          codigo: `<LayerDialog cancelText={t('fechar')} closeLabel={t('fechar')} … />`,
        },
        {
          titulo: 'Posicionamento no desktop',
          texto: 'O padrão é o centro da tela. Use placement="top" quando o corpo muda de altura com o uso, como uma lista filtrada: preso a 10% do topo, o cabeçalho não pula a cada mudança.',
          codigo: `<LayerDialog placement="top" … />`,
        },
        {
          titulo: 'Altura máxima',
          texto: 'O painel cresce com o conteúdo até 640px ou até a altura da janela, o que for menor. Passando disso, só o corpo rola; cabeçalho e rodapé ficam à vista. Troque o teto com maxHeight. No celular, a folha nunca passa de 92% da altura da tela.',
          codigo: `<LayerDialog maxHeight={480} … />`,
        },
      ],
    },
    {
      titulo: 'No celular',
      topicos: [
        {
          titulo: 'Folha de baixo',
          texto: 'Abaixo de 640px de largura, o painel prende na borda de baixo, com os cantos de cima arredondados e as ações empilhadas, a principal em cima, perto do polegar.',
        },
        {
          titulo: 'Fechar por arrasto',
          texto: 'Arrastar o cabeçalho para baixo por mais de 120px, ou soltar com velocidade, fecha a folha e chama onOpenChange(false). Com trabalho pendente, o arrasto fica desligado. O X e o botão de cancelar continuam disponíveis para quem não arrasta.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Título e ação com o mesmo verbo',
      texto: 'Quem lê só o título e o botão precisa entender o que vai acontecer: "Salvar versão" e "Salvar"; "Excluir currículo?" e "Excluir currículo".',
    },
    {
      titulo: 'Corpo curto',
      texto: 'O corpo rola, mas isso é a rede de segurança, e não o plano. Um ou dois campos, um resumo, uma lista curta.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nome e descrição',
      texto: 'title é obrigatório e dá o nome ao painel por aria-labelledby. description entra em aria-describedby e é lida ao abrir.',
    },
    {
      titulo: 'Papel',
      texto: 'role="dialog" com aria-modal. Em confirmações, role="alertdialog" faz o leitor de tela anunciar na hora.',
    },
    {
      titulo: 'Foco',
      lista: [
        'Ao abrir, o foco vai para o elemento com data-autofocus; em alertdialog, para o botão de cancelar; sem nenhum dos dois, para o painel.',
        'Tab circula dentro do diálogo de cima. Com dois abertos, o de baixo não recebe foco.',
        'Ao fechar, o foco volta para quem abriu.',
      ],
    },
    {
      titulo: 'Trabalho pendente',
      texto: 'O painel marca aria-busy e os botões bloqueados usam aria-disabled, então continuam alcançáveis e anunciados como indisponíveis.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Enter ou Espaço', 'No gatilho, abre o diálogo.'],
          ['Tab', 'Próximo elemento focável; do último volta ao primeiro.'],
          ['Shift + Tab', 'Elemento anterior.'],
          ['Esc', 'Fecha o diálogo de cima, se não houver trabalho pendente.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'Com a preferência por menos movimento, o painel não desliza nem recua: só troca de opacidade. O arrasto continua funcionando, porque é a pessoa que move.',
    },
  ],
  api: [
    {
      nome: 'LayerDialog',
      props: [
        { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título do cabeçalho e nome acessível do painel.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de apoio embaixo do título.' },
        { nome: 'open', tipo: 'boolean', descricao: 'Estado controlado.' },
        { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, quando não é controlado.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado em toda mudança: gatilho, cancelar, X, Esc, fundo e arrasto.' },
        { nome: 'trigger', tipo: 'ReactElement', descricao: 'Elemento que abre o diálogo.' },
        { nome: 'action', tipo: 'LayerDialogAction', descricao: 'A ação principal do rodapé.' },
        { nome: 'actions', tipo: 'ReactNode', descricao: 'Substitui action quando há mais de uma ação principal.' },
        { nome: 'cancelText', tipo: 'ReactNode', padrao: "'Fechar'", descricao: 'Texto do botão que fecha sem agir.' },
        { nome: 'closeLabel', tipo: 'string', padrao: "'Fechar'", descricao: 'Nome acessível do X.' },
        { nome: 'pending', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia todos os caminhos de fechamento.' },
        { nome: 'role', tipo: "'dialog' | 'alertdialog'", padrao: "'dialog'", descricao: 'alertdialog para confirmações.' },
        { nome: 'size', tipo: "'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Largura máxima de 400, 520 ou 720px no desktop.' },
        { nome: 'placement', tipo: "'center' | 'top'", padrao: "'center'", descricao: 'Posição do painel no desktop.' },
        { nome: 'maxHeight', tipo: 'number | string', padrao: "'min(640px, 100%)'", descricao: 'Altura máxima do painel. Passando dela, o corpo rola.' },
        { nome: 'children', tipo: 'ReactNode', descricao: 'O corpo do diálogo.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do painel.' },
      ],
    },
    {
      nome: 'LayerDialogAction',
      descricao: 'O objeto passado em action.',
      props: [
        { nome: 'label', tipo: 'ReactNode', obrigatoria: true, descricao: 'Texto do botão.' },
        { nome: 'onClick', tipo: '() => void | Promise<unknown>', obrigatoria: true, descricao: 'Devolvendo uma Promise, o diálogo fica pendente até ela terminar.' },
        { nome: 'variant', tipo: "'primary' | 'destructive'", padrao: "'primary'", descricao: 'destructive para ações sem volta.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o carregamento e bloqueia o fechamento.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Desabilita o botão.' },
      ],
    },
  ],
}
