import { useState } from 'react'
import { Button } from '../../components/Button'
import { Field } from '../../components/Field'
import { Input } from '../../components/Input'
import { InputArea } from '../../components/InputArea'
import { Select } from '../../components/Select'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[360px]'

const senioridades = [
  { value: 'junior', label: 'Júnior' },
  { value: 'pleno', label: 'Pleno' },
  { value: 'senior', label: 'Sênior' },
]

function Principal() {
  return (
    <div className={coluna}>
      <Field label="Cargo desejado" description="Como aparece no título da vaga.">
        <Input placeholder="Product Designer Pleno" />
      </Field>
    </div>
  )
}

function ComErro() {
  const [cargo, setCargo] = useState('')
  const [tentou, setTentou] = useState(true)
  const vazio = cargo.trim() === ''
  return (
    <form
      noValidate
      className={`${coluna} flex flex-col items-start gap-12`}
      onSubmit={(evento) => {
        evento.preventDefault()
        setTentou(true)
      }}
    >
      <Field
        label="Cargo desejado"
        description="Como aparece no título da vaga."
        error={tentou && vazio ? 'Informe o cargo para o Fitcheck comparar com a vaga.' : undefined}
        required
      >
        <Input value={cargo} onChange={(evento) => setCargo(evento.target.value)} placeholder="Product Designer Pleno" />
      </Field>
      <Button type="submit" size="sm" variant="tertiary">
        Salvar
      </Button>
    </form>
  )
}

function ComSelect() {
  const [nivel, setNivel] = useState('')
  const [tentou, setTentou] = useState(false)
  const faltou = tentou && nivel === ''
  return (
    <form
      noValidate
      className={`${coluna} flex flex-col items-start gap-12`}
      onSubmit={(evento) => {
        evento.preventDefault()
        setTentou(true)
      }}
    >
      <Field label="Senioridade" description="Ajusta o tom das sugestões de texto." error={faltou ? 'Escolha a senioridade da vaga.' : undefined}>
        <Select options={senioridades} value={nivel} onValueChange={setNivel} placeholder="Selecione a senioridade" />
      </Field>
      <Button type="submit" size="sm" variant="tertiary">
        Continuar
      </Button>
    </form>
  )
}

export const doc: ComponenteDoc = {
  slug: 'field',
  titulo: 'Field',
  descricao: 'Junta rótulo, texto de ajuda e mensagem de erro em volta de um controle de formulário.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: Principal,
    codigo: `
<Field label="Cargo desejado" description="Como aparece no título da vaga.">
  <Input placeholder="Product Designer Pleno" />
</Field>
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[240px]">
      <Field label="Cargo desejado" description="Como aparece no título da vaga.">
        <Input placeholder="Product Designer Pleno" />
      </Field>
    </div>
  ),
  instalacao: {
    principal: `import { Field } from '@/ds'`,
    granular: `import { Field } from '@/ds/components/Field'`,
  },
  uso: `
import { Field, Input } from '@/ds'

export function CampoDoCargo({ erro }: { erro?: string }) {
  return (
    <Field label="Cargo desejado" description="Como aparece no título da vaga." error={erro}>
      <Input name="cargo" />
    </Field>
  )
}
`,
  quandoUsar: [
    'Para dar rótulo, ajuda e erro a um controle que não traz os seus, como um input nativo ou um controle feito sob medida.',
    'Para manter o mesmo espaçamento entre rótulo, controle e mensagem em todos os formulários.',
    'Para escrever o campo em partes, com o controle como filho, quando isso deixa o código mais claro.',
  ],
  quandoNaoUsar: [
    'Para um Input, InputArea, InputGroup ou Select simples: eles aceitam label, description e error direto e montam o Field sozinhos.',
    'Para um grupo de opções: use Checkbox.Group, Radio.Group ou Switch.Group, que usam fieldset e legenda.',
    'Para um aviso que não pertence a um campo: use Banner.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'O rótulo aponta para o controle de dentro. Clicar nele leva o foco ao campo.',
      codigo: `
<Field label="Cargo desejado">
  <Input placeholder="Product Designer Pleno" />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="Cargo desejado">
            <Input placeholder="Product Designer Pleno" />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Com descrição',
      descricao: 'A descrição fica embaixo do controle e é lida junto com ele por leitores de tela.',
      codigo: `
<Field label="E-mail" description="Enviamos a análise pronta para este endereço.">
  <Input type="email" placeholder="nome@exemplo.com" />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="E-mail" description="Enviamos a análise pronta para este endereço.">
            <Input type="email" placeholder="nome@exemplo.com" />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Com erro',
      descricao: 'O erro entra no lugar da descrição, nunca junto dela. Digite um cargo para a descrição voltar.',
      codigo: `
<Field
  label="Cargo desejado"
  description="Como aparece no título da vaga."
  error={vazio ? 'Informe o cargo para o Fitcheck comparar com a vaga.' : undefined}
  required
>
  <Input value={cargo} onChange={(evento) => setCargo(evento.target.value)} />
</Field>
`,
      Preview: ComErro,
    },
    {
      titulo: 'Opcional',
      descricao: 'Num formulário em que quase tudo é obrigatório, marque o que é opcional em vez de encher a tela de asteriscos.',
      codigo: `
<Field label="LinkedIn" optional>
  <Input placeholder="linkedin.com/in/perfil" />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="LinkedIn" optional>
            <Input placeholder="linkedin.com/in/perfil" />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Com tooltip na label',
      descricao: 'Para uma explicação que nem todo mundo precisa ler. O botão de informação recebe foco e abre a dica também pelo teclado.',
      codigo: `
<Field label="Nota mínima de aderência" labelTooltip="Vagas abaixo desta nota saem da sua lista.">
  <Input type="number" min={0} max={100} defaultValue={70} />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="Nota mínima de aderência" labelTooltip="Vagas abaixo desta nota saem da sua lista.">
            <Input type="number" min={0} max={100} defaultValue={70} />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Com Input dentro',
      descricao: 'O Input lê o id, a mensagem e o estado de erro do Field. Não precisa repetir nada.',
      codigo: `
<Field label="E-mail" description="Use o e-mail que está no seu currículo." required>
  <Input type="email" placeholder="nome@exemplo.com" />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="E-mail" description="Use o e-mail que está no seu currículo." required>
            <Input type="email" placeholder="nome@exemplo.com" />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Com InputArea dentro',
      codigo: `
<Field label="Texto da vaga" description="Quanto mais completo, mais precisa a análise.">
  <InputArea rows={4} placeholder="Cole o texto da vaga" />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="Texto da vaga" description="Quanto mais completo, mais precisa a análise.">
            <InputArea rows={4} placeholder="Cole o texto da vaga" />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Com Select dentro',
      descricao: 'O Select também lê o Field: o rótulo, a mensagem e o erro ficam ligados ao botão que abre a lista. Envie sem escolher para ver o erro.',
      codigo: `
<Field label="Senioridade" description="Ajusta o tom das sugestões de texto." error={faltou ? 'Escolha a senioridade da vaga.' : undefined}>
  <Select options={senioridades} value={nivel} onValueChange={setNivel} placeholder="Selecione a senioridade" />
</Field>
`,
      Preview: ComSelect,
    },
  ],
  diretrizes: [
    {
      titulo: 'Rótulo sempre visível',
      texto: 'O placeholder some quando a pessoa digita, então não serve de rótulo. Escreva o rótulo como um nome curto: "Cargo desejado", e não "Digite aqui o cargo".',
    },
    {
      titulo: 'Descrição ou erro, nunca os dois',
      texto: 'A mensagem de erro ocupa o lugar da descrição. Por isso ela precisa dizer sozinha o que fazer: "Informe o cargo para o Fitcheck comparar com a vaga", e não só "Campo inválido".',
    },
    {
      titulo: 'Obrigatório e opcional',
      texto: 'Marque o que é minoria. Se quase tudo é obrigatório, use optional nos poucos campos livres. Se quase tudo é opcional, use required nos poucos obrigatórios.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'O Field renderiza um label de verdade, ligado ao controle por htmlFor. Com Input, InputArea, InputGroup, SensitiveInput e Select, o id é gerado e repassado pelo contexto. Com um controle que não lê o Field, como um input nativo, passe o mesmo id aos dois.',
    },
    {
      titulo: 'Associação de erro',
      texto: [
        'A mensagem visível, seja descrição ou erro, é ligada ao controle por aria-describedby. Em erro, o controle também recebe aria-invalid.',
        'A mensagem de erro tem role="alert": quando ela aparece depois de uma tentativa de envio, o leitor de tela anuncia na hora.',
      ],
    },
    {
      titulo: 'Tooltip do rótulo',
      texto: 'A dica fica num botão próprio, fora do label, com nome acessível "Mais informações sobre" e o texto do rótulo. Abre no foco e no hover e fecha com Esc.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Vai ao botão de informação, quando existe, e depois ao controle.'],
          ['Esc', 'Fecha a dica do rótulo.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Field',
      props: [
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo do campo, ligado ao controle.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo do controle. Some enquanto houver erro.' },
        { nome: 'error', tipo: 'ReactNode | true | { message, match }', descricao: 'Erro do campo. Texto aparece sempre; true marca inválido sem mensagem; o objeto só aparece quando match vale.' },
        { nome: 'required', tipo: 'boolean', padrao: 'false', descricao: 'Põe o asterisco no rótulo e repassa required ao controle.' },
        { nome: 'optional', tipo: 'boolean', padrao: 'false', descricao: 'Escreve "(opcional)" depois do rótulo.' },
        { nome: 'labelTooltip', tipo: 'ReactNode', descricao: 'Dica num botão de informação ao lado do rótulo.' },
        { nome: 'labelAside', tipo: 'ReactNode', descricao: 'Conteúdo à direita da linha do rótulo.' },
        { nome: 'counter', tipo: 'ReactNode', descricao: 'Conteúdo à direita do rodapé, como um contador de caracteres.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Apaga rótulo e descrição e desabilita o controle de dentro.' },
        { nome: 'id', tipo: 'string', descricao: 'Id do controle. Sem ele, o Field gera um.' },
        { nome: 'labelAs', tipo: "'label' | 'span'", padrao: "'label'", descricao: 'span para grupos, que são nomeados por aria-labelledby.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
        { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'O controle.' },
      ],
    },
  ],
}
