import { ArrowDown2, Briefcase } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { Combobox, type ComboboxGroup, type ComboboxOption } from '../../components/Combobox'
import { Field } from '../../components/Field'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[360px]'

const vagas = [
  'Product Designer Pleno · Nubank',
  'UX Writer Júnior · iFood',
  'Analista de Dados · Itaú',
  'Pesquisadora de UX Sênior · Mercado Livre',
  'Product Manager Pleno · Stone',
  'Designer de Conteúdo Pleno · PicPay',
  'Engenheira de Dados Sênior · Magalu',
  'Analista de Métricas Júnior · QuintoAndar',
]

const vagasComId: ComboboxOption[] = [
  { value: 'vaga-101', label: 'Product Designer Pleno · Nubank' },
  { value: 'vaga-102', label: 'UX Writer Júnior · iFood' },
  { value: 'vaga-103', label: 'Analista de Dados · Itaú' },
  { value: 'vaga-104', label: 'Product Manager Pleno · Stone' },
]

const vagasPorArea: ComboboxGroup[] = [
  { label: 'Design', items: ['Product Designer Pleno · Nubank', 'UX Writer Júnior · iFood', 'Designer de Conteúdo Pleno · PicPay'] },
  { label: 'Dados', items: ['Analista de Dados · Itaú', 'Engenheira de Dados Sênior · Magalu', 'Analista de Métricas Júnior · QuintoAndar'] },
  { label: 'Produto', items: ['Product Manager Pleno · Stone'] },
]

const vagasComEncerrada: ComboboxOption[] = [
  { value: 'nubank', label: 'Product Designer Pleno · Nubank' },
  { value: 'ifood', label: 'UX Writer Júnior · iFood', description: 'Vaga encerrada', disabled: true },
  { value: 'itau', label: 'Analista de Dados · Itaú' },
]

const palavras = ['Figma', 'Pesquisa', 'Métricas', 'Acessibilidade', 'Design System', 'Prototipação', 'SQL', 'Testes de usabilidade']

const limpar = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/** Todas as palavras digitadas precisam aparecer no rótulo, em qualquer ordem, sem acento. */
const porPalavras = (item: ComboboxOption, consulta: string) =>
  limpar(consulta)
    .split(/\s+/)
    .every((palavra) => limpar(item.label).includes(palavra))

function ItensObjeto() {
  const [vaga, setVaga] = useState<string | null>('vaga-101')
  return (
    <div className={`${coluna} flex flex-col gap-8`}>
      <Combobox label="Vaga" items={vagasComId} value={vaga} onValueChange={setVaga} />
      <p className="text-ds-legenda text-ds-subtle">Valor guardado: {vaga ?? 'nenhum'}</p>
    </div>
  )
}

function Multiplo() {
  const [escolhidas, setEscolhidas] = useState(['Figma', 'Pesquisa'])
  return (
    <div className={coluna}>
      <Combobox
        multiple
        label="Palavras-chave da vaga"
        placeholder="Buscar palavra-chave"
        items={palavras}
        value={escolhidas}
        onValueChange={setEscolhidas}
        description={`${escolhidas.length} de ${palavras.length} selecionadas.`}
      />
    </div>
  )
}

function ComErro() {
  const [vaga, setVaga] = useState<string | null>(null)
  return (
    <div className={coluna}>
      <Combobox label="Vaga" placeholder="Escolha a vaga" items={vagas} value={vaga} onValueChange={setVaga} required error={vaga ? undefined : 'Escolha a vaga para comparar com o currículo.'} />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'combobox',
  titulo: 'Combobox',
  descricao: 'Escolhe um ou vários itens de uma lista longa, filtrando pelo que a pessoa digita.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <div className={coluna}>
        <Combobox label="Vaga" placeholder="Busque pelo cargo ou pela empresa" items={vagas} />
      </div>
    ),
    codigo: `
<Combobox
  label="Vaga"
  placeholder="Busque pelo cargo ou pela empresa"
  items={[
    'Product Designer Pleno · Nubank',
    'UX Writer Júnior · iFood',
    'Analista de Dados · Itaú',
  ]}
/>
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[240px]">
      <Combobox aria-label="Vaga" items={vagas} defaultValue="Product Designer Pleno · Nubank" />
    </div>
  ),
  instalacao: {
    principal: `import { Combobox } from '@/ds'`,
    granular: `import { Combobox } from '@/ds/components/Combobox'`,
  },
  uso: `
import { Combobox } from '@/ds'

export function EscolherVaga({ vagas }: { vagas: string[] }) {
  const [vaga, setVaga] = useState<string | null>(null)
  return <Combobox label="Vaga" items={vagas} value={vaga} onValueChange={setVaga} />
}
`,
  quandoUsar: [
    'Para escolher em listas longas, em que rolar seria lento: vagas salvas, empresas, palavras-chave.',
    'Quando a pessoa sabe o que procura e digitar é mais rápido que ler a lista.',
    'Com multiple, para escolher vários itens de um conjunto conhecido.',
  ],
  quandoNaoUsar: [
    'Com poucas opções que a pessoa lê de uma vez: use Select.',
    'Quando o valor pode ser um texto que não está na lista: use Autocomplete.',
    'Para criar tags livres, que não existem em lista nenhuma: use TagInput.',
    'Para navegar pelo produto ou disparar comandos: use CommandPalette.',
  ],
  exemplos: [
    {
      titulo: 'Tamanhos',
      descricao: 'Alturas de 28, 32, 40 e 48px, as mesmas do Input.',
      codigo: `
<Combobox size="xs" aria-label="Vaga (xs)" items={vagas} placeholder="Extra pequeno" />
<Combobox size="sm" aria-label="Vaga (sm)" items={vagas} placeholder="Pequeno" />
<Combobox size="base" aria-label="Vaga (base)" items={vagas} placeholder="Base" />
<Combobox size="lg" aria-label="Vaga (lg)" items={vagas} placeholder="Grande" />
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-12`}>
          <Combobox size="xs" aria-label="Vaga (xs)" items={vagas} placeholder="Extra pequeno" />
          <Combobox size="sm" aria-label="Vaga (sm)" items={vagas} placeholder="Pequeno" />
          <Combobox size="base" aria-label="Vaga (base)" items={vagas} placeholder="Base" />
          <Combobox size="lg" aria-label="Vaga (lg)" items={vagas} placeholder="Grande" />
        </div>
      ),
    },
    {
      titulo: 'Busca interna',
      descricao: 'Com searchInside, o campo vira um botão e a busca passa para dentro do dropdown. Bom quando o valor escolhido precisa ficar sempre legível.',
      codigo: `<Combobox searchInside label="Vaga" placeholder="Escolha a vaga" items={vagas} />`,
      Preview: () => (
        <div className={coluna}>
          <Combobox searchInside label="Vaga" placeholder="Escolha a vaga" items={vagas} />
        </div>
      ),
    },
    {
      titulo: 'Busca com placeholder',
      descricao: 'searchPlaceholder diz o que dá para buscar no campo de dentro do dropdown.',
      codigo: `
<Combobox
  searchInside
  label="Vaga"
  placeholder="Escolha a vaga"
  searchPlaceholder="Busque pelo cargo ou pela empresa"
  items={vagas}
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Combobox searchInside label="Vaga" placeholder="Escolha a vaga" searchPlaceholder="Busque pelo cargo ou pela empresa" items={vagas} />
        </div>
      ),
    },
    {
      titulo: 'Itens objeto',
      descricao: 'Com { value, label }, a tela mostra o rótulo e guarda o valor, como o id da vaga.',
      codigo: `
const [vaga, setVaga] = useState<string | null>('vaga-101')

<Combobox
  label="Vaga"
  value={vaga}
  onValueChange={setVaga}
  items={[
    { value: 'vaga-101', label: 'Product Designer Pleno · Nubank' },
    { value: 'vaga-102', label: 'UX Writer Júnior · iFood' },
    { value: 'vaga-103', label: 'Analista de Dados · Itaú' },
    { value: 'vaga-104', label: 'Product Manager Pleno · Stone' },
  ]}
/>
`,
      Preview: ItensObjeto,
    },
    {
      titulo: 'Trigger customizado',
      descricao: 'trigger recebe o estado e devolve o elemento que abre o dropdown. A busca fica dentro dele.',
      codigo: `
<Combobox
  aria-label="Vaga"
  items={vagas}
  defaultValue="Product Designer Pleno · Nubank"
  trigger={({ selected }) => (
    <Button variant="tertiary" leftIcon={Briefcase} rightIcon={ArrowDown2}>
      {selected[0]?.label ?? 'Escolher vaga'}
    </Button>
  )}
/>
`,
      Preview: () => (
        <Combobox
          aria-label="Vaga"
          items={vagas}
          defaultValue="Product Designer Pleno · Nubank"
          trigger={({ selected }) => (
            <Button variant="tertiary" leftIcon={Briefcase} rightIcon={ArrowDown2}>
              {selected[0]?.label ?? 'Escolher vaga'}
            </Button>
          )}
        />
      ),
    },
    {
      titulo: 'Agrupado',
      descricao: 'Uma entrada com label e items vira um grupo. Grupos sem resultado somem durante a busca.',
      codigo: `
<Combobox
  label="Vaga"
  placeholder="Busque pelo cargo ou pela empresa"
  items={[
    { label: 'Design', items: ['Product Designer Pleno · Nubank', 'UX Writer Júnior · iFood', 'Designer de Conteúdo Pleno · PicPay'] },
    { label: 'Dados', items: ['Analista de Dados · Itaú', 'Engenheira de Dados Sênior · Magalu', 'Analista de Métricas Júnior · QuintoAndar'] },
    { label: 'Produto', items: ['Product Manager Pleno · Stone'] },
  ]}
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Combobox label="Vaga" placeholder="Busque pelo cargo ou pela empresa" items={vagasPorArea} />
        </div>
      ),
    },
    {
      titulo: 'Múltiplo',
      descricao: 'Com multiple, cada escolha vira um chip e a lista continua aberta. Backspace no campo vazio remove o último chip.',
      codigo: `
const [escolhidas, setEscolhidas] = useState(['Figma', 'Pesquisa'])

<Combobox
  multiple
  label="Palavras-chave da vaga"
  placeholder="Buscar palavra-chave"
  items={['Figma', 'Pesquisa', 'Métricas', 'Acessibilidade', 'Design System', 'Prototipação', 'SQL', 'Testes de usabilidade']}
  value={escolhidas}
  onValueChange={setEscolhidas}
/>
`,
      Preview: Multiplo,
    },
    {
      titulo: 'Com Field',
      descricao: 'Dentro de um Field, o Combobox usa o rótulo, a descrição e o erro dele.',
      codigo: `
<Field label="Vaga" description="Só aparecem as vagas que você salvou.">
  <Combobox placeholder="Busque pelo cargo ou pela empresa" items={vagas} />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="Vaga" description="Só aparecem as vagas que você salvou.">
            <Combobox placeholder="Busque pelo cargo ou pela empresa" items={vagas} />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Desabilitado',
      codigo: `<Combobox label="Vaga" items={vagas} defaultValue="Analista de Dados · Itaú" disabled />`,
      Preview: () => (
        <div className={coluna}>
          <Combobox label="Vaga" items={vagas} defaultValue="Analista de Dados · Itaú" disabled />
        </div>
      ),
    },
    {
      titulo: 'Itens desabilitados',
      descricao: 'O item continua na lista, com o motivo na linha de apoio, e as setas pulam por ele.',
      codigo: `
<Combobox
  label="Vaga"
  placeholder="Escolha a vaga"
  items={[
    { value: 'nubank', label: 'Product Designer Pleno · Nubank' },
    { value: 'ifood', label: 'UX Writer Júnior · iFood', description: 'Vaga encerrada', disabled: true },
    { value: 'itau', label: 'Analista de Dados · Itaú' },
  ]}
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Combobox label="Vaga" placeholder="Escolha a vaga" items={vagasComEncerrada} />
        </div>
      ),
    },
    {
      titulo: 'Erro',
      descricao: 'A mensagem some quando a pessoa escolhe uma vaga.',
      codigo: `
<Combobox
  label="Vaga"
  placeholder="Escolha a vaga"
  items={vagas}
  value={vaga}
  onValueChange={setVaga}
  required
  error={vaga ? undefined : 'Escolha a vaga para comparar com o currículo.'}
/>
`,
      Preview: ComErro,
    },
    {
      titulo: 'Filtragem',
      descricao: 'filter troca a regra de busca. Aqui, todas as palavras digitadas precisam aparecer, em qualquer ordem e sem acento: "nubank designer" e "junior ifood" encontram.',
      codigo: `
const limpar = (texto: string) => texto.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '')

const porPalavras = (item: ComboboxOption, consulta: string) =>
  limpar(consulta).split(/\\s+/).every((palavra) => limpar(item.label).includes(palavra))

<Combobox label="Vaga" placeholder="Tente: nubank designer" items={vagas} filter={porPalavras} />
`,
      Preview: () => (
        <div className={coluna}>
          <Combobox label="Vaga" placeholder="Tente: nubank designer" items={vagas} filter={porPalavras} />
        </div>
      ),
    },
    {
      titulo: 'Altura do dropdown',
      descricao: 'listMaxHeight limita a altura em px; passando disso, a lista rola. O padrão é 320.',
      codigo: `<Combobox label="Vaga" placeholder="Escolha a vaga" items={vagas} listMaxHeight={160} />`,
      Preview: () => (
        <div className={coluna}>
          <Combobox label="Vaga" placeholder="Escolha a vaga" items={vagas} listMaxHeight={160} />
        </div>
      ),
    },
  ],
  secoes: [
    {
      titulo: 'Combobox, Select ou Autocomplete',
      topicos: [
        {
          titulo: 'Como escolher',
          tabela: {
            colunas: ['Componente', 'O valor é', 'Use para'],
            linhas: [
              ['Select', 'Uma opção da lista', 'Listas curtas, sem busca.'],
              ['Combobox', 'Uma ou várias opções da lista', 'Listas longas, com busca.'],
              ['Autocomplete', 'Qualquer texto', 'Texto livre com sugestões para completar.'],
            ],
          },
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Diga o que dá para buscar',
      texto: 'O placeholder orienta a busca: "Busque pelo cargo ou pela empresa". "Digite aqui" não ajuda.',
    },
    {
      titulo: 'Rótulos que se distinguem',
      texto: 'Quando vários itens começam igual, coloque o que muda no rótulo ("Product Designer Pleno · Nubank") ou na linha de apoio.',
    },
    {
      titulo: 'Sem resultado',
      texto: 'Troque emptyText por uma frase que aponte a saída: "Nenhuma vaga salva com esse nome".',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Passe label, use um Field em volta ou aria-label. Com trigger customizado, o texto do gatilho é o nome do botão, e aria-label dá nome à busca.',
    },
    {
      titulo: 'Papéis',
      texto: 'O campo de texto tem role combobox com aria-autocomplete list, aria-expanded e aria-controls. A lista é um listbox (aria-multiselectable no modo múltiplo) e cada item, um option com aria-selected. Na busca interna, o botão abre um diálogo que contém o campo e a lista.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'A mensagem de erro ou a descrição fica ligada ao campo por aria-describedby, e o campo recebe aria-invalid.',
    },
    {
      titulo: 'Resultados anunciados',
      texto: 'A cada busca, uma região viva diz quantos resultados sobraram ou que não há nenhum.',
    },
    {
      titulo: 'Teclado',
      texto: 'O foco fica no campo de texto; a opção ativa é anunciada por aria-activedescendant.',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Seta para baixo / para cima', 'Abre a lista ou anda pelas opções habilitadas.'],
          ['Enter', 'Escolhe a opção ativa. No modo múltiplo, marca ou desmarca e mantém a lista aberta.'],
          ['Esc', 'Fecha a lista. Na busca interna, devolve o foco ao botão.'],
          ['Backspace', 'No modo múltiplo, com o campo vazio, remove o último chip.'],
          ['Tab', 'Fecha a lista e segue para o próximo campo.'],
          ['Enter ou Espaço no botão', 'Na busca interna e no trigger customizado, abre o dropdown.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Combobox',
      props: [
        { nome: 'items', tipo: 'Array<string | ComboboxOption | ComboboxGroup>', descricao: 'Textos simples, objetos { value, label } ou grupos { label, items }.', obrigatoria: true },
        { nome: 'value', tipo: 'string | null (ou string[] com multiple)', descricao: 'Valor escolhido, no modo controlado.' },
        { nome: 'defaultValue', tipo: 'string | null (ou string[] com multiple)', descricao: 'Valor inicial, no modo não controlado.' },
        { nome: 'onValueChange', tipo: '(value) => void', descricao: 'Chamado a cada escolha. Recebe null quando o valor único é limpo.' },
        { nome: 'multiple', tipo: 'boolean', padrao: 'false', descricao: 'Permite vários itens, mostrados como chips.' },
        { nome: 'placeholder', tipo: 'string', padrao: "'Selecione'", descricao: 'Texto do campo vazio.' },
        { nome: 'searchInside', tipo: 'boolean', padrao: 'false', descricao: 'Troca o campo por um botão e leva a busca para dentro do dropdown.' },
        { nome: 'searchPlaceholder', tipo: 'string', padrao: "'Buscar'", descricao: 'Texto do campo de busca de dentro do dropdown.' },
        { nome: 'trigger', tipo: '(estado: { open, selected }) => ReactElement', descricao: 'Desenha o próprio gatilho. A busca fica dentro do dropdown.' },
        { nome: 'filter', tipo: '(item: ComboboxOption, query: string) => boolean', descricao: 'Regra de busca. O padrão procura o trecho no rótulo, sem acento nem caixa.' },
        { nome: 'emptyText', tipo: 'ReactNode', padrao: "'Nenhum resultado'", descricao: 'Mensagem quando a busca não encontra nada.' },
        { nome: 'listMaxHeight', tipo: 'number', padrao: '320', descricao: 'Altura máxima do dropdown em px.' },
        { nome: 'size', tipo: "'xs' | 'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Altura de 28, 32, 40 ou 48px.' },
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo. Com ele, o Combobox monta o próprio Field.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo do campo.' },
        { nome: 'error', tipo: 'FieldError', descricao: 'Mensagem de erro, ou true para só marcar como inválido.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo.' },
        { nome: 'required', tipo: 'boolean', descricao: 'Marca o rótulo com asterisco e o campo com aria-required.' },
        { nome: 'name', tipo: 'string', descricao: 'Com ele, cada valor escolhido entra no envio do formulário.' },
        { nome: 'open', tipo: 'boolean', descricao: 'Dropdown aberto, no modo controlado.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado quando o dropdown abre ou fecha.' },
        { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível quando não há rótulo visível.' },
      ],
    },
    {
      nome: 'ComboboxOption',
      descricao: 'Formato do item objeto.',
      props: [
        { nome: 'value', tipo: 'string', descricao: 'Valor guardado e enviado.', obrigatoria: true },
        { nome: 'label', tipo: 'string', descricao: 'Texto mostrado e usado na busca.', obrigatoria: true },
        { nome: 'description', tipo: 'string', descricao: 'Linha de apoio embaixo do rótulo.' },
        { nome: 'disabled', tipo: 'boolean', descricao: 'Mostra o item sem deixar escolher.' },
      ],
    },
  ],
}
