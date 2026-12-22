import { TickCircle, ArrowRotateLeft } from 'iconsax-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '../../components/Button'
import { ChatBubble, ChatHighlight, ChatThread } from '../../components/ChatBubble'
import type { ComponenteDoc } from '../tipos'

const coluna = 'flex w-full max-w-[440px] flex-col gap-16'

function ComAcoes() {
  const [aplicado, setAplicado] = useState(false)
  return (
    <div className={coluna}>
      <ChatBubble
        author="fitcheck"
        name="Fitcheck"
        animated={false}
        actions={
          aplicado ? (
            <>
              <span role="status" className="flex items-center gap-4 text-ds-pequeno font-medium text-ds-sucesso-texto">
                <TickCircle size={14} color="currentColor" aria-hidden="true" />
                Ajuste aplicado
              </span>
              <Button size="sm" variant="ghost" leftIcon={ArrowRotateLeft} onClick={() => setAplicado(false)}>
                Desfazer
              </Button>
            </>
          ) : (
            <Button size="sm" leftIcon={TickCircle} onClick={() => setAplicado(true)}>
              Aplicar ajuste
            </Button>
          )
        }
      >
        Posso trocar a segunda linha da sua experiência por: “Conduzi pesquisas com clientes e levei os achados para o redesign do onboarding.”
      </ChatBubble>
    </div>
  )
}

type Mensagem = { id: number; autor: 'user' | 'fitcheck'; texto: string }

const INICIAIS: Mensagem[] = [
  { id: 1, autor: 'user', texto: 'Destaque minha experiência com pesquisa' },
  { id: 2, autor: 'fitcheck', texto: 'Feito. Levei a pesquisa para a primeira linha da sua experiência.' },
]

function Sequencia() {
  const [mensagens, setMensagens] = useState(INICIAIS)
  const [texto, setTexto] = useState('')
  const [digitando, setDigitando] = useState(false)
  const espera = useRef(0)

  useEffect(() => () => window.clearTimeout(espera.current), [])

  const enviar = (evento: FormEvent) => {
    evento.preventDefault()
    const pedido = texto.trim()
    if (!pedido || digitando) return
    setMensagens((lista) => [...lista, { id: lista.length + 1, autor: 'user', texto: pedido }])
    setTexto('')
    setDigitando(true)
    espera.current = window.setTimeout(() => {
      setDigitando(false)
      setMensagens((lista) => [...lista, { id: lista.length + 1, autor: 'fitcheck', texto: 'Anotei o pedido. O ajuste aparece no currículo ao lado.' }])
    }, 1400)
  }

  return (
    <div className={coluna}>
      <ChatThread aria-label="Ajustes no currículo">
        {mensagens.map((mensagem) => (
          <ChatBubble key={mensagem.id} author={mensagem.autor}>
            {mensagem.texto}
          </ChatBubble>
        ))}
        {digitando && <ChatBubble author="fitcheck" typing />}
      </ChatThread>
      <form onSubmit={enviar} className="flex gap-8">
        <input
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          aria-label="Pedido de ajuste"
          placeholder="Peça um ajuste"
          className="ds-foco h-36 min-w-0 flex-1 rounded-ds-sm border border-ds-line bg-ds-base px-12 text-ds-legenda text-ds-strong placeholder:text-ds-placeholder"
        />
        <Button type="submit" size="sm" variant="secondary">
          Enviar
        </Button>
      </form>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'chat-bubble',
  titulo: 'ChatBubble',
  descricao: 'Balão de conversa da edição por chat: de um lado quem usa, do outro o Fitcheck.',
  grupo: 'Componentes',
  status: ['estavel', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <div className={coluna}>
        <ChatThread aria-label="Ajustes no currículo">
          <ChatBubble author="user">Destaque minha experiência com pesquisa</ChatBubble>
          <ChatBubble author="fitcheck" name="Fitcheck">
            Ajustei a primeira linha: <ChatHighlight>Conduzi pesquisas com clientes</ChatHighlight> e levei os achados para o redesign do onboarding.
          </ChatBubble>
        </ChatThread>
      </div>
    ),
    codigo: `
<ChatThread aria-label="Ajustes no currículo">
  <ChatBubble author="user">Destaque minha experiência com pesquisa</ChatBubble>
  <ChatBubble author="fitcheck" name="Fitcheck">
    Ajustei a primeira linha: <ChatHighlight>Conduzi pesquisas com clientes</ChatHighlight> e
    levei os achados para o redesign do onboarding.
  </ChatBubble>
</ChatThread>
`,
  },
  Vitrine: () => (
    <div className="flex w-full max-w-[250px] flex-col gap-8">
      <ChatBubble author="user" animated={false}>
        Destaque minha pesquisa
      </ChatBubble>
      <ChatBubble author="fitcheck" animated={false}>
        Feito, na primeira linha.
      </ChatBubble>
    </div>
  ),
  instalacao: {
    principal: `import { ChatBubble, ChatHighlight, ChatThread } from '@/ds'`,
    granular: `import { ChatBubble, ChatHighlight, ChatThread } from '@/ds/components/ChatBubble'`,
  },
  uso: `
import { ChatBubble, ChatThread } from '@/ds'

export function Conversa() {
  return (
    <ChatThread aria-label="Ajustes no currículo">
      <ChatBubble author="user">Destaque minha experiência com pesquisa</ChatBubble>
      <ChatBubble author="fitcheck">Feito. Levei a pesquisa para a primeira linha.</ChatBubble>
    </ChatThread>
  )
}
`,
  quandoUsar: [
    'Na edição do currículo por conversa: o pedido de quem usa e a resposta do Fitcheck.',
    'Para mostrar que a resposta está a caminho, com o estado de digitando.',
    'Para ligar uma ação à mensagem que a propôs: aplicar o ajuste ou desfazer.',
  ],
  quandoNaoUsar: [
    'Para um aviso do sistema que não faz parte da conversa: use Alert ou Toast.',
    'Para comparar o antes e o depois de uma linha com detalhe: use Diff de texto, abaixo do balão.',
    'Para um texto de ajuda fixo ao lado de um campo: use a dica do Field.',
  ],
  exemplos: [
    {
      titulo: 'Usuário',
      descricao: 'Balão escuro, alinhado à direita. Ocupa até quatro quintos da largura.',
      codigo: `<ChatBubble author="user">Destaque minha experiência com pesquisa</ChatBubble>`,
      Preview: () => (
        <div className={coluna}>
          <ChatBubble author="user">Destaque minha experiência com pesquisa</ChatBubble>
        </div>
      ),
    },
    {
      titulo: 'Fitcheck',
      descricao: 'O lado do produto: balão claro com borda, alinhado à esquerda. Com name, o nome aparece acima e a inicial entra no lugar da foto.',
      codigo: `
<ChatBubble author="fitcheck">Feito. Levei a pesquisa para a primeira linha da sua experiência.</ChatBubble>
<ChatBubble author="fitcheck" name="Fitcheck">
  Sua nota de aderência para Product Designer Pleno · Nubank subiu para 86/100.
</ChatBubble>
`,
      Preview: () => (
        <div className={coluna}>
          <ChatBubble author="fitcheck">Feito. Levei a pesquisa para a primeira linha da sua experiência.</ChatBubble>
          <ChatBubble author="fitcheck" name="Fitcheck">
            Sua nota de aderência para Product Designer Pleno · Nubank subiu para 86/100.
          </ChatBubble>
        </div>
      ),
    },
    {
      titulo: 'Digitando',
      descricao: 'Três pontos em onda enquanto a resposta não chega. O leitor de tela ouve "Fitcheck está digitando".',
      codigo: `<ChatBubble author="fitcheck" typing />`,
      Preview: () => (
        <div className={coluna}>
          <ChatBubble author="fitcheck" typing />
        </div>
      ),
    },
    {
      titulo: 'Com ações',
      descricao: 'As ações ficam abaixo do balão, alinhadas com ele. Depois de aplicar, o botão dá lugar à confirmação e ao desfazer.',
      codigo: `
const [aplicado, setAplicado] = useState(false)

<ChatBubble
  author="fitcheck"
  name="Fitcheck"
  actions={
    aplicado ? (
      <>
        <span role="status">Ajuste aplicado</span>
        <Button size="sm" variant="ghost" leftIcon={ArrowRotateLeft} onClick={() => setAplicado(false)}>Desfazer</Button>
      </>
    ) : (
      <Button size="sm" leftIcon={TickCircle} onClick={() => setAplicado(true)}>Aplicar ajuste</Button>
    )
  }
>
  Posso trocar a segunda linha da sua experiência por: “Conduzi pesquisas com clientes
  e levei os achados para o redesign do onboarding.”
</ChatBubble>
`,
      Preview: ComAcoes,
    },
    {
      titulo: 'Com trecho reescrito em marca-texto',
      descricao: 'ChatHighlight marca em mostarda o que o Fitcheck mudou, o mesmo sinal usado no currículo.',
      codigo: `
<ChatBubble author="user">Destaque minha experiência com pesquisa</ChatBubble>
<ChatBubble author="fitcheck" name="Fitcheck">
  Ajustei a primeira linha: <ChatHighlight>Conduzi pesquisas com clientes</ChatHighlight> e
  levei os achados para o redesign do onboarding.
</ChatBubble>
`,
      Preview: () => (
        <div className={coluna}>
          <ChatBubble author="user">Destaque minha experiência com pesquisa</ChatBubble>
          <ChatBubble author="fitcheck" name="Fitcheck">
            Ajustei a primeira linha: <ChatHighlight>Conduzi pesquisas com clientes</ChatHighlight> e levei os achados para o redesign do onboarding.
          </ChatBubble>
        </div>
      ),
    },
    {
      titulo: 'Sequência de conversa',
      descricao: 'ChatThread empilha os balões e anuncia as mensagens novas. Escreva um pedido para ver a resposta chegar.',
      codigo: `
<ChatThread aria-label="Ajustes no currículo">
  {mensagens.map((mensagem) => (
    <ChatBubble key={mensagem.id} author={mensagem.autor}>
      {mensagem.texto}
    </ChatBubble>
  ))}
  {digitando && <ChatBubble author="fitcheck" typing />}
</ChatThread>
`,
      Preview: Sequencia,
    },
    {
      titulo: 'Com horário',
      descricao: 'A hora já vem formatada e fica acima do balão, ao lado do nome quando ele existe.',
      codigo: `
<ChatBubble author="user" name="Júlia" time="14:32">Destaque minha experiência com pesquisa</ChatBubble>
<ChatBubble author="fitcheck" name="Fitcheck" time="14:32">
  Feito. Levei a pesquisa para a primeira linha da sua experiência.
</ChatBubble>
`,
      Preview: () => (
        <div className={coluna}>
          <ChatBubble author="user" name="Júlia" time="14:32">
            Destaque minha experiência com pesquisa
          </ChatBubble>
          <ChatBubble author="fitcheck" name="Fitcheck" time="14:32">
            Feito. Levei a pesquisa para a primeira linha da sua experiência.
          </ChatBubble>
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Quem fala',
      texto: 'O lado do produto se chama Fitcheck, sempre. Não dê outro nome nem personagem a esse lado da conversa.',
    },
    {
      titulo: 'Mensagens curtas',
      texto: 'O balão é para uma ideia por vez. Se a resposta traz uma linha reescrita inteira, mostre o antes e o depois num Diff de texto abaixo do balão.',
    },
    {
      titulo: 'Marca-texto só no que mudou',
      texto: 'O marca-texto mostarda quer dizer "isto foi reescrito". Não use para dar ênfase a outras coisas.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Autor de cada mensagem',
      texto: 'Sem name, o balão começa com um texto só para leitor de tela: "Você:" ou "Fitcheck:". Com name, o nome visível cumpre esse papel. A inicial e a foto são decorativas.',
    },
    {
      titulo: 'Mensagens novas',
      texto: 'ChatThread tem role="log" e aria-live="polite": cada balão que entra é anunciado sem interromper o que a pessoa está ouvindo. Dê um nome à conversa com aria-label.',
    },
    {
      titulo: 'Trecho reescrito',
      texto: 'ChatHighlight usa o elemento mark e avisa o leitor de tela onde o trecho começa e onde termina, porque a cor sozinha não chega a quem não vê.',
    },
    {
      titulo: 'Ações',
      texto: 'Os botões em actions são botões comuns, alcançados com Tab logo depois do balão. Ao trocar "Aplicar ajuste" pela confirmação, use role="status" no texto para a mudança ser anunciada.',
    },
    {
      titulo: 'Movimento',
      texto: 'O balão entra deslizando do seu lado e os pontos de digitando sobem e descem. Com a preferência por menos movimento, o balão só aparece e os pontos ficam parados.',
    },
  ],
  api: [
    {
      nome: 'ChatBubble',
      props: [
        { nome: 'author', tipo: "'user' | 'fitcheck'", obrigatoria: true, descricao: "Lado da conversa. O valor antigo 'assistant' ainda é aceito e equivale a 'fitcheck'." },
        { nome: 'typing', tipo: 'boolean', padrao: 'false', descricao: 'Troca o texto pelos três pontos.' },
        { nome: 'name', tipo: 'string', descricao: 'Nome acima do balão. Sem foto, a inicial aparece ao lado.' },
        { nome: 'avatar', tipo: 'string', descricao: 'Endereço da foto do autor.' },
        { nome: 'time', tipo: 'string', descricao: 'Hora já formatada, como "14:32".' },
        { nome: 'attachments', tipo: '{ name: string; meta?: string }[]', descricao: 'Arquivos anexados à mensagem, listados abaixo do balão.' },
        { nome: 'actions', tipo: 'ReactNode', descricao: 'Ações ligadas à mensagem, abaixo do balão.' },
        { nome: 'animated', tipo: 'boolean', padrao: 'true', descricao: 'Entrada com mola ao montar.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes da linha do balão.' },
        { nome: 'children', tipo: 'ReactNode', descricao: 'Texto da mensagem.' },
      ],
    },
    {
      nome: 'ChatHighlight',
      descricao: 'Trecho reescrito dentro do balão, com o marca-texto mostarda.',
      props: [
        { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'O trecho.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do trecho.' },
      ],
    },
    {
      nome: 'ChatThread',
      descricao: 'Contêiner da conversa, com papel de log.',
      props: [
        { nome: 'aria-label', tipo: 'string', padrao: "'Conversa'", descricao: 'Nome da conversa para leitores de tela.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
        { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Os balões.' },
      ],
    },
  ],
}
