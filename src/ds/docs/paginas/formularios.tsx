import { Building, Eye, EyeSlash, Global, House2, Link21, SearchNormal1, Sms, User } from 'iconsax-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from '../../components/Button'
import { CampoVaga, type VagaKind } from '../../components/CampoVaga'
import { Checkbox } from '../../components/Checkbox'
import { Dropzone, type DropzoneStatus } from '../../components/Dropzone'
import { Input } from '../../components/Input'
import { Radio, RadioGroup } from '../../components/Radio'
import { Select, type SelectOption } from '../../components/Select'
import { Slider } from '../../components/Slider'
import { Switch } from '../../components/Switch'
import { Textarea } from '../../components/Textarea'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc, PropDoc } from '../tipos'

const TAMANHOS = ['sm', 'md', 'lg'] as const

/* Classes que forçam, na documentação, o visual de estados que só existem ao interagir. */
const HOVER = 'border-ds-fg-subtle!'
const FOCO = 'border-ds-focus! outline-ds-focus/20!'
/* Campos com e sem mensagem lado a lado: alinhados pelo topo, os rótulos ficam na mesma linha. */
const TOPO = 'items-start!'
const ANEL = 'outline-2 outline-offset-2 outline-ds-focus'

/** Coluna estreita para os previews: campo de formulário não ocupa a largura toda da moldura. */
function Coluna({ largura = 360, children }: { largura?: number; children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-16" style={{ maxWidth: largura }}>
      {children}
    </div>
  )
}

function Acessibilidade({ children }: { children: ReactNode }) {
  return (
    <Secao titulo="Acessibilidade">
      <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">{children}</p>
    </Secao>
  )
}

const PROPS_DE_CAMPO: PropDoc[] = [
  { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo acima do campo, ligado ao controle.' },
  { nome: 'hint', tipo: 'ReactNode', descricao: 'Texto de apoio embaixo. Some enquanto houver erro.' },
  { nome: 'error', tipo: 'ReactNode | true', descricao: 'Mensagem de erro, ligada por aria-describedby. Com true, só marca o campo como inválido.' },
]

/* ------------------------------------------------------------------ Input */

function PaginaInput() {
  const [email, setEmail] = useState('')
  const [tocado, setTocado] = useState(false)
  const [visivel, setVisivel] = useState(false)
  const invalido = tocado && email !== '' && !/^\S+@\S+\.\S+$/.test(email)

  return (
    <>
      <Exemplo
        codigo={`
import { Input } from '@/ds/components/Input'

const [email, setEmail] = useState('')

<Input
  label="E-mail"
  type="email"
  leftIcon={Sms}
  placeholder="voce@exemplo.com"
  hint="É para lá que enviamos o currículo ajustado."
  error={invalido && 'Esse e-mail parece incompleto.'}
  value={email}
  onChange={(evento) => setEmail(evento.target.value)}
/>
`}
      >
        <Coluna>
          <Input
            label="E-mail"
            type="email"
            leftIcon={Sms}
            placeholder="voce@exemplo.com"
            hint="É para lá que enviamos o currículo ajustado."
            error={invalido && 'Esse e-mail parece incompleto.'}
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
            onBlur={() => setTocado(true)}
          />
        </Coluna>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O ícone da esquerda é decorativo. O sufixo aceita um texto curto, como uma unidade, ou uma ação.">
        <Variantes colunas={2}>
          <Variante className={TOPO} rotulo="simples">
            <Input label="Cargo desejado" placeholder="Product Designer" />
          </Variante>
          <Variante className={TOPO} rotulo="leftIcon">
            <Input label="Buscar palavra-chave" leftIcon={SearchNormal1} placeholder="Figma, pesquisa, métricas" />
          </Variante>
          <Variante className={TOPO} rotulo="suffix (texto)">
            <Input label="Aderência mínima" defaultValue="80" inputMode="numeric" suffix="%" />
          </Variante>
          <Variante className={TOPO} rotulo="suffix (ação)">
            <Input
              label="Senha"
              type={visivel ? 'text' : 'password'}
              defaultValue="sobmedida"
              suffix={
                <Button
                  variant="ghost"
                  size="sm"
                  iconOnly={visivel ? EyeSlash : Eye}
                  aria-label={visivel ? 'Esconder senha' : 'Mostrar senha'}
                  aria-pressed={visivel}
                  className="-mr-8"
                  onClick={() => setVisivel(!visivel)}
                />
              }
            />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos" descricao="Alturas de 32, 40 e 48px, as mesmas dos botões, para alinhar campo e ação na mesma linha.">
        <Exemplo
          codigo={`
<Input size="sm" leftIcon={User} placeholder="Pequeno" aria-label="Nome" />
<Input size="md" leftIcon={User} placeholder="Médio" aria-label="Nome" />
<Input size="lg" leftIcon={User} placeholder="Grande" aria-label="Nome" />
`}
        >
          <Coluna>
            {TAMANHOS.map((tamanho) => (
              <Input
                key={tamanho}
                size={tamanho}
                leftIcon={User}
                placeholder={{ sm: 'Pequeno', md: 'Médio', lg: 'Grande' }[tamanho]}
                aria-label={`Nome, tamanho ${tamanho}`}
              />
            ))}
          </Coluna>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante className={TOPO} rotulo="default">
            <Input label="LinkedIn" leftIcon={Link21} placeholder="linkedin.com/in/voce" />
          </Variante>
          <Variante className={TOPO} rotulo="hover">
            <Input label="LinkedIn" leftIcon={Link21} placeholder="linkedin.com/in/voce" boxClassName={HOVER} />
          </Variante>
          <Variante className={TOPO} rotulo="focus">
            <Input label="LinkedIn" leftIcon={Link21} placeholder="linkedin.com/in/voce" boxClassName={FOCO} />
          </Variante>
          <Variante className={TOPO} rotulo="preenchido">
            <Input label="LinkedIn" leftIcon={Link21} defaultValue="linkedin.com/in/marina-costa" />
          </Variante>
          <Variante className={TOPO} rotulo="disabled">
            <Input label="LinkedIn" leftIcon={Link21} defaultValue="linkedin.com/in/marina-costa" disabled />
          </Variante>
          <Variante className={TOPO} rotulo="readOnly">
            <Input label="LinkedIn" leftIcon={Link21} defaultValue="linkedin.com/in/marina-costa" readOnly />
          </Variante>
          <Variante className={TOPO} rotulo="error">
            <Input label="LinkedIn" leftIcon={Link21} defaultValue="linkedin/marina" error="Use o endereço completo do perfil." />
          </Variante>
          <Variante className={TOPO} rotulo="loading">
            <Input label="LinkedIn" leftIcon={Link21} defaultValue="linkedin.com/in/marina-costa" loading />
          </Variante>
          <Variante className={TOPO} rotulo="hint">
            <Input label="LinkedIn" leftIcon={Link21} placeholder="linkedin.com/in/voce" hint="Opcional, mas ajuda na análise." />
          </Variante>
        </Variantes>
      </Secao>

      <Acessibilidade>
        O rótulo é um label de verdade, ligado ao input. Dica e erro entram em aria-describedby, e o erro também marca aria-invalid. Sem
        rótulo visível, passe aria-label. Clicar no ícone ou na folga da caixa leva o foco ao campo.
      </Acessibilidade>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 32, 40 ou 48px.' },
            ...PROPS_DE_CAMPO,
            { nome: 'leftIcon', tipo: 'Icon', descricao: 'Ícone iconsax decorativo à esquerda.' },
            { nome: 'suffix', tipo: 'ReactNode', descricao: 'Texto curto ou ação à direita.' },
            { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o indicador à direita e marca aria-busy.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo e o tira da ordem de tabulação.' },
            { nome: 'readOnly', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o valor sem permitir edição. Continua focável e copiável.' },
            { nome: 'boxClassName', tipo: 'string', descricao: 'Classes da caixa com a borda. className vai para o contêiner do campo.' },
            { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos de input: value, onChange, type, placeholder…' },
          ]}
        />
      </Secao>
    </>
  )
}

/* --------------------------------------------------------------- Textarea */

function PaginaTextarea() {
  const [resumo, setResumo] = useState('Designer de produto com 6 anos de experiência em fintechs.')

  return (
    <>
      <Exemplo
        codigo={`
import { Textarea } from '@/ds/components/Textarea'

const [resumo, setResumo] = useState('')

<Textarea
  label="Resumo profissional"
  hint="Duas ou três frases. O assistente ajusta o tom depois."
  value={resumo}
  onChange={(evento) => setResumo(evento.target.value)}
  maxLength={280}
  showCount
  autoGrow
/>
`}
      >
        <Coluna largura={440}>
          <Textarea
            label="Resumo profissional"
            hint="Duas ou três frases. O assistente ajusta o tom depois."
            value={resumo}
            onChange={(evento) => setResumo(evento.target.value)}
            maxLength={280}
            showCount
            autoGrow
          />
        </Coluna>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Com autoGrow o campo cresce com o texto, até maxRows. Sem ele, a pessoa redimensiona pela alça.">
        <Variantes colunas={2}>
          <Variante className={TOPO} rotulo="simples">
            <Textarea label="Pedido ao assistente" placeholder="Deixe o resumo mais direto" />
          </Variante>
          <Variante className={TOPO} rotulo="showCount">
            <Textarea label="Pedido ao assistente" defaultValue="Deixe o resumo mais direto" showCount />
          </Variante>
          <Variante className={TOPO} rotulo="showCount + maxLength">
            <Textarea label="Pedido ao assistente" defaultValue="Deixe o resumo mais direto" maxLength={120} showCount />
          </Variante>
          <Variante className={TOPO} rotulo="autoGrow, maxRows 4">
            <Textarea
              label="Pedido ao assistente"
              defaultValue={'Deixe o resumo mais direto.\nTroque "responsável por" por verbos de ação.'}
              rows={1}
              maxRows={4}
              autoGrow
            />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Textarea size="sm" rows={2} placeholder="Pequeno" aria-label="Observação" />
<Textarea size="md" rows={2} placeholder="Médio" aria-label="Observação" />
<Textarea size="lg" rows={2} placeholder="Grande" aria-label="Observação" />
`}
        >
          <Coluna>
            {TAMANHOS.map((tamanho) => (
              <Textarea
                key={tamanho}
                size={tamanho}
                rows={2}
                placeholder={{ sm: 'Pequeno', md: 'Médio', lg: 'Grande' }[tamanho]}
                aria-label={`Observação, tamanho ${tamanho}`}
              />
            ))}
          </Coluna>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante className={TOPO} rotulo="default">
            <Textarea label="Experiência" rows={2} placeholder="Conte o que você fez" />
          </Variante>
          <Variante className={TOPO} rotulo="hover">
            <Textarea label="Experiência" rows={2} placeholder="Conte o que você fez" boxClassName={HOVER} />
          </Variante>
          <Variante className={TOPO} rotulo="focus">
            <Textarea label="Experiência" rows={2} placeholder="Conte o que você fez" boxClassName={FOCO} />
          </Variante>
          <Variante className={TOPO} rotulo="disabled">
            <Textarea label="Experiência" rows={2} defaultValue="Liderei o redesenho do onboarding." disabled />
          </Variante>
          <Variante className={TOPO} rotulo="readOnly">
            <Textarea label="Experiência" rows={2} defaultValue="Liderei o redesenho do onboarding." readOnly />
          </Variante>
          <Variante className={TOPO} rotulo="error">
            <Textarea label="Experiência" rows={2} defaultValue="Fiz coisas." error="Descreva ao menos um resultado." />
          </Variante>
          <Variante className={TOPO} rotulo="loading">
            <Textarea label="Experiência" rows={2} defaultValue="Liderei o redesenho do onboarding." loading />
          </Variante>
        </Variantes>
      </Secao>

      <Acessibilidade>
        Mesmas ligações do Input: label, aria-describedby para dica e erro, aria-invalid. O contador é decorativo para leitores de tela,
        porque o limite já é imposto pelo maxLength nativo.
      </Acessibilidade>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Tamanho do texto e da folga interna.' },
            ...PROPS_DE_CAMPO,
            { nome: 'value', tipo: 'string', descricao: 'Valor controlado.' },
            { nome: 'defaultValue', tipo: 'string', padrao: "''", descricao: 'Valor inicial, não controlado.' },
            { nome: 'rows', tipo: 'number', padrao: '3', descricao: 'Altura inicial, em linhas.' },
            { nome: 'showCount', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o contador. Com maxLength, vira "usados / limite".' },
            { nome: 'autoGrow', tipo: 'boolean', padrao: 'false', descricao: 'Cresce com o texto em vez de rolar por dentro.' },
            { nome: 'maxRows', tipo: 'number', descricao: 'Teto do crescimento automático, em linhas.' },
            { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o indicador no canto e marca aria-busy.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo.' },
            { nome: 'readOnly', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o valor sem permitir edição.' },
            { nome: 'boxClassName', tipo: 'string', descricao: 'Classes da caixa com a borda. className vai para o contêiner do campo.' },
            { nome: '...textarea', tipo: 'TextareaHTMLAttributes', descricao: 'Aceita os atributos nativos de textarea.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ------------------------------------------------------------- Campo vaga */

const TEXTO_DA_VAGA =
  'Product Designer Pleno. Buscamos alguém com experiência em design system, pesquisa com usuários e prototipação em Figma para evoluir nosso app de investimentos.'

function PaginaCampoVaga() {
  const [vaga, setVaga] = useState('')
  const [tipo, setTipo] = useState<VagaKind | null>(null)
  const [lendo, setLendo] = useState(false)
  const espera = useRef(0)

  useEffect(() => () => window.clearTimeout(espera.current), [])

  const analisar = () => {
    setLendo(true)
    espera.current = window.setTimeout(() => setLendo(false), 2200)
  }

  return (
    <>
      <Exemplo
        codigo={`
import { CampoVaga, type VagaKind } from '@/ds/components/CampoVaga'

const [vaga, setVaga] = useState('')
const [tipo, setTipo] = useState<VagaKind | null>(null)

<CampoVaga
  value={vaga}
  onValueChange={(valor, detectado) => {
    setVaga(valor)
    setTipo(detectado)
  }}
  loading={lendo}
/>
<Button disabled={!tipo} loading={lendo} onClick={analisar}>Analisar vaga</Button>
`}
      >
        <Coluna largura={520}>
          <CampoVaga
            value={vaga}
            onValueChange={(valor, detectado) => {
              setVaga(valor)
              setTipo(detectado)
            }}
            loading={lendo}
            hint="Digite um endereço ou um parágrafo e veja o selo trocar."
          />
          <div className="flex flex-wrap items-center gap-8">
            <Button disabled={!tipo} loading={lendo} onClick={analisar}>
              Analisar vaga
            </Button>
            <Button variant="tertiary" size="md" disabled={lendo} onClick={() => (setVaga('gupy.io/vagas/product-designer-pleno'), setTipo('link'))}>
              Exemplo de link
            </Button>
            <Button variant="tertiary" size="md" disabled={lendo} onClick={() => (setVaga(TEXTO_DA_VAGA), setTipo('text'))}>
              Exemplo de texto
            </Button>
          </div>
        </Coluna>
      </Exemplo>

      <Secao
        titulo="Variantes"
        descricao="O campo decide sozinho: um endereço sem espaços recebe o selo LINK, qualquer outra coisa recebe TEXTO. Selo e contador ficam em mono, e o contador só aparece no texto."
      >
        <Variantes colunas={2}>
          <Variante className={TOPO} rotulo="link">
            <CampoVaga defaultValue="https://gupy.io/vagas/product-designer-pleno" />
          </Variante>
          <Variante className={TOPO} rotulo="text">
            <CampoVaga defaultValue={TEXTO_DA_VAGA} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="No carregamento, um feixe fino com o espectro varre o campo de um lado ao outro. Com movimento reduzido, o divisor do rodapé acende no lugar.">
        <Variantes colunas={2}>
          <Variante className={TOPO} rotulo="vazio">
            <CampoVaga />
          </Variante>
          <Variante className={TOPO} rotulo="focus">
            <CampoVaga boxClassName={FOCO} />
          </Variante>
          <Variante className={TOPO} rotulo="preenchido">
            <CampoVaga defaultValue="gupy.io/vagas/product-designer-pleno" />
          </Variante>
          <Variante className={TOPO} rotulo="error">
            <CampoVaga defaultValue="https://gupy" error="Esse link parece incompleto. Confira o endereço ou cole o texto da vaga." />
          </Variante>
          <Variante className={TOPO} rotulo="loading">
            <CampoVaga defaultValue="https://gupy.io/vagas/product-designer-pleno" loading />
          </Variante>
          <Variante className={TOPO} rotulo="disabled">
            <CampoVaga defaultValue="https://gupy.io/vagas/product-designer-pleno" disabled />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Colar" descricao="O botão Colar lê a área de transferência. Se o navegador negar a permissão, nada de alerta: o foco vai para o campo e o atalho de teclado resolve.">
        <Exemplo
          codigo={`
<CampoVaga
  label="Vaga"
  hint="Copie o link do anúncio e toque em Colar."
  maxLength={4000}
/>
`}
        >
          <Coluna largura={520}>
            <CampoVaga label="Vaga" hint="Copie o link do anúncio e toque em Colar." maxLength={4000} />
          </Coluna>
        </Exemplo>
      </Secao>

      <Acessibilidade>
        O selo fica numa região de status, então a troca entre Link e Texto e o aviso "Lendo a vaga…" são anunciados. Um link incompleto
        só é acusado quando o campo perde o foco, para não interromper quem ainda está digitando.
      </Acessibilidade>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'value', tipo: 'string', descricao: 'Valor controlado.' },
            { nome: 'defaultValue', tipo: 'string', padrao: "''", descricao: 'Valor inicial, não controlado.' },
            { nome: 'onValueChange', tipo: "(value: string, kind: 'link' | 'text' | null) => void", descricao: 'Recebe o valor e o tipo detectado. null quando vazio.' },
            { nome: 'label', tipo: 'ReactNode', padrao: "'Vaga'", descricao: 'Rótulo do campo.' },
            { nome: 'hint', tipo: 'ReactNode', descricao: 'Texto de apoio embaixo.' },
            { nome: 'error', tipo: 'ReactNode | true', descricao: 'Erro vindo de fora, como vaga fora do ar. Link incompleto o campo acusa sozinho.' },
            { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Trava a edição, mostra "Lendo a vaga…" e passa o feixe de leitura sobre o campo.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo e os botões.' },
            { nome: 'required', tipo: 'boolean', descricao: 'Marca o campo como obrigatório.' },
            { nome: 'placeholder', tipo: 'string', padrao: "'Cole o link ou o texto da vaga'", descricao: 'Texto do campo vazio.' },
            { nome: 'maxLength', tipo: 'number', padrao: '8000', descricao: 'Limite de caracteres. O que passar disso ao colar é cortado.' },
            { nome: 'rows', tipo: 'number', padrao: '3', descricao: 'Altura mínima, em linhas. O campo cresce até 240px.' },
            { nome: 'name', tipo: 'string', descricao: 'Nome enviado no formulário.' },
            { nome: 'boxClassName', tipo: 'string', descricao: 'Classes da caixa com a borda.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* --------------------------------------------------------------- Dropzone */

const CURRICULO = { name: 'curriculo-marina-costa.pdf', size: 248_000 }

function PaginaDropzone() {
  const [estado, setEstado] = useState<DropzoneStatus>('idle')
  const [arquivo, setArquivo] = useState<{ name: string; size: number } | null>(null)
  const [progresso, setProgresso] = useState(0)
  const relogio = useRef(0)

  useEffect(() => () => window.clearInterval(relogio.current), [])

  const enviar = (novo: { name: string; size: number }) => {
    window.clearInterval(relogio.current)
    setArquivo(novo)
    setProgresso(0)
    setEstado('uploading')
    relogio.current = window.setInterval(() => {
      setProgresso((atual) => {
        if (atual < 100) return Math.min(100, atual + 12)
        window.clearInterval(relogio.current)
        setEstado('success')
        return atual
      })
    }, 220)
  }

  const remover = () => {
    window.clearInterval(relogio.current)
    setArquivo(null)
    setEstado('idle')
  }

  return (
    <>
      <Exemplo
        codigo={`
import { Dropzone, type DropzoneStatus } from '@/ds/components/Dropzone'

const [estado, setEstado] = useState<DropzoneStatus>('idle')

<Dropzone
  accept=".pdf,.docx"
  maxSize={5 * 1024 * 1024}
  status={estado}
  file={arquivo}
  progress={progresso}
  onFileSelect={enviar}
  onRemove={remover}
/>
`}
      >
        <Coluna largura={520}>
          <Dropzone
            accept=".pdf,.docx"
            maxSize={5 * 1024 * 1024}
            status={estado}
            file={arquivo}
            progress={progresso}
            onFileSelect={enviar}
            onRemove={remover}
          />
          <Button variant="tertiary" size="sm" className="self-start" disabled={estado === 'uploading'} onClick={() => enviar(CURRICULO)}>
            Simular um envio
          </Button>
        </Coluna>
      </Exemplo>

      <Secao
        titulo="Estados"
        descricao="A prop status controla o estado de fora. Com um arquivo sobre a área, a borda tracejada fecha em linha contínua e o ícone sobe 4px. No envio, a barra fina de progresso usa o espectro, e nome e tamanho do arquivo ficam em mono."
      >
        <Variantes colunas={2}>
          <Variante rotulo="idle">
            <Dropzone status="idle" accept=".pdf,.docx" maxSize={5 * 1024 * 1024} />
          </Variante>
          <Variante rotulo="dragging">
            <Dropzone status="dragging" accept=".pdf,.docx" maxSize={5 * 1024 * 1024} />
          </Variante>
          <Variante rotulo="uploading">
            <Dropzone status="uploading" file={CURRICULO} progress={42} />
          </Variante>
          <Variante rotulo="success">
            <Dropzone status="success" file={CURRICULO} />
          </Variante>
          <Variante rotulo="error">
            <Dropzone status="error" error="A conexão caiu no meio do envio." />
          </Variante>
          <Variante rotulo="disabled">
            <Dropzone disabled accept=".pdf,.docx" maxSize={5 * 1024 * 1024} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao
        titulo="Validação"
        descricao="Sem status, o componente anda sozinho: confere accept e maxSize, mostra o erro com a explicação e deixa tentar de novo."
      >
        <Exemplo
          codigo={`
<Dropzone
  accept=".pdf"
  maxSize={200 * 1024}
  hint="Só PDF, até 200 KB. Envie outro formato para ver o erro."
/>
`}
        >
          <Coluna largura={520}>
            <Dropzone accept=".pdf" maxSize={200 * 1024} hint="Só PDF, até 200 KB. Envie outro formato para ver o erro." />
          </Coluna>
        </Exemplo>
      </Secao>

      <Acessibilidade>
        Por baixo há um input de arquivo nativo: Tab chega nele, Enter ou Espaço abrem o seletor, e a dica de formatos é lida junto. O
        envio tem role progressbar, o erro tem role alert e o botão de remover diz o nome do arquivo.
      </Acessibilidade>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'status', tipo: "'idle' | 'dragging' | 'uploading' | 'success' | 'error'", descricao: 'Controla o estado de fora. Sem ela, vai de vazio a enviado sozinho.' },
            { nome: 'file', tipo: '{ name: string; size: number } | null', descricao: 'Arquivo mostrado em uploading e success. Sem ela, vale o último escolhido.' },
            { nome: 'progress', tipo: 'number', padrao: '0', descricao: 'Progresso do envio, de 0 a 100.' },
            { nome: 'error', tipo: 'ReactNode', descricao: 'Mensagem do estado de erro.' },
            { nome: 'accept', tipo: 'string', descricao: 'Tipos aceitos, como no input nativo: ".pdf,.docx".' },
            { nome: 'maxSize', tipo: 'number', descricao: 'Tamanho máximo, em bytes.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia clique, teclado e arraste.' },
            { nome: 'onFileSelect', tipo: '(file: File) => void', descricao: 'Chamado com o arquivo já validado.' },
            { nome: 'onRemove', tipo: '() => void', descricao: 'Remover o arquivo enviado ou cancelar o envio.' },
            { nome: 'onRetry', tipo: '() => void', descricao: 'Tentar de novo após erro de envio. Sem ela, o botão reabre o seletor.' },
            { nome: 'title', tipo: 'ReactNode', descricao: 'Chamada da área vazia.' },
            { nome: 'hint', tipo: 'ReactNode', descricao: 'Linha de apoio. Por padrão, sai de accept e maxSize.' },
            { nome: 'name', tipo: 'string', descricao: 'Nome do input de arquivo.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------------------------------------- Select */

const SENIORIDADES: SelectOption[] = [
  { value: 'estagio', label: 'Estágio' },
  { value: 'junior', label: 'Júnior' },
  { value: 'pleno', label: 'Pleno' },
  { value: 'senior', label: 'Sênior' },
  { value: 'especialista', label: 'Especialista' },
  { value: 'lideranca', label: 'Liderança', disabled: true },
]

const MODELOS: SelectOption[] = [
  { value: 'remoto', label: 'Remoto', description: 'De qualquer lugar do país', icon: Global },
  { value: 'hibrido', label: 'Híbrido', description: 'Alguns dias no escritório', icon: House2 },
  { value: 'presencial', label: 'Presencial', description: 'Todos os dias no escritório', icon: Building },
]

function PaginaSelect() {
  const [senioridade, setSenioridade] = useState('pleno')

  return (
    <>
      <Exemplo
        codigo={`
import { Select } from '@/ds/components/Select'

const [senioridade, setSenioridade] = useState('pleno')

<Select
  label="Senioridade da vaga"
  options={[
    { value: 'junior', label: 'Júnior' },
    { value: 'pleno', label: 'Pleno' },
    { value: 'senior', label: 'Sênior' },
    { value: 'lideranca', label: 'Liderança', disabled: true },
  ]}
  value={senioridade}
  onValueChange={setSenioridade}
/>
`}
      >
        <Coluna largura={320}>
          <Select
            label="Senioridade da vaga"
            hint="Abra e digite uma letra para pular até a opção."
            options={SENIORIDADES}
            value={senioridade}
            onValueChange={setSenioridade}
          />
        </Coluna>
      </Exemplo>

      <Secao titulo="Variantes" descricao="As opções podem levar ícone e uma linha de apoio. No botão fechado aparece só o ícone e o rótulo.">
        <Variantes colunas={2}>
          <Variante className={TOPO} rotulo="placeholder">
            <Select label="Senioridade" options={SENIORIDADES} placeholder="Escolha um nível" />
          </Variante>
          <Variante className={TOPO} rotulo="icon + description">
            <Select label="Modelo de trabalho" options={MODELOS} defaultValue="hibrido" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Select size="sm" options={opcoes} defaultValue="pleno" aria-label="Senioridade" />
<Select size="md" options={opcoes} defaultValue="pleno" aria-label="Senioridade" />
<Select size="lg" options={opcoes} defaultValue="pleno" aria-label="Senioridade" />
`}
        >
          <Coluna largura={320}>
            {TAMANHOS.map((tamanho) => (
              <Select key={tamanho} size={tamanho} options={SENIORIDADES} defaultValue="pleno" aria-label={`Senioridade, tamanho ${tamanho}`} />
            ))}
          </Coluna>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="Na lista, a opção Liderança está desabilitada e a escolhida leva a marca que se desenha ao abrir.">
        <Variantes colunas={3}>
          <Variante className={TOPO} rotulo="default">
            <Select label="Senioridade" options={SENIORIDADES} defaultValue="pleno" />
          </Variante>
          <Variante className={TOPO} rotulo="hover">
            <Select label="Senioridade" options={SENIORIDADES} defaultValue="pleno" boxClassName={HOVER} />
          </Variante>
          <Variante className={TOPO} rotulo="focus">
            <Select label="Senioridade" options={SENIORIDADES} defaultValue="pleno" boxClassName={FOCO} />
          </Variante>
          <Variante className={TOPO} rotulo="placeholder">
            <Select label="Senioridade" options={SENIORIDADES} />
          </Variante>
          <Variante className={TOPO} rotulo="disabled">
            <Select label="Senioridade" options={SENIORIDADES} defaultValue="pleno" disabled />
          </Variante>
          <Variante className={TOPO} rotulo="error">
            <Select label="Senioridade" options={SENIORIDADES} error="Escolha o nível da vaga." />
          </Variante>
        </Variantes>
      </Secao>

      <Acessibilidade>
        O botão é um combobox que controla uma listbox. O foco nunca sai dele: setas andam pelas opções, Home e End vão às pontas, Enter
        ou Espaço escolhem, Esc e Tab fecham, e digitar procura pelo começo do rótulo, ignorando acentos. Opções desabilitadas são
        puladas.
      </Acessibilidade>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'options', tipo: 'SelectOption[]', obrigatoria: true, descricao: 'Lista de opções: value, label e, se quiser, description, icon e disabled.' },
            { nome: 'value', tipo: 'string', descricao: 'Valor controlado.' },
            { nome: 'defaultValue', tipo: 'string', descricao: 'Valor inicial, não controlado.' },
            { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado ao escolher uma opção.' },
            { nome: 'open', tipo: 'boolean', descricao: 'Abre e fecha a lista de fora.' },
            { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado quando a lista abre ou fecha.' },
            { nome: 'placeholder', tipo: 'string', padrao: "'Selecione'", descricao: 'Texto enquanto nada foi escolhido.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 32, 40 ou 48px.' },
            ...PROPS_DE_CAMPO,
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o botão.' },
            { nome: 'required', tipo: 'boolean', descricao: 'Marca o campo como obrigatório.' },
            { nome: 'name', tipo: 'string', descricao: 'Com name, o valor entra no envio do formulário.' },
            { nome: 'boxClassName', tipo: 'string', descricao: 'Classes do botão que abre a lista.' },
            { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível quando não há label.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* --------------------------------------------------------------- Checkbox */

const PALAVRAS = ['Design system', 'Pesquisa com usuários', 'Prototipação em Figma']

function PaginaCheckbox() {
  const [marcadas, setMarcadas] = useState<string[]>(['Design system'])
  const todas = marcadas.length === PALAVRAS.length

  return (
    <>
      <Exemplo
        codigo={`
import { Checkbox } from '@/ds/components/Checkbox'

const [marcadas, setMarcadas] = useState<string[]>(['Design system'])
const todas = marcadas.length === palavras.length

<Checkbox
  checked={todas}
  indeterminate={marcadas.length > 0 && !todas}
  onCheckedChange={(marcar) => setMarcadas(marcar ? palavras : [])}
>
  Incluir todas as palavras-chave
</Checkbox>
{palavras.map((palavra) => (
  <Checkbox key={palavra} checked={marcadas.includes(palavra)} onCheckedChange={() => alternar(palavra)}>
    {palavra}
  </Checkbox>
))}
`}
      >
        <div className="flex flex-col gap-12">
          <Checkbox
            checked={todas}
            indeterminate={marcadas.length > 0 && !todas}
            onCheckedChange={(marcar) => setMarcadas(marcar ? PALAVRAS : [])}
          >
            Incluir todas as palavras-chave
          </Checkbox>
          <div className="ds-costura" />
          {PALAVRAS.map((palavra) => (
            <Checkbox
              key={palavra}
              checked={marcadas.includes(palavra)}
              onCheckedChange={(marcar) => setMarcadas(marcar ? [...marcadas, palavra] : marcadas.filter((item) => item !== palavra))}
            >
              {palavra}
            </Checkbox>
          ))}
        </div>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={3}>
          <Variante rotulo="com rótulo">
            <Checkbox defaultChecked>Destacar palavras-chave</Checkbox>
          </Variante>
          <Variante rotulo="description">
            <Checkbox defaultChecked description="Avisamos quando a análise ficar pronta.">
              Receber por e-mail
            </Checkbox>
          </Variante>
          <Variante rotulo="só a caixa">
            <Checkbox aria-label="Selecionar currículo" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Checkbox size="sm" defaultChecked>Pequeno</Checkbox>
<Checkbox size="md" defaultChecked>Médio</Checkbox>
<Checkbox size="lg" defaultChecked>Grande</Checkbox>
`}
        >
          <div className="flex flex-wrap items-center justify-center gap-24">
            {TAMANHOS.map((tamanho) => (
              <Checkbox key={tamanho} size={tamanho} defaultChecked>
                {{ sm: 'Pequeno', md: 'Médio', lg: 'Grande' }[tamanho]}
              </Checkbox>
            ))}
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="A marca se desenha ao marcar. O estado indeterminado serve para o seletor de um grupo com parte dos itens marcada.">
        <Variantes colunas={4}>
          <Variante rotulo="default">
            <Checkbox>Manter formatação</Checkbox>
          </Variante>
          <Variante rotulo="checked">
            <Checkbox defaultChecked>Manter formatação</Checkbox>
          </Variante>
          <Variante rotulo="indeterminate">
            <Checkbox indeterminate>Manter formatação</Checkbox>
          </Variante>
          <Variante rotulo="focus-visible">
            <Checkbox boxClassName={ANEL}>Manter formatação</Checkbox>
          </Variante>
          <Variante rotulo="disabled">
            <Checkbox disabled>Manter formatação</Checkbox>
          </Variante>
          <Variante rotulo="disabled checked">
            <Checkbox disabled defaultChecked>
              Manter formatação
            </Checkbox>
          </Variante>
          <Variante rotulo="error">
            <Checkbox error="Aceite para continuar.">Li os termos de uso</Checkbox>
          </Variante>
          <Variante rotulo="hover">
            <Checkbox boxClassName="border-ds-fg-secondary!">Manter formatação</Checkbox>
          </Variante>
        </Variantes>
      </Secao>

      <Acessibilidade>
        O input nativo continua por baixo, invisível: Espaço alterna, o foco aparece na caixa desenhada e o valor entra no formulário. A
        área de toque passa de 32px em todos os tamanhos. Sem rótulo visível, passe aria-label.
      </Acessibilidade>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'checked', tipo: 'boolean', descricao: 'Estado controlado.' },
            { nome: 'defaultChecked', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, não controlado.' },
            { nome: 'onCheckedChange', tipo: '(checked: boolean) => void', descricao: 'Chamado ao marcar ou desmarcar.' },
            { nome: 'indeterminate', tipo: 'boolean', padrao: 'false', descricao: 'Estado misto. Tem precedência visual sobre checked.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Caixa de 16, 20 ou 24px.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Rótulo ao lado da caixa.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Linha de apoio embaixo do rótulo.' },
            { nome: 'error', tipo: 'ReactNode | true', descricao: 'Mensagem de erro. Com true, só pinta a borda.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia a caixa.' },
            { nome: 'boxClassName', tipo: 'string', descricao: 'Classes da caixa desenhada. className vai para o label.' },
            { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos de input: name, value, required…' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ------------------------------------------------------------------ Radio */

function PaginaRadio() {
  const [tom, setTom] = useState('equilibrado')

  return (
    <>
      <Exemplo
        codigo={`
import { Radio, RadioGroup } from '@/ds/components/Radio'

const [tom, setTom] = useState('equilibrado')

<RadioGroup label="Tom do ajuste" value={tom} onValueChange={setTom}>
  <Radio value="fiel" description="Só troca o necessário para a vaga.">Fiel ao original</Radio>
  <Radio value="equilibrado" description="Reescreve trechos e reordena seções.">Equilibrado</Radio>
  <Radio value="ousado" description="Reconstrói o currículo em torno da vaga.">Ousado</Radio>
</RadioGroup>
`}
      >
        <Coluna>
          <RadioGroup label="Tom do ajuste" value={tom} onValueChange={setTom}>
            <Radio value="fiel" description="Só troca o necessário para a vaga.">
              Fiel ao original
            </Radio>
            <Radio value="equilibrado" description="Reescreve trechos e reordena seções.">
              Equilibrado
            </Radio>
            <Radio value="ousado" description="Reconstrói o currículo em torno da vaga.">
              Ousado
            </Radio>
          </RadioGroup>
        </Coluna>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={2}>
          <Variante rotulo="vertical">
            <RadioGroup label="Formato do arquivo" defaultValue="pdf">
              <Radio value="pdf">PDF</Radio>
              <Radio value="docx">Word</Radio>
              <Radio value="txt">Texto simples</Radio>
            </RadioGroup>
          </Variante>
          <Variante rotulo="horizontal">
            <RadioGroup label="Formato do arquivo" defaultValue="pdf" orientation="horizontal">
              <Radio value="pdf">PDF</Radio>
              <Radio value="docx">Word</Radio>
              <Radio value="txt">Texto simples</Radio>
            </RadioGroup>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<RadioGroup size="sm" defaultValue="pdf" orientation="horizontal" aria-label="Formato">
  <Radio value="pdf">PDF</Radio>
  <Radio value="docx">Word</Radio>
</RadioGroup>
`}
        >
          <div className="flex flex-col gap-20">
            {TAMANHOS.map((tamanho) => (
              <RadioGroup key={tamanho} size={tamanho} defaultValue="pdf" orientation="horizontal" aria-label={`Formato, tamanho ${tamanho}`}>
                <Radio value="pdf">PDF</Radio>
                <Radio value="docx">Word</Radio>
                <Radio value="txt">Texto simples</Radio>
              </RadioGroup>
            ))}
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante rotulo="default">
            <RadioGroup aria-label="Idioma" defaultValue="pt">
              <Radio value="pt">Português</Radio>
              <Radio value="en">Inglês</Radio>
            </RadioGroup>
          </Variante>
          <Variante rotulo="focus-visible">
            <RadioGroup aria-label="Idioma" defaultValue="pt">
              <Radio value="pt" boxClassName={ANEL}>
                Português
              </Radio>
              <Radio value="en">Inglês</Radio>
            </RadioGroup>
          </Variante>
          <Variante rotulo="item disabled">
            <RadioGroup aria-label="Idioma" defaultValue="pt">
              <Radio value="pt">Português</Radio>
              <Radio value="en" disabled>
                Inglês
              </Radio>
            </RadioGroup>
          </Variante>
          <Variante rotulo="disabled">
            <RadioGroup aria-label="Idioma" defaultValue="pt" disabled>
              <Radio value="pt">Português</Radio>
              <Radio value="en">Inglês</Radio>
            </RadioGroup>
          </Variante>
          <Variante rotulo="error">
            <RadioGroup label="Idioma do currículo" error="Escolha um idioma.">
              <Radio value="pt">Português</Radio>
              <Radio value="en">Inglês</Radio>
            </RadioGroup>
          </Variante>
          <Variante rotulo="hint">
            <RadioGroup label="Idioma do currículo" hint="O mesmo idioma da vaga costuma render mais." defaultValue="en">
              <Radio value="pt">Português</Radio>
              <Radio value="en">Inglês</Radio>
            </RadioGroup>
          </Variante>
        </Variantes>
      </Secao>

      <Acessibilidade>
        O grupo tem role radiogroup com o rótulo ligado por aria-labelledby, e cada opção é um input de rádio nativo. Tab entra na opção
        marcada e as setas trocam a escolha. Sem rótulo visível no grupo, passe aria-label.
      </Acessibilidade>

      <Secao titulo="Props">
        <Props
          titulo="RadioGroup"
          linhas={[
            { nome: 'value', tipo: 'string', descricao: 'Valor controlado.' },
            { nome: 'defaultValue', tipo: 'string', descricao: 'Valor inicial, não controlado.' },
            { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado ao trocar a escolha.' },
            { nome: 'name', tipo: 'string', descricao: 'Nome enviado no formulário. Sem ele, o grupo gera um.' },
            ...PROPS_DE_CAMPO,
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Círculo de 16, 20 ou 24px, para todas as opções.' },
            { nome: 'orientation', tipo: "'vertical' | 'horizontal'", padrao: "'vertical'", descricao: 'Direção das opções.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o grupo inteiro.' },
            { nome: 'required', tipo: 'boolean', descricao: 'Marca o grupo como obrigatório.' },
            { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível quando não há label.' },
          ]}
        />
        <Props
          titulo="Radio"
          linhas={[
            { nome: 'value', tipo: 'string', obrigatoria: true, descricao: 'Valor da opção.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Rótulo ao lado do círculo.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Linha de apoio embaixo do rótulo.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia só esta opção.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Só vale fora de um RadioGroup.' },
            { nome: 'boxClassName', tipo: 'string', descricao: 'Classes do círculo desenhado. className vai para o label.' },
            { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos de input.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------------------------------------- Switch */

function PaginaSwitch() {
  const [destacar, setDestacar] = useState(true)
  const [avisar, setAvisar] = useState(false)
  const [salvando, setSalvando] = useState(false)
  const espera = useRef(0)

  useEffect(() => () => window.clearTimeout(espera.current), [])

  const trocarAviso = (novo: boolean) => {
    setSalvando(true)
    espera.current = window.setTimeout(() => {
      setAvisar(novo)
      setSalvando(false)
    }, 1200)
  }

  return (
    <>
      <Exemplo
        codigo={`
import { Switch } from '@/ds/components/Switch'

const [destacar, setDestacar] = useState(true)

<Switch
  checked={destacar}
  onCheckedChange={setDestacar}
  description="Marca no currículo os termos que a vaga pede."
>
  Destacar palavras-chave
</Switch>
<Switch checked={avisar} loading={salvando} onCheckedChange={trocarAviso}>
  Avisar quando a análise terminar
</Switch>
`}
      >
        <div className="flex flex-col gap-20">
          <Switch checked={destacar} onCheckedChange={setDestacar} description="Marca no currículo os termos que a vaga pede.">
            Destacar palavras-chave
          </Switch>
          <Switch checked={avisar} loading={salvando} onCheckedChange={trocarAviso} description="Salva no servidor antes de trocar.">
            Avisar quando a análise terminar
          </Switch>
        </div>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={3}>
          <Variante rotulo="com rótulo">
            <Switch defaultChecked>Modo compacto</Switch>
          </Variante>
          <Variante rotulo="description">
            <Switch defaultChecked description="Uma página, sem foto.">
              Modo compacto
            </Switch>
          </Variante>
          <Variante rotulo="só a chave">
            <Switch aria-label="Modo compacto" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Switch size="sm" defaultChecked>Pequeno</Switch>
<Switch size="md" defaultChecked>Médio</Switch>
<Switch size="lg" defaultChecked>Grande</Switch>
`}
        >
          <div className="flex flex-wrap items-center justify-center gap-24">
            {TAMANHOS.map((tamanho) => (
              <Switch key={tamanho} size={tamanho} defaultChecked>
                {{ sm: 'Pequeno', md: 'Médio', lg: 'Grande' }[tamanho]}
              </Switch>
            ))}
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="Ao pressionar, o miolo estica um pouco na direção do movimento. Em loading, a chave espera a confirmação antes de trocar.">
        <Variantes colunas={4}>
          <Variante rotulo="off">
            <Switch aria-label="Exemplo desligado" />
          </Variante>
          <Variante rotulo="on">
            <Switch aria-label="Exemplo ligado" defaultChecked />
          </Variante>
          <Variante rotulo="hover">
            <Switch aria-label="Exemplo com hover" defaultChecked boxClassName="bg-ds-brand-hover!" />
          </Variante>
          <Variante rotulo="focus-visible">
            <Switch aria-label="Exemplo com foco" defaultChecked boxClassName={ANEL} />
          </Variante>
          <Variante rotulo="disabled off">
            <Switch aria-label="Exemplo desabilitado" disabled />
          </Variante>
          <Variante rotulo="disabled on">
            <Switch aria-label="Exemplo desabilitado e ligado" disabled defaultChecked />
          </Variante>
          <Variante rotulo="loading off">
            <Switch aria-label="Exemplo carregando" loading />
          </Variante>
          <Variante rotulo="loading on">
            <Switch aria-label="Exemplo carregando e ligado" loading defaultChecked />
          </Variante>
        </Variantes>
      </Secao>

      <Acessibilidade>
        É um botão com role switch e aria-checked: Espaço e Enter alternam. O rótulo é um label ligado à chave, então clicar no texto
        também troca. Em loading a chave continua focável, com aria-busy. A área de toque passa de 32px mesmo no tamanho pequeno.
      </Acessibilidade>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'checked', tipo: 'boolean', descricao: 'Estado controlado.' },
            { nome: 'defaultChecked', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, não controlado.' },
            { nome: 'onCheckedChange', tipo: '(checked: boolean) => void', descricao: 'Chamado ao ligar ou desligar.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Trilho de 32x20, 40x24 ou 52x32px.' },
            { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Gira o indicador no miolo e segura o clique.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia a chave.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Rótulo ao lado da chave.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Linha de apoio embaixo do rótulo.' },
            { nome: 'name', tipo: 'string', descricao: 'Com name, o estado entra no envio do formulário.' },
            { nome: 'value', tipo: 'string', padrao: "'on'", descricao: 'Valor enviado quando ligada.' },
            { nome: 'boxClassName', tipo: 'string', descricao: 'Classes do trilho. className vai para o contêiner.' },
            { nome: '...button', tipo: 'ButtonHTMLAttributes', descricao: 'Aceita os atributos nativos de button.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------------------------------------- Slider */

const porcento = (valor: number) => `${valor}%`

function PaginaSlider() {
  const [aderencia, setAderencia] = useState(70)

  return (
    <>
      <Exemplo
        codigo={`
import { Slider } from '@/ds/components/Slider'

const [aderencia, setAderencia] = useState(70)

<Slider
  label="Aderência mínima"
  hint={\`Mostrar só vagas com \${aderencia}% ou mais.\`}
  value={aderencia}
  onValueChange={setAderencia}
  step={5}
  marks
  formatValue={(valor) => \`\${valor}%\`}
/>
`}
      >
        <Coluna largura={440}>
          <Slider
            label="Aderência mínima"
            hint={`Mostrar só vagas com ${aderencia}% ou mais.`}
            value={aderencia}
            onValueChange={setAderencia}
            step={5}
            marks
            formatValue={porcento}
          />
        </Coluna>
      </Exemplo>

      <Secao titulo="Variantes" descricao="As marcas formam uma régua com os números em mono: um traço por passo e, em réguas longas, um traço comprido com número a cada cinco.">
        <Variantes colunas={2}>
          <Variante rotulo="contínuo">
            <Slider aria-label="Aderência" defaultValue={40} formatValue={porcento} />
          </Variante>
          <Variante rotulo="marks">
            <Slider aria-label="Páginas" defaultValue={2} min={1} max={5} marks />
          </Variante>
          <Variante rotulo="marks com rótulo">
            <Slider
              aria-label="Tom do ajuste"
              defaultValue={1}
              min={0}
              max={2}
              marks={[
                { value: 0, label: 'Fiel' },
                { value: 1, label: 'Equilibrado' },
                { value: 2, label: 'Ousado' },
              ]}
              showValue="never"
            />
          </Variante>
          <Variante rotulo="showValue always" className="pt-28">
            <Slider aria-label="Aderência" defaultValue={60} step={5} marks formatValue={porcento} showValue="always" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Slider size="sm" defaultValue={30} aria-label="Aderência" />
<Slider size="md" defaultValue={50} aria-label="Aderência" />
<Slider size="lg" defaultValue={70} aria-label="Aderência" />
`}
        >
          <Coluna>
            {TAMANHOS.map((tamanho, indice) => (
              <Slider key={tamanho} size={tamanho} defaultValue={30 + indice * 20} aria-label={`Aderência, tamanho ${tamanho}`} />
            ))}
          </Coluna>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="O balão com o valor aparece ao arrastar e no foco por teclado.">
        <Variantes colunas={2}>
          <Variante rotulo="default">
            <Slider label="Aderência mínima" defaultValue={50} formatValue={porcento} />
          </Variante>
          <Variante rotulo="arrastando" className="pt-12">
            <Slider label="Aderência mínima" defaultValue={50} formatValue={porcento} showValue="always" boxClassName="scale-115" />
          </Variante>
          <Variante rotulo="focus-visible">
            <Slider label="Aderência mínima" defaultValue={50} formatValue={porcento} boxClassName={ANEL} />
          </Variante>
          <Variante rotulo="disabled">
            <Slider label="Aderência mínima" defaultValue={50} formatValue={porcento} disabled />
          </Variante>
        </Variantes>
      </Secao>

      <Acessibilidade>
        Por cima do desenho há um input range nativo: setas mudam um passo, Page Up e Page Down dão saltos maiores, Home e End vão às
        pontas. O valor formatado é lido por aria-valuetext. A linha do controle tem de 32 a 48px de altura para o toque.
      </Acessibilidade>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'value', tipo: 'number', descricao: 'Valor controlado.' },
            { nome: 'defaultValue', tipo: 'number', padrao: 'min', descricao: 'Valor inicial, não controlado.' },
            { nome: 'onValueChange', tipo: '(value: number) => void', descricao: 'Chamado a cada mudança, inclusive durante o arraste.' },
            { nome: 'min', tipo: 'number', padrao: '0', descricao: 'Menor valor.' },
            { nome: 'max', tipo: 'number', padrao: '100', descricao: 'Maior valor.' },
            { nome: 'step', tipo: 'number', padrao: '1', descricao: 'Tamanho do passo.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Miolo de 16, 20 ou 24px.' },
            { nome: 'marks', tipo: 'boolean | Array<number | { value: number; label?: ReactNode }>', padrao: 'false', descricao: 'Régua embaixo do trilho, com números em mono: um traço por passo, ou só nos valores listados. O objeto troca o número por um rótulo ou, sem label, deixa só o traço.' },
            { nome: 'showValue', tipo: "'drag' | 'always' | 'never'", padrao: "'drag'", descricao: 'Quando o balão com o valor aparece.' },
            { nome: 'formatValue', tipo: '(value: number) => string', padrao: 'String', descricao: 'Formata o valor no balão e no aria-valuetext.' },
            { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo acima do controle.' },
            { nome: 'hint', tipo: 'ReactNode', descricao: 'Texto de apoio embaixo.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o controle.' },
            { nome: 'boxClassName', tipo: 'string', descricao: 'Classes do miolo desenhado. className vai para o contêiner do campo.' },
            { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos de input: name, aria-label…' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'input',
    titulo: 'Input',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Campo de texto de uma linha, com rótulo, dica e erro já ligados.',
    Conteudo: PaginaInput,
  },
  {
    slug: 'textarea',
    titulo: 'Textarea',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Campo de várias linhas, com contador e crescimento automático opcionais.',
    Conteudo: PaginaTextarea,
  },
  {
    slug: 'campo-vaga',
    titulo: 'Campo de vaga',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Recebe o link ou o texto da vaga e descobre sozinho qual dos dois chegou.',
    Conteudo: PaginaCampoVaga,
  },
  {
    slug: 'dropzone',
    titulo: 'Dropzone',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Área de upload do currículo, por arraste, clique ou teclado.',
    Conteudo: PaginaDropzone,
  },
  {
    slug: 'select',
    titulo: 'Select',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Escolha única em uma lista que abre sob o campo.',
    Conteudo: PaginaSelect,
  },
  {
    slug: 'checkbox',
    titulo: 'Checkbox',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Marca uma opção independente. A marca se desenha ao ser ligada.',
    Conteudo: PaginaCheckbox,
  },
  {
    slug: 'radio',
    titulo: 'Radio',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Escolha única entre opções que ficam todas à vista.',
    Conteudo: PaginaRadio,
  },
  {
    slug: 'switch',
    titulo: 'Switch',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Liga e desliga uma preferência com efeito imediato.',
    Conteudo: PaginaSwitch,
  },
  {
    slug: 'slider',
    titulo: 'Slider',
    grupo: 'Componentes',
    secao: 'Formulários',
    descricao: 'Escolhe um valor numa faixa, com régua opcional embaixo do trilho.',
    Conteudo: PaginaSlider,
  },
]
