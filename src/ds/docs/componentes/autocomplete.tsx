import { SearchNormal1 } from 'iconsax-react'
import { useEffect, useState } from 'react'
import { Autocomplete } from '../../components/Autocomplete'
import { Field } from '../../components/Field'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[360px]'

const cargos = [
  'Product Designer',
  'Product Manager',
  'UX Writer',
  'UX Researcher',
  'Designer de Conteúdo',
  'Analista de Dados',
  'Analista de Métricas',
  'Engenheira de Dados',
  'Cientista de Dados',
  'Gerente de Produto',
]

const semAcento = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/** Finge uma busca no servidor: espera um pouco e devolve os cargos que batem com o texto. */
function Assincrono() {
  const [cargo, setCargo] = useState('')
  const [sugestoes, setSugestoes] = useState<string[]>([])
  const [buscando, setBuscando] = useState(false)

  useEffect(() => {
    const termo = semAcento(cargo.trim())
    if (!termo) return
    const espera = window.setTimeout(() => {
      setSugestoes(cargos.filter((item) => semAcento(item).includes(termo)))
      setBuscando(false)
    }, 700)
    return () => window.clearTimeout(espera)
  }, [cargo])

  return (
    <div className={coluna}>
      <Autocomplete
        label="Cargo desejado"
        placeholder="Digite para buscar"
        value={cargo}
        onValueChange={(novo) => {
          setCargo(novo)
          setSugestoes([])
          setBuscando(novo.trim() !== '')
        }}
        suggestions={sugestoes}
        filter={false}
        loading={buscando}
        emptyText="Nenhum cargo parecido. Pode seguir com o que digitou."
      />
    </div>
  )
}

function ComErro() {
  const [cargo, setCargo] = useState('')
  return (
    <div className={coluna}>
      <Autocomplete
        label="Cargo desejado"
        value={cargo}
        onValueChange={setCargo}
        suggestions={cargos}
        required
        error={cargo.trim() ? undefined : 'Digite o cargo que você procura.'}
      />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'autocomplete',
  titulo: 'Autocomplete',
  descricao: 'Campo de texto livre que sugere como completar o que a pessoa digita.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <div className={coluna}>
        <Autocomplete label="Cargo desejado" placeholder="Product Designer" suggestions={cargos} description="Pode ser um cargo que não está nas sugestões." />
      </div>
    ),
    codigo: `
<Autocomplete
  label="Cargo desejado"
  placeholder="Product Designer"
  description="Pode ser um cargo que não está nas sugestões."
  suggestions={['Product Designer', 'Product Manager', 'UX Writer', 'Analista de Dados']}
/>
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[240px]">
      <Autocomplete aria-label="Cargo desejado" leftIcon={SearchNormal1} placeholder="Cargo desejado" suggestions={cargos} />
    </div>
  ),
  instalacao: {
    principal: `import { Autocomplete } from '@/ds'`,
    granular: `import { Autocomplete } from '@/ds/components/Autocomplete'`,
  },
  uso: `
import { Autocomplete } from '@/ds'

export function CargoDesejado({ cargos }: { cargos: string[] }) {
  const [cargo, setCargo] = useState('')
  return <Autocomplete label="Cargo desejado" value={cargo} onValueChange={setCargo} suggestions={cargos} />
}
`,
  quandoUsar: [
    'Quando o valor é um texto livre e as sugestões só poupam digitação: cargo desejado, cidade, empresa.',
    'Para puxar a pessoa para a grafia mais comum sem impedir outra.',
    'Para sugestões que vêm do servidor enquanto a pessoa digita.',
  ],
  quandoNaoUsar: [
    'Quando o valor precisa ser um item da lista: use Combobox.',
    'Para poucas opções fixas: use Select.',
    'Para vários valores no mesmo campo: use TagInput.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'As sugestões aparecem a partir da primeira letra. Aceitar uma só preenche o campo; o texto continua editável.',
      codigo: `<Autocomplete label="Cargo desejado" suggestions={cargos} />`,
      Preview: () => (
        <div className={coluna}>
          <Autocomplete label="Cargo desejado" suggestions={cargos} />
        </div>
      ),
    },
    {
      titulo: 'Com Field',
      descricao: 'Dentro de um Field, o Autocomplete usa o rótulo e a descrição dele.',
      codigo: `
<Field label="Cargo desejado" description="Como aparece no título das vagas que você procura.">
  <Autocomplete suggestions={cargos} />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="Cargo desejado" description="Como aparece no título das vagas que você procura.">
            <Autocomplete suggestions={cargos} />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Assíncrono',
      descricao: 'Com loading, o campo mostra o indicador e a lista avisa que está buscando. filter={false} mantém as sugestões como vieram do servidor. Aqui a resposta é simulada com 700ms de atraso.',
      codigo: `
const [cargo, setCargo] = useState('')
const [sugestoes, setSugestoes] = useState<string[]>([])
const [buscando, setBuscando] = useState(false)

useEffect(() => {
  if (!cargo.trim()) return
  const espera = setTimeout(async () => {
    setSugestoes(await buscarCargos(cargo))
    setBuscando(false)
  }, 700)
  return () => clearTimeout(espera)
}, [cargo])

<Autocomplete
  label="Cargo desejado"
  value={cargo}
  onValueChange={(novo) => {
    setCargo(novo)
    setSugestoes([])
    setBuscando(novo.trim() !== '')
  }}
  suggestions={sugestoes}
  filter={false}
  loading={buscando}
  emptyText="Nenhum cargo parecido. Pode seguir com o que digitou."
/>
`,
      Preview: Assincrono,
    },
    {
      titulo: 'Sem resultados',
      descricao: 'Sem emptyText, a lista simplesmente não abre. Com ele, a mensagem confirma que o texto digitado vale mesmo assim. Digite "xyz" para ver.',
      codigo: `
<Autocomplete
  label="Cargo desejado"
  suggestions={cargos}
  emptyText="Nenhuma sugestão. Pode seguir com o que digitou."
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Autocomplete label="Cargo desejado" suggestions={cargos} emptyText="Nenhuma sugestão. Pode seguir com o que digitou." />
        </div>
      ),
    },
    {
      titulo: 'Destaque do trecho digitado',
      descricao: 'Com highlight, o trecho que bate com o texto fica em negrito e o resto, mais claro. Digite "dados".',
      codigo: `<Autocomplete highlight label="Cargo desejado" suggestions={cargos} />`,
      Preview: () => (
        <div className={coluna}>
          <Autocomplete highlight label="Cargo desejado" suggestions={cargos} />
        </div>
      ),
    },
    {
      titulo: 'Desabilitado',
      codigo: `<Autocomplete label="Cargo desejado" suggestions={cargos} defaultValue="Product Designer" disabled />`,
      Preview: () => (
        <div className={coluna}>
          <Autocomplete label="Cargo desejado" suggestions={cargos} defaultValue="Product Designer" disabled />
        </div>
      ),
    },
    {
      titulo: 'Erro',
      descricao: 'A mensagem some assim que a pessoa digita.',
      codigo: `
<Autocomplete
  label="Cargo desejado"
  value={cargo}
  onValueChange={setCargo}
  suggestions={cargos}
  required
  error={cargo.trim() ? undefined : 'Digite o cargo que você procura.'}
/>
`,
      Preview: ComErro,
    },
  ],
  diretrizes: [
    {
      titulo: 'Sugestão não é regra',
      texto: 'Nunca bloqueie o envio porque o texto não está nas sugestões. Se o valor precisa ser da lista, o componente certo é o Combobox.',
    },
    {
      titulo: 'Poucas sugestões, boas',
      texto: 'Mostre até oito. Uma lista longa de sugestões vira uma segunda tarefa de leitura.',
    },
    {
      titulo: 'Espere um pouco antes de buscar',
      texto: 'Em sugestões do servidor, aguarde uma pausa na digitação antes de pedir, e use loading enquanto a resposta não chega.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Passe label, use um Field em volta ou aria-label. O placeholder some ao digitar e não vale como nome.',
    },
    {
      titulo: 'Papéis',
      texto: 'O input tem role combobox com aria-autocomplete list, aria-expanded e aria-controls. As sugestões formam um listbox de options, e a ativa é anunciada por aria-activedescendant.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'A mensagem de erro ou a descrição fica ligada ao input por aria-describedby, e o input recebe aria-invalid.',
    },
    {
      titulo: 'Região viva',
      texto: 'Uma região com role status anuncia "Buscando sugestões", a quantidade de sugestões ou que não há nenhuma. Durante o carregamento, o input também marca aria-busy.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Seta para baixo / para cima', 'Anda pelas sugestões. Passar da última volta ao texto digitado.'],
          ['Enter', 'Com uma sugestão ativa, preenche o campo com ela. Sem nenhuma, envia o formulário.'],
          ['Esc', 'Fecha as sugestões e mantém o texto.'],
          ['Tab', 'Sai do campo com o texto como está.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Autocomplete',
      props: [
        { nome: 'suggestions', tipo: 'string[]', descricao: 'Sugestões para o texto digitado.', obrigatoria: true },
        { nome: 'value', tipo: 'string', descricao: 'Texto do campo, no modo controlado.' },
        { nome: 'defaultValue', tipo: 'string', padrao: "''", descricao: 'Texto inicial, no modo não controlado.' },
        { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado a cada tecla e ao aceitar uma sugestão.' },
        { nome: 'onSelect', tipo: '(suggestion: string) => void', descricao: 'Chamado só quando a pessoa aceita uma sugestão.' },
        { nome: 'filter', tipo: 'boolean | ((suggestion: string, query: string) => boolean)', padrao: 'true', descricao: 'true filtra sem acento nem caixa; false mostra a lista como veio; a função define a regra.' },
        { nome: 'highlight', tipo: 'boolean', padrao: 'false', descricao: 'Deixa em negrito o trecho que bate com o texto.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o indicador no campo e a linha de carregando na lista.' },
        { nome: 'loadingText', tipo: 'ReactNode', padrao: "'Buscando sugestões'", descricao: 'Texto da linha de carregando.' },
        { nome: 'emptyText', tipo: 'ReactNode', descricao: 'Mensagem quando não há sugestão. Sem ela, a lista não abre.' },
        { nome: 'minChars', tipo: 'number', padrao: '1', descricao: 'Caracteres digitados antes de sugerir.' },
        { nome: 'maxSuggestions', tipo: 'number', padrao: '8', descricao: 'Máximo de sugestões mostradas.' },
        { nome: '...Input', tipo: 'InputProps', descricao: 'Aceita as props do Input: label, description, error, size, leftIcon, placeholder, disabled, name…' },
      ],
    },
  ],
}
