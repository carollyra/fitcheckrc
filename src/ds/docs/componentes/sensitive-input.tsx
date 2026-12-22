import { useState } from 'react'
import { Field } from '../../components/Field'
import { SensitiveInput } from '../../components/SensitiveInput'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[320px]'

function ComErro() {
  const [cpf, setCpf] = useState('123.456.789')
  const incompleto = cpf.length < 14
  return (
    <div className={coluna}>
      <SensitiveInput
        label="CPF"
        mask="cpf"
        value={cpf}
        onValueChange={setCpf}
        defaultVisible
        description="Só você vê este dado."
        error={incompleto ? `Faltam ${11 - cpf.replace(/\D/g, '').length} dígitos no CPF.` : undefined}
      />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'sensitive-input',
  titulo: 'SensitiveInput',
  descricao: 'Campo para dado sensível: o valor fica oculto até a pessoa pedir para ver.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela'],
  principal: {
    Preview: () => (
      <div className={coluna}>
        <SensitiveInput label="CPF" mask="cpf" defaultValue="123.456.789-09" description="Só você vê este dado." />
      </div>
    ),
    codigo: `<SensitiveInput label="CPF" mask="cpf" defaultValue="123.456.789-09" description="Só você vê este dado." />`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[220px]">
      <SensitiveInput label="CPF" mask="cpf" defaultValue="123.456.789-09" />
    </div>
  ),
  instalacao: {
    principal: `import { SensitiveInput } from '@/ds'`,
    granular: `import { SensitiveInput } from '@/ds/components/SensitiveInput'`,
  },
  uso: `
import { SensitiveInput } from '@/ds'

export function CampoDoCpf() {
  const [cpf, setCpf] = useState('')
  return <SensitiveInput label="CPF" mask="cpf" value={cpf} onValueChange={setCpf} />
}
`,
  quandoUsar: [
    'Para dado pessoal que não deve ficar à mostra numa tela compartilhada: CPF, telefone, data de nascimento.',
    'Para mostrar um dado já salvo, somente leitura, com botão de copiar.',
    'Para digitar um dado com formato fixo, com a máscara aplicada enquanto a pessoa digita.',
  ],
  quandoNaoUsar: [
    'Para senha de acesso: use um Input com type="password" e autoComplete, que conversa com o gerenciador de senhas.',
    'Para dado público do currículo, como cargo e cidade: use Input.',
    'Para esconder um valor que a pessoa não pode ver nunca: não o envie para a tela.',
  ],
  exemplos: [
    {
      titulo: 'CPF',
      descricao: 'A máscara 000.000.000-00 entra sozinha. O valor começa oculto, e o botão do olho mostra e esconde.',
      codigo: `<SensitiveInput label="CPF" mask="cpf" defaultValue="123.456.789-09" />`,
      Preview: () => (
        <div className={coluna}>
          <SensitiveInput label="CPF" mask="cpf" defaultValue="123.456.789-09" />
        </div>
      ),
    },
    {
      titulo: 'Telefone',
      descricao: 'Máscara (00) 00000-0000. Qualquer outro formato pode ser passado como texto, em que cada 0 é um dígito.',
      codigo: `<SensitiveInput label="Telefone" mask="telefone" defaultValue="(11) 91234-5678" defaultVisible />`,
      Preview: () => (
        <div className={coluna}>
          <SensitiveInput label="Telefone" mask="telefone" defaultValue="(11) 91234-5678" defaultVisible />
        </div>
      ),
    },
    {
      titulo: 'Com Field',
      descricao: 'Dentro de um Field, o rótulo e a descrição vêm dele. Use subject para o botão dizer o que mostra.',
      codigo: `
<Field label="CPF do titular" description="Como está no seu documento.">
  <SensitiveInput mask="cpf" subject="CPF do titular" />
</Field>
`,
      Preview: () => (
        <div className={coluna}>
          <Field label="CPF do titular" description="Como está no seu documento.">
            <SensitiveInput mask="cpf" subject="CPF do titular" placeholder="000.000.000-00" />
          </Field>
        </div>
      ),
    },
    {
      titulo: 'Somente leitura com cópia',
      descricao: 'O botão de copiar leva o valor inteiro para a área de transferência, mesmo com ele oculto, e avisa quando copiou.',
      codigo: `<SensitiveInput label="CPF" mask="cpf" value="123.456.789-09" readOnly copyable />`,
      Preview: () => (
        <div className={coluna}>
          <SensitiveInput label="CPF" mask="cpf" value="123.456.789-09" readOnly copyable />
        </div>
      ),
    },
    {
      titulo: 'Desabilitado',
      codigo: `<SensitiveInput label="CPF" mask="cpf" defaultValue="123.456.789-09" disabled />`,
      Preview: () => (
        <div className={coluna}>
          <SensitiveInput label="CPF" mask="cpf" defaultValue="123.456.789-09" disabled />
        </div>
      ),
    },
    {
      titulo: 'Erro',
      descricao: 'O erro entra no lugar da descrição. Complete os 11 dígitos para ele sair.',
      codigo: `
<SensitiveInput
  label="CPF"
  mask="cpf"
  value={cpf}
  onValueChange={setCpf}
  description="Só você vê este dado."
  error={incompleto ? 'Faltam dígitos no CPF.' : undefined}
/>
`,
      Preview: ComErro,
    },
  ],
  diretrizes: [
    {
      titulo: 'Diga por que pede',
      texto: 'Dado sensível pede explicação. Use a descrição para dizer para que ele serve e quem vai ver.',
    },
    {
      titulo: 'Oculto por padrão',
      texto: 'O valor começa escondido. Só comece com ele à mostra, com defaultVisible, quando a pessoa está digitando pela primeira vez e precisa conferir.',
    },
    {
      titulo: 'Exemplos fictícios',
      texto: 'Em telas de demonstração e na documentação, use valores claramente inventados, como 123.456.789-09 e (11) 91234-5678.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Passe label, um Field em volta ou aria-label. O nome do dado também entra nos botões: "Mostrar CPF", "Copiar CPF". Sem label em texto, informe subject.',
    },
    {
      titulo: 'Botão de mostrar e ocultar',
      texto: 'É um botão com aria-pressed, verdadeiro enquanto o valor está à mostra. O rótulo muda junto com o estado: "Mostrar CPF" quando oculto, "Ocultar CPF" quando visível.',
    },
    {
      titulo: 'Cópia',
      texto: 'Depois de copiar, uma região com role="status" anuncia "CPF copiado". Se o navegador negar o acesso à área de transferência, a mesma região explica o que fazer.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'A descrição e o erro são ligados ao input por aria-describedby. Em erro, o input recebe aria-invalid e a mensagem é anunciada por role="alert".',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Vai ao campo, depois ao botão de copiar, quando existe, e ao de mostrar.'],
          ['Enter ou Espaço', 'No botão do olho, mostra ou oculta o valor. No de copiar, copia.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'SensitiveInput',
      props: [
        { nome: 'value', tipo: 'string', descricao: 'Valor controlado, já com a máscara.' },
        { nome: 'defaultValue', tipo: 'string', descricao: 'Valor inicial, sem controle.' },
        { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Recebe o valor com a máscara aplicada.' },
        { nome: 'mask', tipo: "'cpf' | 'telefone' | string", descricao: 'Máscara pronta ou um padrão próprio, em que cada 0 é um dígito: "00000-000".' },
        { nome: 'visible', tipo: 'boolean', descricao: 'Valor à mostra, controlado.' },
        { nome: 'defaultVisible', tipo: 'boolean', padrao: 'false', descricao: 'Começa com o valor à mostra.' },
        { nome: 'onVisibleChange', tipo: '(visible: boolean) => void', descricao: 'Chamado ao mostrar ou ocultar.' },
        { nome: 'copyable', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o botão de copiar.' },
        { nome: 'subject', tipo: 'string', descricao: 'Nome do dado nos rótulos dos botões. Sem ele, usa o label quando é texto.' },
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo em cima do campo.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo. Some enquanto houver erro.' },
        { nome: 'error', tipo: 'ReactNode | true | { message, match }', descricao: 'Erro do campo, como no Input.' },
        { nome: 'size', tipo: "'xs' | 'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Altura da caixa.' },
        { nome: 'optional', tipo: 'boolean', padrao: 'false', descricao: 'Escreve "(opcional)" depois do rótulo.' },
        { nome: 'labelTooltip', tipo: 'ReactNode', descricao: 'Dica num botão de informação ao lado do rótulo.' },
        { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos: disabled, readOnly, required, placeholder, name.' },
      ],
    },
  ],
}
