import { Sms } from 'iconsax-react'
import { useState } from 'react'
import { Field } from '../../components/Field'
import { Input } from '../../components/Input'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[360px]'

function Controlado() {
  const [cargo, setCargo] = useState('Product Designer Pleno')
  return (
    <div className={coluna}>
      <Input
        label="Cargo desejado"
        value={cargo}
        onChange={(evento) => setCargo(evento.target.value)}
        description={cargo.trim() ? `O Fitcheck vai procurar por "${cargo.trim()}" no texto da vaga.` : 'Digite um cargo.'}
      />
    </div>
  )
}

function ErroComoString() {
  const [email, setEmail] = useState('camila@exemplo')
  const valido = /^\S+@\S+\.\S+$/.test(email)
  return (
    <div className={coluna}>
      <Input
        label="E-mail"
        type="email"
        value={email}
        onChange={(evento) => setEmail(evento.target.value)}
        description="Enviamos a análise pronta para este endereço."
        error={valido ? undefined : 'Digite um e-mail completo, como nome@exemplo.com.'}
      />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'input',
  titulo: 'Input',
  descricao: 'Campo de texto de uma linha, com rótulo, descrição e erro já ligados.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <div className={coluna}>
        <Input label="Cargo desejado" placeholder="Product Designer Pleno" description="Como aparece no título da vaga." />
      </div>
    ),
    codigo: `<Input label="Cargo desejado" placeholder="Product Designer Pleno" description="Como aparece no título da vaga." />`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[240px]">
      <Input label="E-mail" type="email" leftIcon={Sms} placeholder="nome@exemplo.com" />
    </div>
  ),
  instalacao: {
    principal: `import { Input } from '@/ds'`,
    granular: `import { Input } from '@/ds/components/Input'`,
  },
  uso: `
import { Input } from '@/ds'

export function CampoDeEmail() {
  return <Input label="E-mail" type="email" name="email" autoComplete="email" required />
}
`,
  quandoUsar: [
    'Para um texto curto de uma linha: cargo, e-mail, nome, cidade.',
    'Para um número digitado, com type="number" ou inputMode="numeric".',
    'Para uma busca simples, com leftIcon.',
  ],
  quandoNaoUsar: [
    'Para um texto de várias linhas, como a descrição da vaga: use InputArea.',
    'Para um campo com botão, prefixo fixo ou tecla de atalho na mesma caixa: use InputGroup.',
    'Para CPF, telefone e outros dados que ficam ocultos: use SensitiveInput.',
    'Para escolher entre opções conhecidas: use Select, Radio ou Checkbox.',
  ],
  exemplos: [
    {
      titulo: 'Com Field',
      descricao: 'Sem label próprio, o Input usa o rótulo, a descrição e o erro do Field em volta.',
      codigo: `
<Field label="E-mail" description="Use o e-mail que está no seu currículo.">
  <Input type="email" placeholder="nome@exemplo.com" />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="E-mail" description="Use o e-mail que está no seu currículo.">
            <Input type="email" placeholder="nome@exemplo.com" />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Sem label',
      descricao: 'Só quando o contexto já deixa claro o que digitar, como uma busca. O aria-label é obrigatório: sem ele o campo fica sem nome para leitores de tela.',
      codigo: `<Input aria-label="Buscar nas suas análises" placeholder="Buscar por cargo ou empresa" />`,
      Preview: () => (
        <div className={coluna}>
          <Input aria-label="Buscar nas suas análises" placeholder="Buscar por cargo ou empresa" />
        </div>
      ),
    },
    {
      titulo: 'Label e descrição',
      codigo: `<Input label="Cargo desejado" description="Como aparece no título da vaga." placeholder="Product Designer Pleno" />`,
      Preview: () => (
        <div className={coluna}>
          <Input label="Cargo desejado" description="Como aparece no título da vaga." placeholder="Product Designer Pleno" />
        </div>
      ),
    },
    {
      titulo: 'Erro como string',
      descricao: 'Um texto em error aparece enquanto for passado, no lugar da descrição. Complete o e-mail para o erro sair.',
      codigo: `
<Input
  label="E-mail"
  type="email"
  value={email}
  onChange={(evento) => setEmail(evento.target.value)}
  description="Enviamos a análise pronta para este endereço."
  error={valido ? undefined : 'Digite um e-mail completo, como nome@exemplo.com.'}
/>
`,
      Preview: ErroComoString,
    },
    {
      titulo: 'Erro como objeto',
      descricao: 'Com { message, match }, a mensagem segue a validação nativa do navegador. Digite algo que não é e-mail e saia do campo.',
      codigo: `
<Input
  label="E-mail"
  type="email"
  required
  error={{ message: 'Isso não parece um e-mail. Confira o endereço.', match: 'typeMismatch' }}
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Input
            label="E-mail"
            type="email"
            required
            defaultValue="camila"
            description="Saia do campo para validar."
            error={{ message: 'Isso não parece um e-mail. Confira o endereço.', match: 'typeMismatch' }}
          />
        </div>
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'Alturas de 28, 32, 40 e 48px. O base é o padrão dos formulários; o xs serve a barras de ferramentas e tabelas.',
      codigo: `
<Input size="xs" aria-label="Cargo, tamanho xs" placeholder="xs" />
<Input size="sm" aria-label="Cargo, tamanho sm" placeholder="sm" />
<Input size="base" aria-label="Cargo, tamanho base" placeholder="base" />
<Input size="lg" aria-label="Cargo, tamanho lg" placeholder="lg" />
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-12`}>
          <Input size="xs" aria-label="Cargo, tamanho xs" placeholder="xs" />
          <Input size="sm" aria-label="Cargo, tamanho sm" placeholder="sm" />
          <Input size="base" aria-label="Cargo, tamanho base" placeholder="base" />
          <Input size="lg" aria-label="Cargo, tamanho lg" placeholder="lg" />
        </div>
      ),
    },
    {
      titulo: 'Desabilitado',
      descricao: 'Sai do caminho do Tab e não é enviado no formulário. Para um valor que a pessoa ainda precisa ler e copiar, use readOnly.',
      codigo: `
<Input label="Cargo desejado" defaultValue="Product Designer Pleno" disabled />
<Input label="E-mail da conta" defaultValue="camila@exemplo.com" readOnly />
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-16`}>
          <Input label="Cargo desejado" defaultValue="Product Designer Pleno" disabled />
          <Input label="E-mail da conta" defaultValue="camila@exemplo.com" readOnly />
        </div>
      ),
    },
    {
      titulo: 'Opcional',
      codigo: `<Input label="LinkedIn" optional placeholder="linkedin.com/in/perfil" />`,
      Preview: () => (
        <div className={coluna}>
          <Input label="LinkedIn" optional placeholder="linkedin.com/in/perfil" />
        </div>
      ),
    },
    {
      titulo: 'Label com tooltip',
      codigo: `<Input label="Cargo desejado" labelTooltip="Use o título da vaga, e não o seu cargo atual." placeholder="Product Designer Pleno" />`,
      Preview: () => (
        <div className={coluna}>
          <Input label="Cargo desejado" labelTooltip="Use o título da vaga, e não o seu cargo atual." placeholder="Product Designer Pleno" />
        </div>
      ),
    },
    {
      titulo: 'Controlado',
      descricao: 'Com value e onChange, o valor vive no estado de quem usa.',
      codigo: `
const [cargo, setCargo] = useState('Product Designer Pleno')

<Input
  label="Cargo desejado"
  value={cargo}
  onChange={(evento) => setCargo(evento.target.value)}
  description={\`O Fitcheck vai procurar por "\${cargo}" no texto da vaga.\`}
/>
`,
      Preview: Controlado,
    },
  ],
  diretrizes: [
    {
      titulo: 'Placeholder é exemplo, não instrução',
      texto: 'Use o placeholder para mostrar o formato esperado: "nome@exemplo.com". O que a pessoa precisa saber para preencher vai na descrição, que não some.',
    },
    {
      titulo: 'Valide na hora certa',
      texto: 'Mostre o erro quando a pessoa sai do campo ou tenta enviar, e não a cada tecla. Depois que o erro apareceu, tire-o assim que o valor ficar certo.',
    },
    {
      titulo: 'Ajude o teclado do celular',
      texto: 'Passe type, inputMode e autoComplete: type="email" abre o teclado com arroba e autoComplete="email" deixa o navegador preencher.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Todo Input precisa de nome: label, um Field em volta ou aria-label. Em desenvolvimento, o console avisa quando falta. O placeholder não conta como nome.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'A descrição e o erro são ligados ao input por aria-describedby. Em erro, o input recebe aria-invalid e a mensagem é anunciada por role="alert".',
    },
    {
      titulo: 'Obrigatório',
      texto: 'required põe o asterisco no rótulo, só visual, e o atributo required no input, que é o que o leitor de tela anuncia.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao campo. O campo desabilitado é pulado.'],
          ['Enter', 'Envia o formulário em volta.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Input',
      props: [
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo em cima do campo. Sem ele, use um Field em volta ou aria-label.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo. Some enquanto houver erro.' },
        { nome: 'error', tipo: 'ReactNode | true | { message, match }', descricao: 'Texto, true para só marcar inválido, ou objeto que segue a validade nativa (match: "typeMismatch", "valueMissing"…).' },
        { nome: 'size', tipo: "'xs' | 'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Altura de 28, 32, 40 ou 48px.' },
        { nome: 'optional', tipo: 'boolean', padrao: 'false', descricao: 'Escreve "(opcional)" depois do rótulo.' },
        { nome: 'labelTooltip', tipo: 'ReactNode', descricao: 'Dica num botão de informação ao lado do rótulo.' },
        { nome: 'leftIcon', tipo: 'Icon', descricao: 'Ícone iconsax decorativo à esquerda.' },
        { nome: 'suffix', tipo: 'ReactNode', descricao: 'Texto curto à direita, como uma unidade.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o indicador à direita e marca aria-busy.' },
        { nome: 'boxClassName', tipo: 'string', descricao: 'Classes da caixa. className vai para o contêiner do campo.' },
        { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos: type, value, onChange, disabled, readOnly, required, placeholder.' },
      ],
    },
  ],
}
