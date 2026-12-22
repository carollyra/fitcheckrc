import { ClipboardText, CloseCircle, Link21, SearchNormal1, Sms, TickCircle } from 'iconsax-react'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../components/Icon'
import { InputGroup } from '../../components/InputGroup'
import { Kbd } from '../../components/Kbd'
import { Spinner } from '../../components/Spinner'
import { Tooltip } from '../../components/Tooltip'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[400px]'

/** Campo do link da vaga. "Colar" lê a área de transferência quando o navegador permite; se não, explica o atalho. */
function CampoDaVaga() {
  const [link, setLink] = useState('')
  const [aviso, setAviso] = useState('')

  const colar = async () => {
    try {
      const texto = (await navigator.clipboard.readText()).trim()
      if (texto) {
        setLink(texto)
        setAviso('')
      } else {
        setAviso('A área de transferência está vazia. Copie o link da vaga e tente de novo.')
      }
    } catch {
      setAviso('O navegador não liberou a área de transferência. Cole com Ctrl+V ou ⌘V.')
    }
  }

  return (
    <div className={coluna}>
      <InputGroup.Root label="Link da vaga" description={aviso || 'Do LinkedIn, da Gupy ou do site da empresa.'}>
        <InputGroup.Addon>
          <Icon icon={Link21} size={16} />
        </InputGroup.Addon>
        <InputGroup.Input type="url" value={link} onChange={(evento) => setLink(evento.target.value)} placeholder="https://" />
        <InputGroup.Button variant="tint" onClick={colar}>
          Colar
        </InputGroup.Button>
      </InputGroup.Root>
    </div>
  )
}

function ComBotaoDeTooltip() {
  const [link, setLink] = useState('https://www.linkedin.com/jobs/view/123')
  const campo = useRef<HTMLInputElement>(null)
  return (
    <div className={coluna}>
      <InputGroup.Root label="Link da vaga">
        <InputGroup.Input ref={campo} type="url" value={link} onChange={(evento) => setLink(evento.target.value)} placeholder="https://" />
        <Tooltip content="Limpar o link">
          <InputGroup.Button
            icon={CloseCircle}
            aria-label="Limpar o link"
            disabled={link === ''}
            onClick={() => {
              setLink('')
              campo.current?.focus()
            }}
          />
        </Tooltip>
      </InputGroup.Root>
    </div>
  )
}

function ComKbd() {
  const campo = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const aoTeclar = (evento: KeyboardEvent) => {
      const alvo = evento.target
      if (evento.key !== '/' || (alvo instanceof HTMLElement && alvo.closest('input, textarea, [contenteditable]'))) return
      evento.preventDefault()
      campo.current?.focus()
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [])
  return (
    <div className={coluna}>
      <InputGroup.Root>
        <InputGroup.Addon>
          <Icon icon={SearchNormal1} size={16} />
        </InputGroup.Addon>
        <InputGroup.Input ref={campo} type="search" aria-label="Buscar nas suas análises" aria-keyshortcuts="/" placeholder="Buscar por cargo ou empresa" />
        <InputGroup.Addon>
          <Kbd size="sm">/</Kbd>
        </InputGroup.Addon>
      </InputGroup.Root>
    </div>
  )
}

function Carregando() {
  const [perfil, setPerfil] = useState('camila-ribeiro')
  const [conferindo, setConferindo] = useState(false)
  const espera = useRef(0)
  const valido = /^[a-z0-9-]{3,}$/i.test(perfil)

  useEffect(() => () => window.clearTimeout(espera.current), [])

  // Simula a conferência: cada tecla recomeça a espera.
  const aoDigitar = (texto: string) => {
    setPerfil(texto)
    window.clearTimeout(espera.current)
    setConferindo(texto !== '')
    espera.current = window.setTimeout(() => setConferindo(false), 900)
  }

  const situacao = perfil === '' ? '' : conferindo ? 'Conferindo o formato' : valido ? 'Formato válido' : 'Use só letras, números e hífen'

  return (
    <div className={coluna}>
      <InputGroup.Root label="LinkedIn" description={situacao || 'O endereço do seu perfil público.'}>
        <InputGroup.Addon>linkedin.com/in/</InputGroup.Addon>
        <InputGroup.Input value={perfil} onChange={(evento) => aoDigitar(evento.target.value)} placeholder="perfil" aria-busy={conferindo || undefined} />
        <InputGroup.Addon>
          {conferindo ? <Spinner size={16} /> : valido && <Icon icon={TickCircle} size={16} className="text-ds-sucesso-texto" />}
        </InputGroup.Addon>
        <span role="status" className="sr-only">
          {situacao}
        </span>
      </InputGroup.Root>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'input-group',
  titulo: 'InputGroup',
  descricao: 'Input com ícone, texto fixo, tecla de atalho ou botão dentro da mesma caixa.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela'],
  principal: {
    Preview: CampoDaVaga,
    codigo: `
<InputGroup.Root label="Link da vaga" description="Do LinkedIn, da Gupy ou do site da empresa.">
  <InputGroup.Addon>
    <Icon icon={Link21} size={16} />
  </InputGroup.Addon>
  <InputGroup.Input type="url" value={link} onChange={(evento) => setLink(evento.target.value)} placeholder="https://" />
  <InputGroup.Button variant="tint" onClick={colar}>Colar</InputGroup.Button>
</InputGroup.Root>
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[240px]">
      <InputGroup.Root>
        <InputGroup.Addon>linkedin.com/in/</InputGroup.Addon>
        <InputGroup.Input aria-label="Perfil do LinkedIn" placeholder="perfil" />
      </InputGroup.Root>
    </div>
  ),
  instalacao: {
    principal: `import { InputGroup } from '@/ds'`,
    granular: `import { InputGroup } from '@/ds/components/InputGroup'`,
  },
  uso: `
import { InputGroup } from '@/ds'

export function CampoDoLinkedin() {
  return (
    <InputGroup.Root label="LinkedIn">
      <InputGroup.Addon>linkedin.com/in/</InputGroup.Addon>
      <InputGroup.Input name="linkedin" placeholder="perfil" />
    </InputGroup.Root>
  )
}
`,
  quandoUsar: [
    'Para um prefixo ou sufixo fixo que faz parte do valor: "linkedin.com/in/", "R$", "/mês".',
    'Para uma ação que age sobre o próprio campo: colar, limpar, copiar.',
    'Para mostrar o atalho de teclado ou o estado de uma conferência dentro do campo.',
  ],
  quandoNaoUsar: [
    'Para um campo só com rótulo, ou com um ícone decorativo: o Input com leftIcon resolve.',
    'Para a ação principal do formulário: ela é um Button ao lado ou embaixo, fora da caixa.',
    'Para dado que fica oculto, como CPF: use SensitiveInput, que já traz o botão de mostrar.',
  ],
  exemplos: [
    {
      titulo: 'Addon de ícone',
      descricao: 'O ícone é decorativo: o nome do campo continua vindo do rótulo.',
      codigo: `
<InputGroup.Root label="E-mail">
  <InputGroup.Addon>
    <Icon icon={Sms} size={16} />
  </InputGroup.Addon>
  <InputGroup.Input type="email" placeholder="nome@exemplo.com" />
</InputGroup.Root>
`,
      Preview: () => (
        <div className={coluna}>
          <InputGroup.Root label="E-mail">
            <InputGroup.Addon>
              <Icon icon={Sms} size={16} />
            </InputGroup.Addon>
            <InputGroup.Input type="email" placeholder="nome@exemplo.com" />
          </InputGroup.Root>
        </div>
      ),
    },
    {
      titulo: 'Addon de texto',
      descricao: 'O texto fixo encosta no valor digitado, e os dois se leem como um endereço só.',
      codigo: `
<InputGroup.Root label="LinkedIn">
  <InputGroup.Addon>linkedin.com/in/</InputGroup.Addon>
  <InputGroup.Input placeholder="perfil" />
</InputGroup.Root>
`,
      Preview: () => (
        <div className={coluna}>
          <InputGroup.Root label="LinkedIn">
            <InputGroup.Addon>linkedin.com/in/</InputGroup.Addon>
            <InputGroup.Input placeholder="perfil" />
          </InputGroup.Root>
        </div>
      ),
    },
    {
      titulo: 'Botão',
      descricao: 'Colar lê a área de transferência quando o navegador permite. Se a permissão for negada, a descrição explica o atalho.',
      codigo: `
const colar = async () => {
  try {
    setLink(await navigator.clipboard.readText())
  } catch {
    setAviso('O navegador não liberou a área de transferência. Cole com Ctrl+V ou ⌘V.')
  }
}

<InputGroup.Root label="Link da vaga" description={aviso || 'Do LinkedIn, da Gupy ou do site da empresa.'}>
  <InputGroup.Addon>
    <Icon icon={Link21} size={16} />
  </InputGroup.Addon>
  <InputGroup.Input type="url" value={link} onChange={(evento) => setLink(evento.target.value)} placeholder="https://" />
  <InputGroup.Button variant="tint" onClick={colar}>Colar</InputGroup.Button>
</InputGroup.Root>
`,
      Preview: CampoDaVaga,
    },
    {
      titulo: 'Botão com tooltip',
      descricao: 'Botão só de ícone precisa de aria-label. O Tooltip repete a ação para quem usa o mouse.',
      codigo: `
<InputGroup.Root label="Link da vaga">
  <InputGroup.Input type="url" value={link} onChange={(evento) => setLink(evento.target.value)} />
  <Tooltip content="Limpar o link">
    <InputGroup.Button icon={CloseCircle} aria-label="Limpar o link" disabled={link === ''} onClick={limpar} />
  </Tooltip>
</InputGroup.Root>
`,
      Preview: ComBotaoDeTooltip,
    },
    {
      titulo: 'Kbd',
      descricao: 'A tecla mostrada funciona: aperte / com o foco fora de um campo para ir à busca.',
      codigo: `
<InputGroup.Root>
  <InputGroup.Addon>
    <Icon icon={SearchNormal1} size={16} />
  </InputGroup.Addon>
  <InputGroup.Input type="search" aria-label="Buscar nas suas análises" aria-keyshortcuts="/" placeholder="Buscar por cargo ou empresa" />
  <InputGroup.Addon>
    <Kbd size="sm">/</Kbd>
  </InputGroup.Addon>
</InputGroup.Root>
`,
      Preview: ComKbd,
    },
    {
      titulo: 'Carregando',
      descricao: 'O indicador ocupa um Addon no fim da caixa enquanto o valor é conferido. Digite para ver.',
      codigo: `
<InputGroup.Root label="LinkedIn" description={situacao}>
  <InputGroup.Addon>linkedin.com/in/</InputGroup.Addon>
  <InputGroup.Input value={perfil} onChange={(evento) => aoDigitar(evento.target.value)} aria-busy={conferindo} />
  <InputGroup.Addon>
    {conferindo ? <Spinner size={16} /> : valido && <Icon icon={TickCircle} size={16} />}
  </InputGroup.Addon>
</InputGroup.Root>
`,
      Preview: Carregando,
    },
    {
      titulo: 'Sufixo inline',
      descricao: 'O Suffix anda colado no texto: o input tem sempre a largura do que foi digitado.',
      codigo: `
<InputGroup.Root label="Pretensão salarial" optional>
  <InputGroup.Addon>R$</InputGroup.Addon>
  <InputGroup.Input inputMode="numeric" defaultValue="8.000" placeholder="0" />
  <InputGroup.Suffix>/mês</InputGroup.Suffix>
</InputGroup.Root>
`,
      Preview: () => (
        <div className={coluna}>
          <InputGroup.Root label="Pretensão salarial" optional>
            <InputGroup.Addon>R$</InputGroup.Addon>
            <InputGroup.Input inputMode="numeric" defaultValue="8.000" placeholder="0" />
            <InputGroup.Suffix>/mês</InputGroup.Suffix>
          </InputGroup.Root>
        </div>
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'O size vai no Root, e as peças de dentro acompanham.',
      codigo: `
<InputGroup.Root size="xs">…</InputGroup.Root>
<InputGroup.Root size="sm">…</InputGroup.Root>
<InputGroup.Root size="base">…</InputGroup.Root>
<InputGroup.Root size="lg">…</InputGroup.Root>
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-12`}>
          {(['xs', 'sm', 'base', 'lg'] as const).map((tamanho) => (
            <InputGroup.Root key={tamanho} size={tamanho}>
              <InputGroup.Addon>
                <Icon icon={Link21} size={tamanho === 'lg' ? 20 : tamanho === 'base' ? 16 : 14} />
              </InputGroup.Addon>
              <InputGroup.Input aria-label={`Link da vaga, tamanho ${tamanho}`} placeholder={tamanho} />
              <InputGroup.Button icon={ClipboardText} variant="tint">
                Colar
              </InputGroup.Button>
            </InputGroup.Root>
          ))}
        </div>
      ),
    },
    {
      titulo: 'Estados',
      descricao: 'Erro e desabilitado valem para a caixa inteira: as peças e o botão acompanham.',
      codigo: `
<InputGroup.Root label="LinkedIn" error="Use só o final do endereço, sem espaços.">
  <InputGroup.Addon>linkedin.com/in/</InputGroup.Addon>
  <InputGroup.Input defaultValue="camila ribeiro" />
</InputGroup.Root>

<InputGroup.Root label="Link da vaga" disabled>
  <InputGroup.Addon>
    <Icon icon={Link21} size={16} />
  </InputGroup.Addon>
  <InputGroup.Input defaultValue="https://www.linkedin.com/jobs/view/123" />
  <InputGroup.Button variant="tint">Colar</InputGroup.Button>
</InputGroup.Root>
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-16`}>
          <InputGroup.Root label="LinkedIn" error="Use só o final do endereço, sem espaços.">
            <InputGroup.Addon>linkedin.com/in/</InputGroup.Addon>
            <InputGroup.Input defaultValue="camila ribeiro" />
          </InputGroup.Root>
          <InputGroup.Root label="Link da vaga" disabled>
            <InputGroup.Addon>
              <Icon icon={Link21} size={16} />
            </InputGroup.Addon>
            <InputGroup.Input defaultValue="https://www.linkedin.com/jobs/view/123" />
            <InputGroup.Button variant="tint">Colar</InputGroup.Button>
          </InputGroup.Root>
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Poucas peças',
      texto: 'Uma peça de cada lado costuma bastar. Com três ou mais, sobra pouco espaço para o texto no celular.',
    },
    {
      titulo: 'Ação do campo, não do formulário',
      texto: 'O botão de dentro mexe no valor do campo: cola, limpa, copia. Enviar e analisar ficam num Button fora da caixa.',
    },
    {
      titulo: 'Prefixo não entra no valor',
      texto: 'O texto do Addon e do Suffix é só visual. Ao enviar, junte o prefixo ao valor no seu código, se o destino precisar do endereço inteiro.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Passe label no Root, ponha o grupo dentro de um Field ou dê aria-label ao InputGroup.Input. O texto de um Addon não é rótulo.',
    },
    {
      titulo: 'Botões de ícone',
      texto: 'InputGroup.Button sem texto exige aria-label com a ação: "Limpar o link", e não "Fechar". Desabilitado, ele usa aria-disabled e continua no caminho do Tab.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'A descrição e o erro do Root são ligados ao input por aria-describedby, e o erro marca aria-invalid. A borda de erro vale para a caixa inteira.',
    },
    {
      titulo: 'Carregando',
      texto: 'O indicador é decorativo. Marque aria-busy no input e anuncie o resultado numa região com role="status".',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Vai ao input e depois a cada botão da caixa, na ordem da tela.'],
          ['Enter ou Espaço', 'No botão, executa a ação.'],
          ['Esc', 'Fecha a dica de um botão com Tooltip.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'InputGroup.Root',
      descricao: 'A caixa. Aceita as mesmas props de rótulo do Input e monta o Field quando recebe label.',
      props: [
        { nome: 'size', tipo: "'xs' | 'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Altura da caixa. As peças de dentro acompanham.' },
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo em cima da caixa.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo. Some enquanto houver erro.' },
        { nome: 'error', tipo: 'ReactNode | true | { message, match }', descricao: 'Erro do campo. Pinta a borda da caixa inteira.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Desabilita o input e os botões.' },
        { nome: 'required', tipo: 'boolean', padrao: 'false', descricao: 'Asterisco no rótulo e required no input.' },
        { nome: 'optional', tipo: 'boolean', padrao: 'false', descricao: 'Escreve "(opcional)" depois do rótulo.' },
        { nome: 'labelTooltip', tipo: 'ReactNode', descricao: 'Dica num botão de informação ao lado do rótulo.' },
        { nome: 'id', tipo: 'string', descricao: 'Id do input de dentro.' },
        { nome: 'boxClassName', tipo: 'string', descricao: 'Classes da caixa. className vai para o contêiner do campo.' },
      ],
    },
    {
      nome: 'InputGroup.Input',
      descricao: 'O input. Recebe id, descrição e estado de erro do Root.',
      props: [
        { nome: 'value', tipo: 'string', descricao: 'Valor controlado.' },
        { nome: 'defaultValue', tipo: 'string', descricao: 'Valor inicial, sem controle.' },
        { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos: type, onChange, placeholder, aria-label.' },
      ],
    },
    { nome: 'InputGroup.Addon', descricao: 'Peça decorativa: ícone, texto fixo, Kbd ou Spinner. Um texto puro encosta no input.', props: [] },
    { nome: 'InputGroup.Suffix', descricao: 'Texto fixo colado no valor digitado.', props: [] },
    {
      nome: 'InputGroup.Button',
      props: [
        { nome: 'variant', tipo: "'ghost' | 'tint' | 'primary'", padrao: "'ghost'", descricao: 'Peso visual do botão dentro da caixa.' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto. Sem texto, o botão fica quadrado e exige aria-label.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Troca o ícone pelo indicador e segura o clique.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia a ação com aria-disabled.' },
        { nome: '...button', tipo: 'ButtonHTMLAttributes', descricao: 'Aceita os atributos nativos, como onClick e aria-pressed.' },
      ],
    },
  ],
}
