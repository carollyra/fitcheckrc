import { useState } from 'react'
import { Button } from '../../components/Button'
import { Dialog, type DialogSize } from '../../components/Dialog'
import { Input } from '../../components/Input'
import type { ComponenteDoc } from '../tipos'

const rodape = 'flex flex-col-reverse gap-8 pt-12 sm:flex-row sm:justify-end'

function Basico({ rotulo = 'Ver detalhes da nota' }: { rotulo?: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <Button variant="tertiary">{rotulo}</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Nota de aderência: 86/100</Dialog.Title>
        <Dialog.Description>Product Designer Pleno · Nubank</Dialog.Description>
        <Dialog.Close />
        <p>
          O currículo cobre 6 das 6 palavras-chave da vaga e tem 3 experiências alinhadas ao que ela pede. Os 14 pontos que faltam vêm de resultados
          sem número nas duas experiências mais antigas.
        </p>
      </Dialog.Content>
    </Dialog.Root>
  )
}

const tamanhos: { size: DialogSize; largura: string }[] = [
  { size: 'sm', largura: '400px' },
  { size: 'base', largura: '520px' },
  { size: 'lg', largura: '720px' },
]

function Tamanhos() {
  return (
    <>
      {tamanhos.map(({ size, largura }) => (
        <Dialog.Root key={size}>
          <Dialog.Trigger>
            <Button variant="tertiary">Abrir {size}</Button>
          </Dialog.Trigger>
          <Dialog.Content size={size}>
            <Dialog.Title>Tamanho {size}</Dialog.Title>
            <Dialog.Description>O painel ocupa até {largura} de largura e encolhe junto com a tela.</Dialog.Description>
            <Dialog.Close />
          </Dialog.Content>
        </Dialog.Root>
      ))}
    </>
  )
}

function Alerta() {
  return (
    <Dialog.Root role="alertdialog">
      <Dialog.Trigger>
        <Button variant="tertiary">Analisar outra vaga</Button>
      </Dialog.Trigger>
      <Dialog.Content size="sm">
        <Dialog.Title>Limite de hoje atingido</Dialog.Title>
        <Dialog.Description>Você já fez as 3 análises grátis de hoje. O limite volta a zero amanhã.</Dialog.Description>
        <div className={rodape}>
          <Dialog.Close>
            <Button data-autofocus>Entendi</Button>
          </Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  )
}

function Confirmacao() {
  const [resultado, setResultado] = useState('')
  return (
    <div className="flex flex-col items-center gap-12">
      <Dialog.Root disablePointerDismissal>
        <Dialog.Trigger>
          <Button variant="tertiary">Descartar ajustes</Button>
        </Dialog.Trigger>
        <Dialog.Content size="sm">
          <Dialog.Title>Descartar os ajustes?</Dialog.Title>
          <Dialog.Description>As 4 sugestões aceitas nesta análise voltam ao texto original do currículo.</Dialog.Description>
          <div className={rodape}>
            <Dialog.Close>
              <Button variant="tertiary" data-autofocus onClick={() => setResultado('Os ajustes foram mantidos.')}>
                Continuar editando
              </Button>
            </Dialog.Close>
            <Dialog.Close>
              <Button variant="destructive" onClick={() => setResultado('Os ajustes foram descartados.')}>
                Descartar
              </Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Root>
      <p aria-live="polite" className="min-h-20 text-ds-legenda text-ds-subtle">
        {resultado}
      </p>
    </div>
  )
}

function ComAcoes() {
  const [aberto, setAberto] = useState(false)
  const [nome, setNome] = useState('Currículo · Nubank')
  const [salvo, setSalvo] = useState('')
  return (
    <div className="flex flex-col items-center gap-12">
      <Dialog.Root open={aberto} onOpenChange={setAberto}>
        <Dialog.Trigger>
          <Button>Renomear versão</Button>
        </Dialog.Trigger>
        <Dialog.Content size="sm">
          <Dialog.Title>Renomear versão</Dialog.Title>
          <Dialog.Close />
          <form
            className="flex flex-col gap-12"
            onSubmit={(evento) => {
              evento.preventDefault()
              setSalvo(nome)
              setAberto(false)
            }}
          >
            <Input label="Nome da versão" value={nome} onChange={(evento) => setNome(evento.target.value)} data-autofocus />
            <div className={rodape}>
              <Dialog.Close>
                <Button variant="tertiary">Cancelar</Button>
              </Dialog.Close>
              <Button type="submit" disabled={nome.trim() === ''}>
                Salvar
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Root>
      <p aria-live="polite" className="min-h-20 text-ds-legenda text-ds-subtle">
        {salvo && `Versão salva como "${salvo}".`}
      </p>
    </div>
  )
}

function LarguraCustomizada() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <Button variant="tertiary">Comparar versões</Button>
      </Dialog.Trigger>
      <Dialog.Content className="max-w-[880px]">
        <Dialog.Title>Antes e depois do ajuste</Dialog.Title>
        <Dialog.Description>Product Designer Pleno · Nubank</Dialog.Description>
        <Dialog.Close />
        <div className="grid gap-12 @container sm:grid-cols-2">
          <div className="flex flex-col gap-6 rounded-ds-md border border-ds-hairline bg-ds-tint p-16">
            <p className="ds-rotulo">Original · 72/100</p>
            <p>Responsável pelo redesenho do aplicativo e por pesquisas com usuários.</p>
          </div>
          <div className="flex flex-col gap-6 rounded-ds-md border border-ds-hairline bg-ds-tint p-16">
            <p className="ds-rotulo">Ajustado · 86/100</p>
            <p>Redesenhei o fluxo de cadastro no Figma a partir de 12 entrevistas de Pesquisa, acompanhando as Métricas de conclusão.</p>
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  )
}

export const doc: ComponenteDoc = {
  slug: 'dialog',
  titulo: 'Dialog',
  descricao: 'Janela modal composta, para conteúdo que pede a atenção inteira da pessoa antes de voltar à página.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <Basico />,
    codigo: `
<Dialog.Root>
  <Dialog.Trigger>
    <Button variant="tertiary">Ver detalhes da nota</Button>
  </Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Title>Nota de aderência: 86/100</Dialog.Title>
    <Dialog.Description>Product Designer Pleno · Nubank</Dialog.Description>
    <Dialog.Close />
    <p>O currículo cobre 6 das 6 palavras-chave da vaga…</p>
  </Dialog.Content>
</Dialog.Root>
`,
  },
  Vitrine: () => <Basico rotulo="Abrir diálogo" />,
  instalacao: {
    principal: `import { Dialog } from '@/ds'`,
    granular: `import { Dialog } from '@/ds/components/Dialog'`,
  },
  uso: `
import { Button, Dialog } from '@/ds'

export function DetalhesDaNota() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <Button variant="tertiary">Ver detalhes da nota</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Nota de aderência: 86/100</Dialog.Title>
        <Dialog.Description>Product Designer Pleno · Nubank</Dialog.Description>
        <Dialog.Close />
      </Dialog.Content>
    </Dialog.Root>
  )
}
`,
  quandoUsar: [
    'Para conteúdo que precisa ser lido ou respondido antes de a pessoa seguir: um aviso de limite, uma confirmação curta.',
    'Quando o miolo é livre e você quer montar o painel peça por peça.',
    'Para um alerta que interrompe, com role="alertdialog".',
  ],
  quandoNaoUsar: [
    'Para um fluxo com cabeçalho, corpo rolável e rodapé de ações: use LayerDialog, que já traz essa estrutura.',
    'Para informação de apoio ligada a um elemento da tela: use Popover.',
    'Para avisar que algo deu certo: use Toast, que não interrompe.',
    'Para conteúdo longo, com navegação própria: é uma página, e não um diálogo.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Título, descrição e o X de fechar. Esc e o clique no fundo também fecham.',
      codigo: `
<Dialog.Root>
  <Dialog.Trigger>
    <Button variant="tertiary">Ver detalhes da nota</Button>
  </Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Title>Nota de aderência: 86/100</Dialog.Title>
    <Dialog.Description>Product Designer Pleno · Nubank</Dialog.Description>
    <Dialog.Close />
    <p>O currículo cobre 6 das 6 palavras-chave da vaga…</p>
  </Dialog.Content>
</Dialog.Root>
`,
      Preview: () => <Basico />,
    },
    {
      titulo: 'Tamanhos',
      descricao: 'Larguras máximas de 400, 520 e 720px. Em telas estreitas, o painel ocupa a largura disponível.',
      codigo: `
<Dialog.Content size="sm">…</Dialog.Content>
<Dialog.Content size="base">…</Dialog.Content>
<Dialog.Content size="lg">…</Dialog.Content>
`,
      Preview: Tamanhos,
    },
    {
      titulo: 'Diálogo de alerta',
      descricao: 'Com role="alertdialog", o leitor de tela interrompe o que estava lendo. O clique no fundo não fecha: a pessoa responde pelo botão ou pelo Esc.',
      codigo: `
<Dialog.Root role="alertdialog">
  <Dialog.Trigger>
    <Button variant="tertiary">Analisar outra vaga</Button>
  </Dialog.Trigger>
  <Dialog.Content size="sm">
    <Dialog.Title>Limite de hoje atingido</Dialog.Title>
    <Dialog.Description>Você já fez as 3 análises grátis de hoje. O limite volta a zero amanhã.</Dialog.Description>
    <Dialog.Close>
      <Button data-autofocus>Entendi</Button>
    </Dialog.Close>
  </Dialog.Content>
</Dialog.Root>
`,
      Preview: Alerta,
    },
    {
      titulo: 'Confirmação',
      descricao: 'disablePointerDismissal desliga o fechar por clique fora, para a escolha não se perder num clique distraído. O foco começa na opção segura.',
      codigo: `
<Dialog.Root disablePointerDismissal>
  <Dialog.Trigger>
    <Button variant="tertiary">Descartar ajustes</Button>
  </Dialog.Trigger>
  <Dialog.Content size="sm">
    <Dialog.Title>Descartar os ajustes?</Dialog.Title>
    <Dialog.Description>As 4 sugestões aceitas nesta análise voltam ao texto original do currículo.</Dialog.Description>
    <Dialog.Close>
      <Button variant="tertiary" data-autofocus>Continuar editando</Button>
    </Dialog.Close>
    <Dialog.Close>
      <Button variant="destructive" onClick={descartar}>Descartar</Button>
    </Dialog.Close>
  </Dialog.Content>
</Dialog.Root>
`,
      Preview: Confirmacao,
    },
    {
      titulo: 'Com ações',
      descricao: 'Estado controlado por open e onOpenChange, para fechar depois de salvar. Dialog.Close em volta de um botão faz dele uma saída.',
      codigo: `
const [aberto, setAberto] = useState(false)

<Dialog.Root open={aberto} onOpenChange={setAberto}>
  <Dialog.Trigger>
    <Button>Renomear versão</Button>
  </Dialog.Trigger>
  <Dialog.Content size="sm">
    <Dialog.Title>Renomear versão</Dialog.Title>
    <Dialog.Close />
    <form onSubmit={salvar}>
      <Input label="Nome da versão" value={nome} onChange={trocarNome} data-autofocus />
      <Dialog.Close>
        <Button variant="tertiary">Cancelar</Button>
      </Dialog.Close>
      <Button type="submit">Salvar</Button>
    </form>
  </Dialog.Content>
</Dialog.Root>
`,
      Preview: ComAcoes,
    },
    {
      titulo: 'Largura máxima customizada',
      descricao: 'Uma classe max-w-* em className substitui a largura do size.',
      codigo: `
<Dialog.Content className="max-w-[880px]">
  <Dialog.Title>Antes e depois do ajuste</Dialog.Title>
  <Dialog.Description>Product Designer Pleno · Nubank</Dialog.Description>
  <Dialog.Close />
  …
</Dialog.Content>
`,
      Preview: LarguraCustomizada,
    },
  ],
  secoes: [
    {
      titulo: 'Dialog x Layer Dialog',
      descricao: 'Os dois são modais e dão as mesmas garantias de foco e teclado. A diferença está em quem monta a estrutura.',
      topicos: [
        {
          titulo: 'Qual escolher',
          tabela: {
            colunas: ['', 'Dialog', 'LayerDialog'],
            linhas: [
              ['Estrutura', 'Livre: você compõe título, texto e botões.', 'Pronta: cabeçalho, corpo rolável e rodapé de ações.'],
              ['Ações', 'Você posiciona os botões e decide o que fecha.', 'Uma ação principal por prop; o botão de cancelar entra sozinho.'],
              ['Conteúdo longo', 'O painel inteiro rola.', 'Só o corpo rola; cabeçalho e rodapé ficam à vista.'],
              ['Trabalho pendente', 'Por sua conta.', 'A ação em andamento bloqueia o fechamento.'],
              ['No celular', 'Painel centralizado.', 'Folha presa embaixo, que fecha por arrasto.'],
              ['Use para', 'Avisos, alertas e conteúdo de leitura.', 'Excluir, salvar, sair sem salvar e outros fluxos com ações.'],
            ],
          },
        },
        {
          titulo: 'Na dúvida',
          texto: 'Se o diálogo termina em um rodapé com "fazer" e "cancelar", é um LayerDialog. Se é um aviso ou um conteúdo para ler e fechar, é um Dialog.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Título que diz o assunto',
      texto: 'O título é lido primeiro e dá o nome ao diálogo. Em confirmações, faça a pergunta inteira: "Descartar os ajustes?", e não "Tem certeza?".',
    },
    {
      titulo: 'Sempre uma saída',
      texto: 'Todo diálogo precisa de pelo menos um jeito visível de fechar: o X ou um botão. Esc sempre fecha.',
    },
    {
      titulo: 'Um diálogo por vez',
      texto: 'Evite abrir um Dialog de dentro de outro. Se o fluxo pede uma segunda etapa, use LayerDialog, que trata a camada de baixo.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nome e descrição',
      texto: 'Dialog.Title é obrigatório: o painel aponta para ele com aria-labelledby. Dialog.Description, quando presente, entra em aria-describedby e é lida junto.',
    },
    {
      titulo: 'Papel',
      texto: 'O painel é role="dialog" com aria-modal. Com role="alertdialog", o leitor de tela anuncia o conteúdo na hora; use só quando a pessoa precisa responder.',
    },
    {
      titulo: 'Foco',
      lista: [
        'Ao abrir, o foco vai para o elemento marcado com data-autofocus ou, sem ele, para o painel.',
        'Tab e Shift+Tab circulam só dentro do diálogo.',
        'Ao fechar, o foco volta para o elemento que abriu.',
      ],
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Enter ou Espaço', 'No gatilho, abre o diálogo.'],
          ['Tab', 'Vai para o próximo elemento focável do painel e volta ao primeiro depois do último.'],
          ['Shift + Tab', 'Vai para o anterior.'],
          ['Esc', 'Fecha o diálogo e devolve o foco ao gatilho.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'Com a preferência por menos movimento, o painel só aparece e some com opacidade, sem escala nem deslocamento.',
    },
  ],
  api: [
    {
      nome: 'Dialog.Root',
      descricao: 'Guarda o estado e o entrega às subpartes. Não desenha nada.',
      props: [
        { nome: 'open', tipo: 'boolean', descricao: 'Estado controlado.' },
        { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, quando não é controlado.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado ao abrir e ao fechar, por qualquer caminho.' },
        { nome: 'role', tipo: "'dialog' | 'alertdialog'", padrao: "'dialog'", descricao: 'alertdialog para avisos que pedem resposta.' },
        { nome: 'disablePointerDismissal', tipo: 'boolean', padrao: 'false', descricao: 'Desliga o fechar por clique no fundo. Em alertdialog, já vem ligado.' },
      ],
    },
    {
      nome: 'Dialog.Trigger',
      descricao: 'Recebe um único elemento filho e faz dele o gatilho, com aria-haspopup e aria-expanded.',
      props: [{ nome: 'children', tipo: 'ReactElement', obrigatoria: true, descricao: 'O elemento que abre o diálogo, de preferência um Button.' }],
    },
    {
      nome: 'Dialog.Content',
      descricao: 'O painel, desenhado num portal em document.body.',
      props: [
        { nome: 'size', tipo: "'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Largura máxima de 400, 520 ou 720px.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do painel. Uma classe max-w-* substitui a largura do size.' },
      ],
    },
    { nome: 'Dialog.Title', descricao: 'Renderiza um h2 ligado ao painel por aria-labelledby.', props: [] },
    { nome: 'Dialog.Description', descricao: 'Renderiza um parágrafo ligado ao painel por aria-describedby.', props: [] },
    {
      nome: 'Dialog.Close',
      descricao: 'Sem filho, é o X no canto do painel. Com um filho, faz dele uma saída.',
      props: [
        { nome: 'children', tipo: 'ReactElement', descricao: 'Elemento que passa a fechar o diálogo. O onClick dele roda antes.' },
        { nome: 'aria-label', tipo: 'string', padrao: "'Fechar'", descricao: 'Nome do X para leitores de tela.' },
      ],
    },
  ],
}
