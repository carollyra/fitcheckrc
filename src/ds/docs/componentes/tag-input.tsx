import { useState, type FormEvent } from 'react'
import { Button } from '../../components/Button'
import { Field } from '../../components/Field'
import { TagInput } from '../../components/TagInput'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[420px]'
const palavras = ['Figma', 'Pesquisa', 'Métricas', 'Acessibilidade']

function ComMaximo() {
  const [tags, setTags] = useState(['Figma', 'Pesquisa', 'Métricas'])
  return (
    <div className={coluna}>
      <TagInput
        label="Palavras-chave da vaga"
        max={5}
        value={tags}
        onValueChange={setTags}
        description={tags.length >= 5 ? 'Limite atingido. Remova uma para trocar.' : 'Até 5 palavras-chave.'}
      />
    </div>
  )
}

function EmFormulario() {
  const [tags, setTags] = useState(['Figma', 'Pesquisa'])
  const [enviadas, setEnviadas] = useState<string[] | null>(null)
  const [tentou, setTentou] = useState(false)
  const vazio = tags.length === 0

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    setTentou(true)
    if (vazio) return setEnviadas(null)
    setEnviadas(new FormData(evento.currentTarget).getAll('palavras').map(String))
  }

  return (
    <form onSubmit={enviar} className={`${coluna} flex flex-col gap-16`}>
      <Field label="Palavras-chave da vaga" description="Enter, vírgula ou Tab confirmam cada uma." error={tentou && vazio ? 'Adicione ao menos uma palavra-chave.' : undefined}>
        <TagInput name="palavras" value={tags} onValueChange={setTags} placeholder="Figma, Pesquisa…" />
      </Field>
      <div className="flex flex-wrap items-center gap-12">
        <Button type="submit">Salvar palavras-chave</Button>
        <p role="status" className="text-ds-legenda text-ds-subtle">
          {enviadas ? `Enviado: ${enviadas.join(', ')}` : ''}
        </p>
      </div>
    </form>
  )
}

function ComErro() {
  const [tags, setTags] = useState<string[]>([])
  return (
    <div className={coluna}>
      <TagInput
        label="Palavras-chave da vaga"
        value={tags}
        onValueChange={setTags}
        required
        error={tags.length === 0 ? 'Adicione ao menos uma palavra-chave para comparar com o currículo.' : undefined}
      />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'tag-input',
  titulo: 'TagInput',
  descricao: 'Campo que transforma o texto digitado em uma lista de tags.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <div className={coluna}>
        <TagInput label="Palavras-chave da vaga" defaultValue={palavras} description="Enter, vírgula ou Tab criam a tag." />
      </div>
    ),
    codigo: `
<TagInput
  label="Palavras-chave da vaga"
  defaultValue={['Figma', 'Pesquisa', 'Métricas', 'Acessibilidade']}
  description="Enter, vírgula ou Tab criam a tag."
/>
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[250px]">
      <TagInput aria-label="Palavras-chave da vaga" defaultValue={['Figma', 'Pesquisa', 'Métricas']} />
    </div>
  ),
  instalacao: {
    principal: `import { TagInput } from '@/ds'`,
    granular: `import { TagInput } from '@/ds/components/TagInput'`,
  },
  uso: `
import { TagInput } from '@/ds'

export function PalavrasChave() {
  const [palavras, setPalavras] = useState<string[]>([])
  return <TagInput label="Palavras-chave da vaga" value={palavras} onValueChange={setPalavras} />
}
`,
  quandoUsar: [
    'Para listas curtas de valores livres: palavras-chave da vaga, habilidades, e-mails para compartilhar.',
    'Quando a pessoa pode colar uma lista pronta, separada por vírgula ou por linha.',
    'Quando a ordem de entrada importa pouco e cada valor é curto.',
  ],
  quandoNaoUsar: [
    'Quando os valores vêm de uma lista fechada: use Combobox com multiple.',
    'Para um texto só: use Input.',
    'Para mostrar palavras-chave avaliadas pela análise, sem edição: use TagEtiqueta.',
  ],
  exemplos: [
    {
      titulo: 'Valores livres',
      descricao: 'Qualquer texto vira tag. Repetidas são ignoradas, sem diferenciar maiúsculas. Colar "SQL, Python, Tableau" cria as três de uma vez.',
      codigo: `<TagInput label="Palavras-chave da vaga" placeholder="Figma, Pesquisa…" />`,
      Preview: () => (
        <div className={coluna}>
          <TagInput label="Palavras-chave da vaga" placeholder="Figma, Pesquisa…" />
        </div>
      ),
    },
    {
      titulo: 'Máximo',
      descricao: 'Com max, o contador aparece dentro do campo e, no limite, ele para de aceitar texto. Backspace continua removendo a última.',
      codigo: `
const [tags, setTags] = useState(['Figma', 'Pesquisa', 'Métricas'])

<TagInput
  label="Palavras-chave da vaga"
  max={5}
  value={tags}
  onValueChange={setTags}
  description={tags.length >= 5 ? 'Limite atingido. Remova uma para trocar.' : 'Até 5 palavras-chave.'}
/>
`,
      Preview: ComMaximo,
    },
    {
      titulo: 'Em formulário',
      descricao: 'Com name, cada tag entra no envio. Enter com texto cria a tag; com o campo vazio, envia o formulário.',
      codigo: `
<form onSubmit={enviar}>
  <Field
    label="Palavras-chave da vaga"
    description="Enter, vírgula ou Tab confirmam cada uma."
    error={tentou && tags.length === 0 ? 'Adicione ao menos uma palavra-chave.' : undefined}
  >
    <TagInput name="palavras" value={tags} onValueChange={setTags} placeholder="Figma, Pesquisa…" />
  </Field>
  <Button type="submit">Salvar palavras-chave</Button>
</form>

// No envio: new FormData(form).getAll('palavras')
`,
      Preview: EmFormulario,
    },
    {
      titulo: 'Somente leitura',
      descricao: 'Mostra as tags sem os botões de remover. O campo continua no caminho do Tab, para o leitor de tela encontrá-lo.',
      codigo: `<TagInput readOnly label="Palavras-chave da vaga" defaultValue={['Figma', 'Pesquisa', 'Métricas', 'Acessibilidade']} />`,
      Preview: () => (
        <div className={coluna}>
          <TagInput readOnly label="Palavras-chave da vaga" defaultValue={palavras} />
        </div>
      ),
    },
    {
      titulo: 'Localização',
      descricao: 'labels troca os textos lidos por leitores de tela: para traduzir ou para dizer o que a tag é. Passe só os que mudam.',
      codigo: `
<TagInput
  label="Job keywords"
  defaultValue={['Figma', 'Research']}
  labels={{
    list: 'Keywords',
    remove: (tag) => \`Remove \${tag}\`,
    added: (tag) => \`\${tag} added\`,
    removed: (tag) => \`\${tag} removed\`,
    duplicate: (tag) => \`\${tag} is already in the list\`,
    limit: (max) => \`Limit of \${max} keywords reached\`,
  }}
/>
`,
      Preview: () => (
        <div className={coluna}>
          <TagInput
            label="Job keywords"
            defaultValue={['Figma', 'Research']}
            labels={{
              list: 'Keywords',
              remove: (tag) => `Remove ${tag}`,
              added: (tag) => `${tag} added`,
              removed: (tag) => `${tag} removed`,
              duplicate: (tag) => `${tag} is already in the list`,
              limit: (max) => `Limit of ${max} keywords reached`,
            }}
          />
        </div>
      ),
    },
    {
      titulo: 'Desabilitado',
      codigo: `<TagInput disabled label="Palavras-chave da vaga" defaultValue={['Figma', 'Pesquisa']} />`,
      Preview: () => (
        <div className={coluna}>
          <TagInput disabled label="Palavras-chave da vaga" defaultValue={['Figma', 'Pesquisa']} />
        </div>
      ),
    },
    {
      titulo: 'Erro',
      descricao: 'A mensagem some quando a primeira tag entra.',
      codigo: `
<TagInput
  label="Palavras-chave da vaga"
  value={tags}
  onValueChange={setTags}
  required
  error={tags.length === 0 ? 'Adicione ao menos uma palavra-chave para comparar com o currículo.' : undefined}
/>
`,
      Preview: ComErro,
    },
  ],
  secoes: [
    {
      titulo: 'Como as tags são criadas',
      topicos: [
        {
          titulo: 'Regras',
          lista: [
            'Enter, vírgula ou Tab confirmam o texto digitado.',
            'Colar um texto com vírgulas, ponto e vírgula ou quebras de linha cria uma tag por trecho.',
            'Espaços nas pontas são cortados; trechos vazios são ignorados.',
            'Uma tag igual a outra já existente é ignorada, sem diferenciar maiúsculas de minúsculas.',
            'Sair do campo confirma o que ficou digitado, para nada se perder.',
            'Backspace com o campo vazio remove a última tag.',
          ],
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Ensine o gesto',
      texto: 'Diga na descrição como confirmar: "Enter, vírgula ou Tab criam a tag". Quem nunca usou o campo não adivinha.',
    },
    {
      titulo: 'Tags curtas',
      texto: 'Cada tag é uma palavra ou expressão curta. Frases inteiras pedem outro campo.',
    },
    {
      titulo: 'Limite visível',
      texto: 'Com max, explique o limite na descrição antes de a pessoa esbarrar nele.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Passe label, use um Field em volta ou aria-label. O rótulo fica ligado ao campo de texto.',
    },
    {
      titulo: 'Lista e botões de remover',
      texto: 'As tags formam uma lista com nome (labels.list). Cada botão de remover tem o nome da própria tag, como "Remover Figma".',
    },
    {
      titulo: 'Região viva',
      texto: 'Uma região com role status anuncia cada tag criada ou removida, a tentativa de repetir uma tag e o limite atingido.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'A mensagem de erro ou a descrição fica ligada ao campo por aria-describedby, e o campo recebe aria-invalid.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Enter', 'Cria a tag. Com o campo vazio, envia o formulário.'],
          ['Vírgula', 'Cria a tag.'],
          ['Tab', 'Cria a tag e mantém o foco no campo. Com o campo vazio, segue para o próximo controle.'],
          ['Backspace', 'Com o campo vazio, remove a última tag.'],
          ['Seta para a esquerda', 'No começo do campo, leva o foco à última tag.'],
          ['Setas para a esquerda / direita na tag', 'Passeiam pelas tags; depois da última, o foco volta ao campo.'],
          ['Backspace ou Delete na tag', 'Remove a tag e leva o foco à vizinha.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'A tag nova entra com um pequeno salto. Com a preferência por menos movimento, ela só aparece.',
    },
  ],
  api: [
    {
      nome: 'TagInput',
      props: [
        { nome: 'value', tipo: 'string[]', descricao: 'Tags, no modo controlado.' },
        { nome: 'defaultValue', tipo: 'string[]', padrao: '[]', descricao: 'Tags iniciais, no modo não controlado.' },
        { nome: 'onValueChange', tipo: '(value: string[]) => void', descricao: 'Chamado a cada tag criada ou removida.' },
        { nome: 'max', tipo: 'number', descricao: 'Número máximo de tags. Mostra o contador dentro do campo.' },
        { nome: 'placeholder', tipo: 'string', descricao: 'Texto de exemplo, visível enquanto não há tags.' },
        { nome: 'readOnly', tipo: 'boolean', padrao: 'false', descricao: 'Mostra as tags sem permitir criar nem remover.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo.' },
        { nome: 'required', tipo: 'boolean', descricao: 'Marca o rótulo com asterisco e o campo com aria-required.' },
        { nome: 'size', tipo: "'xs' | 'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Altura mínima de 28, 32, 40 ou 48px. O campo cresce quando as tags quebram linha.' },
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo. Com ele, o TagInput monta o próprio Field.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo do campo.' },
        { nome: 'error', tipo: 'FieldError', descricao: 'Mensagem de erro, ou true para só marcar como inválido.' },
        { nome: 'labels', tipo: 'Partial<TagInputLabels>', descricao: 'Rótulos acessíveis traduzíveis: list, remove, added, removed, duplicate e limit.' },
        { nome: 'name', tipo: 'string', descricao: 'Com ele, cada tag entra no envio do formulário por um input escondido.' },
        { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível quando não há rótulo visível.' },
      ],
    },
    {
      nome: 'TagInputLabels',
      descricao: 'Textos lidos por leitores de tela.',
      props: [
        { nome: 'list', tipo: 'string', padrao: "'Tags'", descricao: 'Nome da lista de tags.' },
        { nome: 'remove', tipo: '(tag: string) => string', padrao: "'Remover {tag}'", descricao: 'Nome do botão de remover.' },
        { nome: 'added', tipo: '(tag: string) => string', padrao: "'{tag} adicionada'", descricao: 'Anúncio ao criar.' },
        { nome: 'removed', tipo: '(tag: string) => string', padrao: "'{tag} removida'", descricao: 'Anúncio ao remover.' },
        { nome: 'duplicate', tipo: '(tag: string) => string', padrao: "'{tag} já está na lista'", descricao: 'Anúncio ao repetir uma tag.' },
        { nome: 'limit', tipo: '(max: number) => string', padrao: "'Limite de {max} tags atingido'", descricao: 'Anúncio ao atingir o limite.' },
      ],
    },
  ],
}
