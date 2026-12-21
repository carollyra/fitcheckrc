import { Briefcase, Scissor, SearchNormal1 } from 'iconsax-react'
import { useState } from 'react'
import { BarrasComparacao, type BarraComparacao } from '../../components/BarrasComparacao'
import type { CartaoItem, CartaoTag } from '../../components/CartaoCurriculo3D'
import { SegmentedControl } from '../../components/SegmentedControl'
import { BarraComando, type SugestaoComando } from '../../patterns/BarraComando'
import { DemoAjuste, type DemoAjusteItem } from '../../patterns/DemoAjuste'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

/* ---------- Barra de comando ---------- */

const SUGESTOES: SugestaoComando[] = [
  { value: 'pesquisa', label: 'Destacar experiência com pesquisa', icon: SearchNormal1 },
  { value: 'nubank', label: 'Adaptar para a vaga do Nubank', icon: Briefcase },
  { value: 'encurtar', label: 'Encurtar o resumo', icon: Scissor },
]

function BarraComandoDoc() {
  const [pedido, setPedido] = useState('')
  const [acesa, setAcesa] = useState<string>()
  const [enviado, setEnviado] = useState('')

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { useState } from 'react'
import { BarraComando } from '@/ds/patterns/BarraComando'

const sugestoes = [
  { value: 'pesquisa', label: 'Destacar experiência com pesquisa' },
  { value: 'nubank', label: 'Adaptar para a vaga do Nubank' },
  { value: 'encurtar', label: 'Encurtar o resumo' },
]

function Pedido() {
  const [pedido, setPedido] = useState('')
  const [acesa, setAcesa] = useState<string>()

  return (
    <BarraComando
      value={pedido}
      onValueChange={(texto) => {
        setPedido(texto)
        setAcesa(undefined)
      }}
      onSubmit={(texto) => enviar(texto)}
      suggestions={sugestoes}
      activeSuggestion={acesa}
      onSuggestionSelect={(valor) => {
        setAcesa(valor)
        setPedido(sugestoes.find((item) => item.value === valor)?.label ?? '')
      }}
    />
  )
}
`}
      >
        <div className="mx-auto flex w-full max-w-ds-prosa flex-col gap-12">
          <BarraComando
            value={pedido}
            onValueChange={(texto) => {
              setPedido(texto)
              setAcesa(undefined)
            }}
            onSubmit={(texto) => {
              setEnviado(texto)
              setPedido('')
              setAcesa(undefined)
            }}
            hint={enviado ? 'Pedido enviado' : 'Chat de edição'}
            suggestions={SUGESTOES}
            activeSuggestion={acesa}
            onSuggestionSelect={(valor) => {
              setAcesa(valor)
              setPedido(SUGESTOES.find((item) => item.value === valor)?.label ?? '')
            }}
          />
          <p aria-live="polite" className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">
            {enviado ? `Último pedido: ${enviado}` : 'Escreva um pedido ou escolha uma sugestão, e envie com Enter.'}
          </p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="A barra muda pelo que recebe: sugestões, texto de rodapé e atalho são opcionais.">
        <Variantes colunas={2}>
          <Variante rotulo="só o campo">
            <BarraComando className="w-full" shortcut={null} />
          </Variante>
          <Variante rotulo="hint + shortcut">
            <BarraComando className="w-full" hint="Currículo · v3" shortcut={['⌘', '↵']} />
          </Variante>
          <Variante rotulo="suggestions">
            <BarraComando className="w-full" suggestions={SUGESTOES.slice(1)} />
          </Variante>
          <Variante rotulo="activeSuggestion">
            <BarraComando className="w-full" defaultValue="Encurte o resumo" suggestions={SUGESTOES.slice(1)} activeSuggestion="encurtar" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={2}>
          <Variante rotulo="vazio">
            <BarraComando className="w-full" />
          </Variante>
          <Variante rotulo="preenchido">
            <BarraComando className="w-full" defaultValue="Destaque minha experiência com pesquisa" />
          </Variante>
          <Variante rotulo="typing">
            <BarraComando className="w-full" value="Adapte meu currículo para Prod" typing readOnly />
          </Variante>
          <Variante rotulo="readOnly">
            <BarraComando className="w-full" value="Adapte meu currículo para Product Designer no Nubank" readOnly hint="3 trechos reescritos" />
          </Variante>
          <Variante rotulo="disabled">
            <BarraComando className="w-full" disabled suggestions={SUGESTOES.slice(2)} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O campo tem nome próprio (`label`) e envia com Enter; Shift+Enter quebra a linha. O botão de enviar fica desabilitado enquanto o campo
          está vazio. As sugestões são botões com `aria-pressed`, agrupados com um nome. O cursor do modo `typing` é decorativo e para de piscar
          com movimento reduzido.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'value', tipo: 'string', descricao: 'Texto do campo, no uso controlado.' },
            { nome: 'defaultValue', tipo: 'string', padrao: "''", descricao: 'Texto inicial, no uso não controlado.' },
            { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado a cada mudança do texto.' },
            { nome: 'onSubmit', tipo: '(value: string) => void', descricao: 'Chamado ao enviar, pelo botão ou pelo Enter. Não dispara com o campo vazio.' },
            { nome: 'placeholder', tipo: 'string', padrao: "'Peça um ajuste…'", descricao: 'Texto do campo vazio.' },
            { nome: 'label', tipo: 'string', padrao: "'Pedido de ajuste'", descricao: 'Nome do campo para leitores de tela.' },
            { nome: 'icon', tipo: 'Glifo', padrao: 'Magicpen', descricao: 'Ícone à esquerda do campo.' },
            { nome: 'shortcut', tipo: 'string[] | null', padrao: "['↵']", descricao: 'Teclas do atalho de envio, em Kbd. Some em telas estreitas. `null` esconde.' },
            { nome: 'hint', tipo: 'ReactNode', descricao: 'Texto curto em mono no rodapé da barra: estado do pedido, contexto.' },
            { nome: 'suggestions', tipo: 'SugestaoComando[]', descricao: 'Sugestões clicáveis sob a barra: `{ value, label, icon? }`.' },
            { nome: 'activeSuggestion', tipo: 'string', descricao: 'Sugestão acesa com a borda do espectro, a que o Fitcheck está atendendo.' },
            { nome: 'onSuggestionSelect', tipo: '(value: string) => void', descricao: 'Chamado ao clicar numa sugestão.' },
            { nome: 'suggestionsLabel', tipo: 'string', padrao: "'Sugestões de ajuste'", descricao: 'Nome do grupo de sugestões para leitores de tela.' },
            { nome: 'readOnly', tipo: 'boolean', padrao: 'false', descricao: 'O texto não é editável. O envio continua valendo.' },
            { nome: 'typing', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o cursor no fim do texto, para texto digitado por demonstração.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo, o envio e as sugestões.' },
            { nome: 'submitLabel', tipo: 'string', padrao: "'Enviar pedido'", descricao: 'Rótulo acessível do botão de enviar.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Barras de comparação ---------- */

type Medida = { rotulo: string; descricao: string; max: number; format: (valor: number) => string; barras: BarraComparacao[] }

const MEDIDAS: Record<string, Medida> = {
  aderencia: {
    rotulo: 'Aderência',
    descricao: 'Nota de aderência à vaga, de 0 a 100',
    max: 100,
    format: (valor) => `${Math.round(valor)}/100`,
    barras: [
      { label: 'Currículo Fitcheck', value: 86, tone: 'espectro' },
      { label: 'Currículo genérico', value: 52, tone: 'neutro', illustrative: true },
    ],
  },
  palavras: {
    rotulo: 'Palavras-chave',
    descricao: 'Palavras-chave da vaga encontradas',
    max: 6,
    format: (valor) => `${Math.round(valor)} de 6`,
    barras: [
      { label: 'Currículo Fitcheck', value: 6, tone: 'espectro' },
      { label: 'Currículo genérico', value: 2, tone: 'neutro' },
    ],
  },
}

function BarrasComparacaoDoc() {
  const [medida, setMedida] = useState('aderencia')
  const atual = MEDIDAS[medida]

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { BarrasComparacao } from '@/ds/components/BarrasComparacao'

<BarrasComparacao
  label="Nota de aderência à vaga, de 0 a 100"
  max={100}
  format={(valor) => \`\${Math.round(valor)}/100\`}
  items={[
    { label: 'Currículo Fitcheck', value: 86, tone: 'espectro' },
    { label: 'Currículo genérico', value: 52, tone: 'neutro', illustrative: true },
  ]}
  note="Exemplo ilustrativo · vaga de Product Designer Pleno"
/>
`}
      >
        <div className="mx-auto flex w-full max-w-ds-prosa flex-col gap-32">
          <SegmentedControl
            aria-label="Medida"
            value={medida}
            onValueChange={setMedida}
            options={Object.entries(MEDIDAS).map(([value, item]) => ({ value, label: item.rotulo }))}
          />
          <BarrasComparacao
            label={atual.descricao}
            items={atual.barras}
            max={atual.max}
            format={atual.format}
            note="Exemplo ilustrativo · vaga de Product Designer Pleno"
          />
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O tom diz de quem é a barra: `espectro` para o lado em que o Fitcheck age, `neutro` para a referência.">
        <Variantes colunas={2}>
          <Variante rotulo="tone: espectro">
            <BarrasComparacao className="w-full" label="Aderência" max={100} items={[{ label: 'Currículo Fitcheck', value: 86, tone: 'espectro' }]} />
          </Variante>
          <Variante rotulo="tone: neutro">
            <BarrasComparacao className="w-full" label="Aderência" max={100} items={[{ label: 'Currículo genérico', value: 52, tone: 'neutro' }]} />
          </Variante>
          <Variante rotulo="illustrative">
            <BarrasComparacao className="w-full" label="Aderência" max={100} items={[{ label: 'Currículo genérico', value: 52, illustrative: true }]} />
          </Variante>
          <Variante rotulo="note">
            <BarrasComparacao className="w-full" label="Aderência" max={100} items={[{ label: 'Currículo Fitcheck', value: 86, tone: 'espectro' }]} note="Exemplo ilustrativo" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Variantes colunas={2}>
          <Variante rotulo="md">
            <BarrasComparacao className="w-full" size="md" label="Palavras-chave" max={6} format={MEDIDAS.palavras.format} items={MEDIDAS.palavras.barras} />
          </Variante>
          <Variante rotulo="lg">
            <BarrasComparacao className="w-full" size="lg" label="Palavras-chave" max={6} format={MEDIDAS.palavras.format} items={MEDIDAS.palavras.barras} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="A barra nunca some: um valor muito pequeno perto do máximo ainda desenha um mínimo visível, e zero deixa só o trilho.">
        <Variantes colunas={3}>
          <Variante rotulo="cheia">
            <BarrasComparacao className="w-full" size="md" label="Exemplo" max={100} items={[{ label: 'Valor', value: 100, tone: 'espectro' }]} />
          </Variante>
          <Variante rotulo="mínimo visível">
            <BarrasComparacao className="w-full" size="md" label="Exemplo" max={2400} items={[{ label: 'Valor', value: 10, tone: 'espectro' }]} />
          </Variante>
          <Variante rotulo="zero">
            <BarrasComparacao className="w-full" size="md" label="Exemplo" max={100} items={[{ label: 'Valor', value: 0, tone: 'espectro' }]} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Movimento e acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          As barras crescem quando entram na tela e, ao trocar os itens, vão do tamanho atual ao novo com a mola suave, enquanto os valores contam
          em mono. Com movimento reduzido já aparecem no tamanho final, sem contagem. O conjunto é uma imagem (`role="img"`) com um texto que diz
          a medida e o valor de cada barra, incluindo a marca de exemplo. Valores ilustrativos pedem `illustrative` no item e uma `note` dizendo
          de onde vem o exemplo.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'items', tipo: 'BarraComparacao[]', obrigatoria: true, descricao: 'As barras, de cima para baixo. Trocar o conjunto anima cada barra até o novo valor.' },
            { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'O que as barras medem, para leitores de tela.' },
            { nome: 'max', tipo: 'number', padrao: 'maior valor', descricao: 'Valor que enche a barra inteira.' },
            { nome: 'format', tipo: '(value: number) => string', padrao: 'arredonda', descricao: 'Como o valor é escrito. Recebe também os valores intermediários da contagem.' },
            { nome: 'note', tipo: 'ReactNode', descricao: 'Linha em mono sob as barras, para dizer de onde vêm os números.' },
            { nome: 'size', tipo: "'md' | 'lg'", padrao: "'lg'", descricao: 'Altura do trilho (8 ou 12px) e corpo do valor.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
        <Props
          titulo="BarraComparacao"
          linhas={[
            { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome da barra.' },
            { nome: 'value', tipo: 'number', obrigatoria: true, descricao: 'Valor final.' },
            { nome: 'tone', tipo: "'espectro' | 'neutro'", padrao: "'neutro'", descricao: 'Gradiente do espectro para o Fitcheck, cinza para a referência.' },
            { nome: 'illustrative', tipo: 'boolean', padrao: 'false', descricao: 'Marca o valor como exemplo, no rótulo e no texto acessível.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Demonstração de ajuste ---------- */

const ITENS_BASE: CartaoItem[] = [
  'Liderei o redesign do onboarding do aplicativo junto com o time de produto.',
  'Conduzi 12 pesquisas com usuários ao longo do projeto.',
  'Criei o design system usado por 4 squads de produto.',
]
const TAGS_BASE: CartaoTag[] = ['Figma', 'Pesquisa', 'Design system', { label: 'Onboarding', status: 'parcial' }]

const DEMOS: DemoAjusteItem[] = [
  {
    id: 'nubank',
    suggestion: 'Adaptar para a vaga do Nubank',
    icon: Briefcase,
    prompt: 'Adapte meu currículo para Product Designer no Nubank',
    score: 92,
    items: [
      { text: 'Liderei o redesign do onboarding e defini métricas de ativação para o time.', highlight: 'defini métricas de ativação' },
      { text: 'Conduzi 12 pesquisas com usuários para orientar decisões de produto.', highlight: 'orientar decisões de produto' },
      { text: 'Criei o design system adotado por 4 squads de produto.', highlight: 'adotado por 4 squads' },
    ],
    tags: [...TAGS_BASE, { label: 'Métricas', status: 'adicionada' }],
    chip: 'na língua da vaga',
  },
  {
    id: 'encurtar',
    suggestion: 'Encurtar o resumo',
    icon: Scissor,
    prompt: 'Encurte o resumo',
    score: 79,
    items: [
      { text: 'Liderei o redesign do onboarding do aplicativo.', highlight: 'redesign do onboarding' },
      { text: 'Conduzi 12 pesquisas com usuários.', highlight: '12 pesquisas' },
      'Criei o design system usado por 4 squads.',
    ],
    chip: 'direto ao ponto',
  },
]

function DemoAjusteDoc() {
  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { DemoAjuste } from '@/ds/patterns/DemoAjuste'

<DemoAjuste
  baseScore={74}
  baseItems={[
    'Liderei o redesign do onboarding do aplicativo junto com o time de produto.',
    'Conduzi 12 pesquisas com usuários ao longo do projeto.',
    'Criei o design system usado por 4 squads de produto.',
  ]}
  demos={[
    {
      id: 'nubank',
      suggestion: 'Adaptar para a vaga do Nubank',
      prompt: 'Adapte meu currículo para Product Designer no Nubank',
      score: 92,
      items: [
        { text: 'Liderei o redesign do onboarding e defini métricas de ativação para o time.', highlight: 'defini métricas de ativação' },
        { text: 'Conduzi 12 pesquisas com usuários para orientar decisões de produto.', highlight: 'orientar decisões de produto' },
        { text: 'Criei o design system adotado por 4 squads de produto.', highlight: 'adotado por 4 squads' },
      ],
    },
    {
      id: 'encurtar',
      suggestion: 'Encurtar o resumo',
      prompt: 'Encurte o resumo',
      score: 79,
      items: [
        { text: 'Liderei o redesign do onboarding do aplicativo.', highlight: 'redesign do onboarding' },
        { text: 'Conduzi 12 pesquisas com usuários.', highlight: '12 pesquisas' },
        'Criei o design system usado por 4 squads.',
      ],
    },
  ]}
/>
`}
      >
        <DemoAjuste demos={DEMOS} baseScore={74} baseItems={ITENS_BASE} baseTags={TAGS_BASE} card={{ tagsTotal: 6 }} />
      </Exemplo>

      <Secao titulo="Variantes" descricao="Com `loop`, depois de uma pausa a demonstração passa para a próxima sugestão, em ciclo, até a pessoa escolher uma. Sem ele, para no estado final e o botão vira Repetir.">
        <Exemplo disposicao="livre" titulo="loop">
          <DemoAjuste demos={DEMOS} baseScore={74} baseItems={ITENS_BASE} baseTags={TAGS_BASE} loop card={{ tagsTotal: 6, size: 'md' }} />
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="A demonstração passa sempre pelos mesmos passos.">
        <ul role="list" className="flex max-w-ds-prosa flex-col gap-8 text-ds-subheadline text-ds-fg-secondary">
          <li>
            <span className="font-ds-mono text-ds-fg">espera</span>: barra vazia e currículo sem ajustes, até o pattern entrar na tela.
          </li>
          <li>
            <span className="font-ds-mono text-ds-fg">digitando</span>: o pedido é escrito letra a letra, com o cursor.
          </li>
          <li>
            <span className="font-ds-mono text-ds-fg">enviando</span> e <span className="font-ds-mono text-ds-fg">lendo</span>: a sugestão acende com a borda do espectro e o feixe
            desce pelo cartão.
          </li>
          <li>
            <span className="font-ds-mono text-ds-fg">pronto</span>: trechos reescritos destacados, tags novas e a nota contando até o novo valor.
          </li>
          <li>
            <span className="font-ds-mono text-ds-fg">pausado</span>: o botão Pausar congela o passo atual; Continuar retoma de onde parou.
          </li>
        </ul>
      </Secao>

      <Secao titulo="Movimento e acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          A demonstração só anda enquanto está visível e tem um botão para pausar, continuar ou repetir. Enviar pela barra no meio da digitação
          aplica o pedido na hora. Com movimento reduzido não há digitação nem ciclo: aparece o estado final da demonstração inicial, e clicar
          numa sugestão troca direto para o resultado dela. O resultado de um pedido escolhido pela pessoa é anunciado por uma região viva; o
          ciclo automático fica em silêncio.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'demos', tipo: 'DemoAjusteItem[]', obrigatoria: true, descricao: 'Uma demonstração por sugestão, na ordem em que as sugestões aparecem.' },
            { nome: 'baseScore', tipo: 'number', obrigatoria: true, descricao: 'Nota do currículo antes de qualquer ajuste.' },
            { nome: 'baseItems', tipo: 'CartaoItem[]', obrigatoria: true, descricao: 'Linhas do currículo antes de qualquer ajuste.' },
            { nome: 'baseTags', tipo: 'CartaoTag[]', descricao: 'Tags do currículo antes de qualquer ajuste.' },
            { nome: 'initial', tipo: 'string', padrao: 'primeira', descricao: '`id` da demonstração que roda sozinha ao entrar na tela.' },
            { nome: 'loop', tipo: 'boolean', padrao: 'false', descricao: 'Depois de uma pausa, passa para a próxima sugestão, em ciclo.' },
            { nome: 'placeholder', tipo: 'string', padrao: "'Peça um ajuste…'", descricao: 'Texto da barra vazia.' },
            { nome: 'card', tipo: 'Pick<CartaoCurriculo3DProps, …>', descricao: 'Dados fixos do cartão: finish, size, docId, version, company, jobTitle, name, role, city, tagsTotal, fileName.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
        <Props
          titulo="DemoAjusteItem"
          linhas={[
            { nome: 'id', tipo: 'string', obrigatoria: true, descricao: 'Identificador da demonstração.' },
            { nome: 'suggestion', tipo: 'string', obrigatoria: true, descricao: 'Rótulo da sugestão clicável.' },
            { nome: 'prompt', tipo: 'string', obrigatoria: true, descricao: 'Pedido digitado na barra.' },
            { nome: 'score', tipo: 'number', obrigatoria: true, descricao: 'Nota de aderência depois do ajuste.' },
            { nome: 'items', tipo: 'CartaoItem[]', obrigatoria: true, descricao: 'Linhas depois do ajuste, com `highlight` nos trechos reescritos.' },
            { nome: 'tags', tipo: 'CartaoTag[]', padrao: 'baseTags', descricao: 'Tags depois do ajuste.' },
            { nome: 'chip', tipo: 'string | null', padrao: 'null', descricao: 'Texto do chip do cartão, junto do primeiro trecho reescrito.' },
            { nome: 'icon', tipo: 'Glifo', descricao: 'Ícone da sugestão.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'barra-comando',
    titulo: 'Barra de comando',
    grupo: 'Patterns',
    secao: 'Landing',
    descricao: 'Campo do chat de edição, com atalho, botão de enviar e sugestões clicáveis.',
    Conteudo: BarraComandoDoc,
  },
  {
    slug: 'barras-comparacao',
    titulo: 'Barras de comparação',
    grupo: 'Componentes',
    secao: 'Exibição',
    descricao: 'Barras horizontais que comparam o Fitcheck com uma referência na mesma escala.',
    Conteudo: BarrasComparacaoDoc,
  },
  {
    slug: 'demo-ajuste',
    titulo: 'Demonstração de ajuste',
    grupo: 'Patterns',
    secao: 'Landing',
    descricao: 'O pedido é digitado na barra de comando e o currículo ao lado recebe os trechos reescritos e a nova nota.',
    Conteudo: DemoAjusteDoc,
  },
]
