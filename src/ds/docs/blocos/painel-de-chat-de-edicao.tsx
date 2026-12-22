import { useEffect, useRef, useState } from 'react'
import { ChatBubble } from '../../components/ChatBubble'
import { PainelChatEdicao, type MensagemChat, type SugestaoChat } from '../../patterns/PainelChatEdicao'
import type { ComponenteDoc } from '../tipos'

const SUGESTOES = ['Destacar experiência com pesquisa', 'Adaptar para a vaga do Nubank', 'Encurtar o resumo']

const RESUMO_ANTES = 'Product Designer com 5 anos de experiência em produtos digitais, atuando em times multidisciplinares e entregando soluções.'

const respostas: Record<string, { texto: string; sugestao: SugestaoChat }> = {
  'Destacar experiência com pesquisa': {
    texto: 'A pesquisa estava só no resumo. Levei para a experiência mais recente, que é onde a vaga procura.',
    sugestao: {
      before: 'Redesenhei o fluxo de pagamento do aplicativo.',
      after: 'Conduzi entrevistas com clientes e redesenhei o fluxo de pagamento do aplicativo.',
    },
  },
  'Adaptar para a vaga do Nubank': {
    texto: 'A vaga do Nubank pede design system e métricas. Reescrevi a linha para mostrar os dois.',
    sugestao: {
      before: 'Criei componentes para o time de produto.',
      after: 'Criei componentes do design system e acompanhei as métricas de adoção com o time de produto.',
    },
  },
  'Encurtar o resumo': {
    texto: 'Cortei o que não diz nada de específico. O resumo cabe em uma linha.',
    sugestao: { before: RESUMO_ANTES, after: 'Product Designer com 5 anos de experiência em produtos digitais.' },
  },
}

const respostaPadrao = {
  texto: 'Reescrevi o resumo com as palavras da vaga. Veja o antes e o depois.',
  sugestao: { before: RESUMO_ANTES, after: 'Product Designer com 5 anos de experiência em pesquisa, design system e métricas de produto.' },
}

const CONVERSA: MensagemChat[] = [
  { id: 'm1', author: 'user', text: 'Encurtar o resumo', time: '14:32' },
  { id: 'm2', author: 'fitcheck', time: '14:32', text: respostas['Encurtar o resumo'].texto, suggestion: respostas['Encurtar o resumo'].sugestao },
]

const APLICADA: MensagemChat[] = [
  { id: 'm1', author: 'user', text: 'Destacar experiência com pesquisa', time: '14:32' },
  {
    id: 'm2',
    author: 'fitcheck',
    time: '14:32',
    text: respostas['Destacar experiência com pesquisa'].texto,
    suggestion: { ...respostas['Destacar experiência com pesquisa'].sugestao, status: 'aplicada' },
  },
]

const hora = () => new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(new Date())

function Demo({ inicial = [], digitando = false, altura = 380 }: { inicial?: MensagemChat[]; digitando?: boolean; altura?: number }) {
  const [mensagens, setMensagens] = useState(inicial)
  const [escrevendo, setEscrevendo] = useState(digitando)
  const espera = useRef(0)
  const proxima = useRef(inicial.length + 1)

  useEffect(() => () => window.clearTimeout(espera.current), [])

  const marcar = (id: string, status: SugestaoChat['status']) =>
    setMensagens((atuais) => atuais.map((mensagem) => (mensagem.id === id && mensagem.suggestion ? { ...mensagem, suggestion: { ...mensagem.suggestion, status } } : mensagem)))

  const enviar = (texto: string) => {
    const idPedido = `m${proxima.current++}`
    const idResposta = `m${proxima.current++}`
    setMensagens((atuais) => [...atuais, { id: idPedido, author: 'user', text: texto, time: hora() }])
    setEscrevendo(true)
    espera.current = window.setTimeout(() => {
      const resposta = respostas[texto] ?? respostaPadrao
      setMensagens((atuais) => [...atuais, { id: idResposta, author: 'fitcheck', text: resposta.texto, time: hora(), suggestion: resposta.sugestao }])
      setEscrevendo(false)
    }, 1400)
  }

  return (
    <PainelChatEdicao
      subtitle="Product Designer Pleno · Nubank"
      meta="CV-0427 · v3"
      height={altura}
      messages={mensagens}
      typing={escrevendo}
      suggestions={SUGESTOES}
      onSend={enviar}
      onApply={(id) => marcar(id, 'aplicada')}
      onReject={(id) => marcar(id, 'recusada')}
      onUndo={(id) => marcar(id, 'pendente')}
      className="mx-auto max-w-[560px]"
    />
  )
}

export const doc: ComponenteDoc = {
  slug: 'painel-de-chat-de-edicao',
  titulo: 'Painel de chat de edição',
  descricao: 'A conversa em que a pessoa pede um ajuste no currículo, vê o antes e o depois e decide se aplica.',
  grupo: 'Blocos',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    disposicao: 'livre',
    Preview: () => <Demo inicial={CONVERSA} />,
    codigo: `
<PainelChatEdicao
  subtitle="Product Designer Pleno · Nubank"
  meta="CV-0427 · v3"
  messages={mensagens}
  typing={escrevendo}
  suggestions={['Destacar experiência com pesquisa', 'Adaptar para a vaga do Nubank', 'Encurtar o resumo']}
  onSend={enviar}
  onApply={aplicar}
  onReject={recusar}
  onUndo={desfazer}
/>
`,
  },
  Vitrine: () => (
    <div className="flex w-[260px] flex-col gap-8">
      <ChatBubble author="user" animated={false}>
        Encurtar o resumo
      </ChatBubble>
      <ChatBubble author="fitcheck" animated={false} typing />
    </div>
  ),
  instalacao: {
    principal: `import { PainelChatEdicao } from '@/ds'`,
    granular: `import { PainelChatEdicao } from '@/ds/patterns/PainelChatEdicao'`,
  },
  uso: `
import { ChatBubble } from '../../components/ChatBubble'
import { PainelChatEdicao, type MensagemChat } from '@/ds'

export function Edicao() {
  const [mensagens, setMensagens] = useState<MensagemChat[]>([])
  const [escrevendo, setEscrevendo] = useState(false)

  const enviar = async (texto: string) => {
    setMensagens((atuais) => [...atuais, { id: novoId(), author: 'user', text: texto }])
    setEscrevendo(true)
    const resposta = await pedirAjuste(texto)
    setMensagens((atuais) => [...atuais, { id: novoId(), author: 'fitcheck', text: resposta.texto, suggestion: resposta.sugestao }])
    setEscrevendo(false)
  }

  return (
    <PainelChatEdicao
      messages={mensagens}
      typing={escrevendo}
      suggestions={['Encurtar o resumo']}
      onSend={enviar}
      onApply={aplicar}
      onReject={recusar}
      onUndo={desfazer}
    />
  )
}
`,
  quandoUsar: [
    'Ao lado do currículo, para pedir ajustes com as próprias palavras depois da análise.',
    'Quando cada mudança precisa ser vista e aceita antes de entrar no currículo.',
  ],
  quandoNaoUsar: [
    'Para uma conversa sem propostas de alteração: monte com ChatBubble e ChatThread.',
    'Para mostrar uma única troca de texto fora de uma conversa: use o Diff de texto.',
    'Para comparar o currículo inteiro entre duas versões: use Comparação de versões.',
  ],
  exemplos: [
    {
      titulo: 'Conversa',
      descricao: 'Um pedido, a resposta do Fitcheck e a proposta, com "Aplicar ajuste" e "Recusar". Envie outro pedido para ver a conversa crescer.',
      disposicao: 'livre',
      codigo: `
<PainelChatEdicao
  subtitle="Product Designer Pleno · Nubank"
  meta="CV-0427 · v3"
  messages={[
    { id: 'm1', author: 'user', text: 'Encurtar o resumo', time: '14:32' },
    {
      id: 'm2',
      author: 'fitcheck',
      time: '14:32',
      text: 'Cortei o que não diz nada de específico. O resumo cabe em uma linha.',
      suggestion: {
        before: 'Product Designer com 5 anos de experiência em produtos digitais, atuando em times multidisciplinares e entregando soluções.',
        after: 'Product Designer com 5 anos de experiência em produtos digitais.',
      },
    },
  ]}
  suggestions={sugestoes}
  onSend={enviar}
  onApply={aplicar}
  onReject={recusar}
  onUndo={desfazer}
/>
`,
      Preview: () => <Demo inicial={CONVERSA} />,
    },
    {
      titulo: 'Vazio com sugestões',
      descricao: 'Sem mensagens, as sugestões rápidas ficam no meio do painel. O clique envia o pedido direto.',
      disposicao: 'livre',
      codigo: `
<PainelChatEdicao
  messages={[]}
  suggestions={['Destacar experiência com pesquisa', 'Adaptar para a vaga do Nubank', 'Encurtar o resumo']}
  onSend={enviar}
/>
`,
      Preview: () => <Demo altura={300} />,
    },
    {
      titulo: 'Digitando',
      descricao: 'Enquanto o Fitcheck escreve, aparecem os três pontos e o envio fica parado. Dá para continuar digitando o próximo pedido.',
      disposicao: 'livre',
      codigo: `
<PainelChatEdicao
  messages={[{ id: 'm1', author: 'user', text: 'Adaptar para a vaga do Nubank', time: '14:32' }]}
  typing
  suggestions={sugestoes}
  onSend={enviar}
/>
`,
      Preview: () => (
        <PainelChatEdicao
          subtitle="Product Designer Pleno · Nubank"
          meta="CV-0427 · v3"
          height={240}
          messages={[{ id: 'm1', author: 'user', text: 'Adaptar para a vaga do Nubank', time: '14:32' }]}
          typing
          suggestions={SUGESTOES}
          onSend={() => {}}
          className="mx-auto max-w-[560px]"
        />
      ),
    },
    {
      titulo: 'Com ajuste aplicado',
      descricao: 'Depois de aplicar, a proposta mostra o selo "Aplicado ao currículo" e o botão "Desfazer", que devolve a proposta ao estado de pendente.',
      disposicao: 'livre',
      codigo: `
<PainelChatEdicao
  messages={[
    { id: 'm1', author: 'user', text: 'Destacar experiência com pesquisa', time: '14:32' },
    {
      id: 'm2',
      author: 'fitcheck',
      time: '14:32',
      text: 'A pesquisa estava só no resumo. Levei para a experiência mais recente, que é onde a vaga procura.',
      suggestion: {
        before: 'Redesenhei o fluxo de pagamento do aplicativo.',
        after: 'Conduzi entrevistas com clientes e redesenhei o fluxo de pagamento do aplicativo.',
        status: 'aplicada',
      },
    },
  ]}
  suggestions={sugestoes}
  onSend={enviar}
  onApply={aplicar}
  onReject={recusar}
  onUndo={desfazer}
/>
`,
      Preview: () => <Demo inicial={APLICADA} />,
    },
  ],
  secoes: [
    {
      titulo: 'Regra de negócio',
      descricao: 'O que o bloco decide sozinho. As mensagens e o que acontece com o currículo ficam com quem usa.',
      topicos: [
        {
          titulo: 'Nada muda antes do Aplicar',
          texto: 'Toda proposta chega como pendente, com o antes e o depois. O currículo só muda quando a pessoa clica em "Aplicar ajuste". O bloco avisa por onApply e mostra o estado que vier em suggestion.status.',
        },
        {
          titulo: 'Estados da proposta',
          tabela: {
            colunas: ['Estado', 'O que aparece'],
            linhas: [
              ['pendente', 'Antes e depois, com "Aplicar ajuste" e "Recusar".'],
              ['aplicada', 'Selo "Aplicado ao currículo" e, com onUndo, o botão "Desfazer".'],
              ['recusada', 'Selo "Recusado, nada mudou". Sem ações.'],
            ],
          },
        },
        {
          titulo: 'Envio',
          texto: 'Enter envia e Shift+Enter quebra a linha. Mensagem vazia ou só com espaços não é enviada. Depois do envio, o campo esvazia.',
        },
        {
          titulo: 'Uma resposta por vez',
          texto: 'Com typing, o botão de enviar e as sugestões ficam parados até a resposta chegar. O campo continua aberto, para a pessoa já escrever o próximo pedido.',
        },
        {
          titulo: 'Sugestões rápidas',
          texto: 'Com a conversa vazia, as sugestões aparecem no meio do painel. Depois da primeira mensagem, descem para cima do campo. O clique envia o texto como se tivesse sido digitado.',
        },
        {
          titulo: 'Quem fala',
          texto: 'O lado do produto é sempre "Fitcheck", com esse nome no balão. O nome não é configurável.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Texto das sugestões',
      texto: 'Cada sugestão é um pedido completo, começando pelo verbo: "Encurtar o resumo". Até três, para caberem em uma ou duas linhas.',
    },
    {
      titulo: 'Resposta antes da proposta',
      texto: 'O balão diz em uma ou duas frases o que mudou e por quê. O antes e o depois vêm logo abaixo, nunca dentro do balão.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Conversa anunciada',
      texto: 'As mensagens ficam em um role="log" com aria-live="polite": cada mensagem nova é lida sem tirar o foco do campo. O "Fitcheck está digitando" também é anunciado.',
    },
    {
      titulo: 'Antes e depois em texto',
      texto: 'No Diff de texto, o leitor de tela ouve "Removido:" e "Adicionado:" antes de cada trecho. O risco e o marca-texto não são a única pista.',
    },
    {
      titulo: 'Rótulo do campo',
      texto: 'O campo tem o nome "Mensagem" e o botão de enviar, "Enviar mensagem". Parado, o botão usa aria-disabled e continua no caminho do Tab.',
    },
    {
      titulo: 'Área de mensagens',
      texto: 'A área que rola recebe foco, para a rolagem funcionar pelo teclado com as setas e Page Up e Page Down.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa pela área de mensagens, pelas ações de cada proposta, pelas sugestões, pelo campo e pelo botão de enviar.'],
          ['Enter', 'No campo, envia a mensagem.'],
          ['Shift + Enter', 'No campo, quebra a linha.'],
          ['Enter ou Espaço', 'Ativa "Aplicar ajuste", "Recusar", "Desfazer" ou uma sugestão.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'Os balões entram com mola e a conversa rola suave até a última mensagem. Com a preferência por menos movimento, os balões só aparecem e a rolagem é direta.',
    },
  ],
  api: [
    {
      nome: 'PainelChatEdicao',
      props: [
        { nome: 'messages', tipo: 'MensagemChat[]', obrigatoria: true, descricao: 'A conversa, da mensagem mais antiga para a mais nova.' },
        { nome: 'onSend', tipo: '(texto: string) => void', obrigatoria: true, descricao: 'Chamado ao enviar pelo campo ou por uma sugestão.' },
        { nome: 'typing', tipo: 'boolean', padrao: 'false', descricao: 'O Fitcheck está escrevendo: mostra os três pontos e segura o envio.' },
        { nome: 'suggestions', tipo: 'string[]', descricao: 'Sugestões rápidas de pedido.' },
        { nome: 'onApply', tipo: '(id: string) => void', descricao: 'Aplica o ajuste da mensagem. Sem ele, o botão não aparece.' },
        { nome: 'onReject', tipo: '(id: string) => void', descricao: 'Recusa o ajuste.' },
        { nome: 'onUndo', tipo: '(id: string) => void', descricao: 'Desfaz um ajuste aplicado. Sem ele, o botão "Desfazer" não aparece.' },
        { nome: 'title', tipo: 'string', padrao: "'Edição por chat'", descricao: 'Título do painel.' },
        { nome: 'subtitle', tipo: 'string', descricao: 'Linha de apoio, como o cargo e a empresa.' },
        { nome: 'meta', tipo: 'string', descricao: 'Metadado à direita do cabeçalho.' },
        { nome: 'headerAction', tipo: 'ReactNode', descricao: 'Conteúdo à direita do cabeçalho, como um botão de fechar.' },
        { nome: 'userName', tipo: 'string', descricao: 'Nome de quem escreve, nos balões do usuário.' },
        { nome: 'userAvatar', tipo: 'string', descricao: 'Foto de quem escreve.' },
        { nome: 'placeholder', tipo: 'string', padrao: "'Peça um ajuste no currículo'", descricao: 'Texto de exemplo do campo.' },
        { nome: 'emptyTitle', tipo: 'ReactNode', descricao: 'Título do estado vazio.' },
        { nome: 'emptyText', tipo: 'ReactNode', descricao: 'Texto do estado vazio.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo e as sugestões.' },
        { nome: 'height', tipo: 'number', padrao: '440', descricao: 'Altura da área de mensagens, em px.' },
        { nome: 'shortcuts', tipo: 'string[]', descricao: 'Nome antigo de suggestions.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
    {
      nome: 'MensagemChat',
      descricao: 'Cada item de messages.',
      props: [
        { nome: 'id', tipo: 'string', obrigatoria: true, descricao: 'Identificador da mensagem, devolvido em onApply, onReject e onUndo.' },
        { nome: 'author', tipo: "'user' | 'fitcheck'", obrigatoria: true, descricao: 'Quem escreveu.' },
        { nome: 'text', tipo: 'ReactNode', descricao: 'Texto do balão.' },
        { nome: 'time', tipo: 'string', descricao: 'Hora já formatada, como "14:32".' },
        { nome: 'suggestion', tipo: '{ before: string; after: string; status?: "pendente" | "aplicada" | "recusada" }', descricao: 'Proposta de alteração mostrada abaixo do balão.' },
      ],
    },
  ],
}
