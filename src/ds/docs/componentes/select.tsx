import { useState } from 'react'
import { Field } from '../../components/Field'
import { Select, type SelectGroup, type SelectOption } from '../../components/Select'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[320px]'

const niveis: SelectOption[] = [
  { value: 'estagio', label: 'Estágio' },
  { value: 'junior', label: 'Júnior' },
  { value: 'pleno', label: 'Pleno' },
  { value: 'senior', label: 'Sênior' },
]

const areas: SelectGroup[] = [
  {
    label: 'Design',
    options: [
      { value: 'produto', label: 'Product Design' },
      { value: 'escrita', label: 'UX Writing' },
      { value: 'pesquisa', label: 'Pesquisa' },
    ],
  },
  {
    label: 'Dados',
    options: [
      { value: 'analise', label: 'Análise de Dados' },
      { value: 'ciencia', label: 'Ciência de Dados' },
    ],
  },
]

const modelos: SelectOption[] = [
  { value: 'remoto', label: 'Remoto' },
  { value: 'hibrido', label: 'Híbrido' },
  { value: 'presencial', label: 'Presencial', disabled: true },
]

function ComErro() {
  const [nivel, setNivel] = useState<string>()
  return (
    <div className={coluna}>
      <Select
        label="Nível da vaga"
        options={niveis}
        value={nivel}
        onValueChange={setNivel}
        required
        error={nivel ? undefined : 'Escolha o nível para a análise comparar com a vaga certa.'}
      />
    </div>
  )
}

function Controlado() {
  const [nivel, setNivel] = useState('pleno')
  const rotulo = niveis.find((opcao) => opcao.value === nivel)?.label
  return (
    <div className={coluna}>
      <Select label="Nível da vaga" options={niveis} value={nivel} onValueChange={setNivel} description={`A análise vai comparar com vagas de nível ${rotulo}.`} />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'select',
  titulo: 'Select',
  descricao: 'Escolhe uma opção de uma lista curta, num campo que abre para baixo.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <div className={coluna}>
        <Select label="Nível da vaga" options={niveis} defaultValue="pleno" />
      </div>
    ),
    codigo: `
<Select
  label="Nível da vaga"
  defaultValue="pleno"
  options={[
    { value: 'estagio', label: 'Estágio' },
    { value: 'junior', label: 'Júnior' },
    { value: 'pleno', label: 'Pleno' },
    { value: 'senior', label: 'Sênior' },
  ]}
/>
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[220px]">
      <Select aria-label="Nível da vaga" options={niveis} defaultValue="pleno" />
    </div>
  ),
  instalacao: {
    principal: `import { Select } from '@/ds'`,
    granular: `import { Select } from '@/ds/components/Select'`,
  },
  uso: `
import { Select } from '@/ds'

const niveis = [
  { value: 'junior', label: 'Júnior' },
  { value: 'pleno', label: 'Pleno' },
  { value: 'senior', label: 'Sênior' },
]

export function NivelDaVaga() {
  const [nivel, setNivel] = useState('pleno')
  return <Select label="Nível da vaga" options={niveis} value={nivel} onValueChange={setNivel} />
}
`,
  quandoUsar: [
    'Para escolher uma entre cinco a quinze opções conhecidas, como o nível ou o modelo de trabalho da vaga.',
    'Quando o espaço é curto e as opções não precisam ficar todas à vista.',
    'Em formulários, com name, para o valor entrar no envio.',
  ],
  quandoNaoUsar: [
    'Com duas a quatro opções que cabem na tela: use Radio ou SegmentedControl.',
    'Com listas longas, em que a pessoa precisa buscar: use Combobox.',
    'Para texto livre com sugestões: use Autocomplete.',
    'Para disparar ações (editar, excluir): use Dropdown.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Sem valor inicial, o campo mostra o placeholder padrão, "Selecione".',
      codigo: `<Select label="Nível da vaga" options={niveis} />`,
      Preview: () => (
        <div className={coluna}>
          <Select label="Nível da vaga" options={niveis} />
        </div>
      ),
    },
    {
      titulo: 'Com Field',
      descricao: 'Dentro de um Field, o Select usa o rótulo, a descrição e o erro dele. Passar label direto ao Select monta o mesmo Field por dentro.',
      codigo: `
<Field label="Nível da vaga" description="Como aparece no título da vaga.">
  <Select options={niveis} />
</Field>

<Field label="Modelo de trabalho" error="Escolha um modelo de trabalho.">
  <Select options={modelos} />
</Field>
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-20`}>
          <Field label="Nível da vaga" description="Como aparece no título da vaga.">
            <Select options={niveis} />
          </Field>
          <Field label="Modelo de trabalho" error="Escolha um modelo de trabalho.">
            <Select options={modelos} />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'Alturas de 28, 32, 40 e 48px, as mesmas do Input.',
      codigo: `
<Select size="xs" aria-label="Nível (xs)" options={niveis} defaultValue="junior" />
<Select size="sm" aria-label="Nível (sm)" options={niveis} defaultValue="junior" />
<Select size="base" aria-label="Nível (base)" options={niveis} defaultValue="junior" />
<Select size="lg" aria-label="Nível (lg)" options={niveis} defaultValue="junior" />
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-12`}>
          <Select size="xs" aria-label="Nível (xs)" options={niveis} defaultValue="junior" />
          <Select size="sm" aria-label="Nível (sm)" options={niveis} defaultValue="junior" />
          <Select size="base" aria-label="Nível (base)" options={niveis} defaultValue="junior" />
          <Select size="lg" aria-label="Nível (lg)" options={niveis} defaultValue="junior" />
        </div>
      ),
    },
    {
      titulo: 'Com grupos',
      descricao: 'Uma entrada com label e options vira um grupo. O título do grupo não recebe foco nem é selecionável.',
      codigo: `
<Select
  label="Área da vaga"
  options={[
    { label: 'Design', options: [
      { value: 'produto', label: 'Product Design' },
      { value: 'escrita', label: 'UX Writing' },
      { value: 'pesquisa', label: 'Pesquisa' },
    ] },
    { label: 'Dados', options: [
      { value: 'analise', label: 'Análise de Dados' },
      { value: 'ciencia', label: 'Ciência de Dados' },
    ] },
  ]}
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Select label="Área da vaga" options={areas} />
        </div>
      ),
    },
    {
      titulo: 'Itens desabilitados',
      descricao: 'A opção continua visível, mas as setas e a digitação pulam por ela.',
      codigo: `
<Select
  label="Modelo de trabalho"
  options={[
    { value: 'remoto', label: 'Remoto' },
    { value: 'hibrido', label: 'Híbrido' },
    { value: 'presencial', label: 'Presencial', disabled: true },
  ]}
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Select label="Modelo de trabalho" options={modelos} />
        </div>
      ),
    },
    {
      titulo: 'Desabilitado',
      codigo: `<Select label="Nível da vaga" options={niveis} defaultValue="pleno" disabled />`,
      Preview: () => (
        <div className={coluna}>
          <Select label="Nível da vaga" options={niveis} defaultValue="pleno" disabled />
        </div>
      ),
    },
    {
      titulo: 'Erro',
      descricao: 'A mensagem diz o que falta e some quando a pessoa escolhe.',
      codigo: `
<Select
  label="Nível da vaga"
  options={niveis}
  value={nivel}
  onValueChange={setNivel}
  required
  error={nivel ? undefined : 'Escolha o nível para a análise comparar com a vaga certa.'}
/>
`,
      Preview: ComErro,
    },
    {
      titulo: 'Placeholder',
      descricao: 'O placeholder explica o que escolher. Ele não substitui o rótulo.',
      codigo: `<Select label="Nível da vaga" placeholder="Escolha o nível" options={niveis} />`,
      Preview: () => (
        <div className={coluna}>
          <Select label="Nível da vaga" placeholder="Escolha o nível" options={niveis} />
        </div>
      ),
    },
    {
      titulo: 'Controlado',
      descricao: 'Com value e onValueChange, a tela guarda a escolha e reage a ela.',
      codigo: `
const [nivel, setNivel] = useState('pleno')

<Select
  label="Nível da vaga"
  options={niveis}
  value={nivel}
  onValueChange={setNivel}
  description={\`A análise vai comparar com vagas de nível \${rotulo}.\`}
/>
`,
      Preview: Controlado,
    },
  ],
  diretrizes: [
    {
      titulo: 'Ordem das opções',
      texto: 'Use a ordem que a pessoa espera: do menor para o maior nível, alfabética em listas de nomes. Não reordene pela frequência de uso.',
    },
    {
      titulo: 'Rótulos curtos',
      texto: 'Cada opção cabe em uma linha. Se precisar explicar, use description na opção em vez de alongar o rótulo.',
    },
    {
      titulo: 'Valor inicial',
      texto: 'Só preencha um valor inicial quando ele for o mais provável. Num campo obrigatório sem padrão óbvio, deixe o placeholder e valide no envio.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Passe label, coloque o Select dentro de um Field ou, em último caso, use aria-label. Sem nome, o leitor de tela anuncia só "caixa de combinação".',
    },
    {
      titulo: 'Papéis',
      texto: 'O botão tem role combobox com aria-haspopup listbox e aria-expanded. A lista é um listbox e cada opção, um option com aria-selected. Grupos usam role group com o título ligado por aria-labelledby.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'A mensagem de erro (ou a descrição) fica ligada ao botão por aria-describedby, e o botão recebe aria-invalid.',
    },
    {
      titulo: 'Teclado',
      texto: 'O foco nunca sai do botão: a opção ativa é anunciada por aria-activedescendant.',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Enter ou Espaço', 'Abre a lista. Com ela aberta, escolhe a opção ativa.'],
          ['Seta para baixo / para cima', 'Abre a lista ou anda pelas opções habilitadas.'],
          ['Home / End', 'Vai para a primeira ou a última opção.'],
          ['Letras', 'Vão para a opção que começa com o texto digitado. Repetir a letra passeia pelas que começam com ela.'],
          ['Esc', 'Fecha a lista sem mudar o valor.'],
          ['Tab', 'Fecha a lista e segue para o próximo campo.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'A lista entra com um leve deslize. Com a preferência por menos movimento, ela só aparece e some.',
    },
  ],
  api: [
    {
      nome: 'Select',
      props: [
        { nome: 'options', tipo: 'Array<SelectOption | SelectGroup>', descricao: 'Opções soltas, grupos ({ label, options }) ou os dois misturados.', obrigatoria: true },
        { nome: 'value', tipo: 'string', descricao: 'Valor escolhido, no modo controlado.' },
        { nome: 'defaultValue', tipo: 'string', descricao: 'Valor inicial, no modo não controlado.' },
        { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado quando a pessoa escolhe uma opção.' },
        { nome: 'placeholder', tipo: 'string', padrao: "'Selecione'", descricao: 'Texto mostrado enquanto não há valor.' },
        { nome: 'size', tipo: "'xs' | 'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Altura de 28, 32, 40 ou 48px.' },
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo. Com ele, o Select monta o próprio Field.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo do campo.' },
        { nome: 'error', tipo: 'FieldError', descricao: 'Mensagem de erro, ou true para só marcar como inválido.' },
        { nome: 'labelTooltip', tipo: 'ReactNode', descricao: 'Dica curta num botão de informação ao lado do rótulo.' },
        { nome: 'optional', tipo: 'boolean', padrao: 'false', descricao: 'Escreve "(opcional)" depois do rótulo.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo.' },
        { nome: 'required', tipo: 'boolean', descricao: 'Marca o rótulo com asterisco e o botão com aria-required.' },
        { nome: 'name', tipo: 'string', descricao: 'Com ele, o valor entra no envio do formulário por um input escondido.' },
        { nome: 'open', tipo: 'boolean', descricao: 'Lista aberta, no modo controlado.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado quando a lista abre ou fecha.' },
        { nome: 'listMaxHeight', tipo: 'number', padrao: '288', descricao: 'Altura máxima da lista em px.' },
        { nome: 'boxClassName', tipo: 'string', descricao: 'Classes do botão. className vai para o contêiner do campo.' },
        { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível quando não há rótulo visível.' },
      ],
    },
    {
      nome: 'SelectOption',
      descricao: 'Formato de cada opção.',
      props: [
        { nome: 'value', tipo: 'string', descricao: 'Valor guardado e enviado.', obrigatoria: true },
        { nome: 'label', tipo: 'string', descricao: 'Texto mostrado.', obrigatoria: true },
        { nome: 'description', tipo: 'string', descricao: 'Linha de apoio embaixo do rótulo, só na lista.' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do rótulo.' },
        { nome: 'disabled', tipo: 'boolean', descricao: 'Mostra a opção sem deixar escolher.' },
      ],
    },
  ],
}
