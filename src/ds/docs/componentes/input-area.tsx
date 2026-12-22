import { useState } from 'react'
import { InputArea } from '../../components/InputArea'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[420px]'
const MINIMO = 80

function ComErro() {
  const [texto, setTexto] = useState('Vaga de Product Designer Pleno.')
  const curto = texto.trim().length < MINIMO
  return (
    <div className={coluna}>
      <InputArea
        label="Texto da vaga"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        description="Inclua requisitos e responsabilidades."
        error={curto ? `Cole a vaga inteira: faltam ${MINIMO - texto.trim().length} caracteres para a análise ter o que comparar.` : undefined}
        showCount
      />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'input-area',
  titulo: 'InputArea',
  descricao: 'Campo de texto de várias linhas, que pode crescer com o conteúdo.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela'],
  principal: {
    Preview: () => (
      <div className={coluna}>
        <InputArea label="Texto da vaga" placeholder="Cole o texto da vaga" description="Quanto mais completo, mais precisa a análise." />
      </div>
    ),
    codigo: `<InputArea label="Texto da vaga" placeholder="Cole o texto da vaga" description="Quanto mais completo, mais precisa a análise." />`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[240px]">
      <InputArea aria-label="Texto da vaga" rows={3} placeholder="Cole o texto da vaga" />
    </div>
  ),
  instalacao: {
    principal: `import { InputArea } from '@/ds'`,
    granular: `import { InputArea } from '@/ds/components/InputArea'`,
  },
  uso: `
import { InputArea } from '@/ds'

export function CampoDaVaga() {
  return <InputArea label="Texto da vaga" name="vaga" placeholder="Cole o texto da vaga" autoResize minRows={4} maxRows={12} />
}
`,
  quandoUsar: [
    'Para texto longo ou colado: a descrição da vaga, um resumo profissional, uma experiência.',
    'Para uma resposta em que quebra de linha faz sentido.',
    'Para um campo de mensagem que começa pequeno e cresce, com autoResize.',
  ],
  quandoNaoUsar: [
    'Para um texto de uma linha, como cargo ou e-mail: use Input.',
    'Para texto com formatação, como negrito e listas: o InputArea guarda só texto puro.',
    'Para mostrar um texto que não se edita: use um parágrafo ou um bloco de código.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      codigo: `<InputArea label="Texto da vaga" placeholder="Cole o texto da vaga" />`,
      Preview: () => (
        <div className={coluna}>
          <InputArea label="Texto da vaga" placeholder="Cole o texto da vaga" />
        </div>
      ),
    },
    {
      titulo: 'Linhas',
      descricao: 'rows define a altura inicial. A pessoa ainda pode puxar a alça para aumentar.',
      codigo: `
<InputArea label="Resumo profissional" rows={2} />
<InputArea label="Texto da vaga" rows={6} placeholder="Cole o texto da vaga" />
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-16`}>
          <InputArea label="Resumo profissional" rows={2} />
          <InputArea label="Texto da vaga" rows={6} placeholder="Cole o texto da vaga" />
        </div>
      ),
    },
    {
      titulo: 'Erro',
      descricao: 'O erro entra no lugar da descrição. Continue digitando até passar de 80 caracteres para ele sair.',
      codigo: `
<InputArea
  label="Texto da vaga"
  value={texto}
  onChange={(evento) => setTexto(evento.target.value)}
  description="Inclua requisitos e responsabilidades."
  error={curto ? 'Cole a vaga inteira para a análise ter o que comparar.' : undefined}
  showCount
/>
`,
      Preview: ComErro,
    },
    {
      titulo: 'Tamanhos',
      descricao: 'Os mesmos quatro tamanhos do Input, para os dois ficarem alinhados lado a lado.',
      codigo: `
<InputArea size="xs" rows={2} aria-label="Observação, tamanho xs" placeholder="xs" />
<InputArea size="sm" rows={2} aria-label="Observação, tamanho sm" placeholder="sm" />
<InputArea size="base" rows={2} aria-label="Observação, tamanho base" placeholder="base" />
<InputArea size="lg" rows={2} aria-label="Observação, tamanho lg" placeholder="lg" />
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-12`}>
          <InputArea size="xs" rows={2} aria-label="Observação, tamanho xs" placeholder="xs" />
          <InputArea size="sm" rows={2} aria-label="Observação, tamanho sm" placeholder="sm" />
          <InputArea size="base" rows={2} aria-label="Observação, tamanho base" placeholder="base" />
          <InputArea size="lg" rows={2} aria-label="Observação, tamanho lg" placeholder="lg" />
        </div>
      ),
    },
    {
      titulo: 'Desabilitado',
      codigo: `<InputArea label="Texto da vaga" defaultValue="Product Designer Pleno · Nubank" disabled />`,
      Preview: () => (
        <div className={coluna}>
          <InputArea label="Texto da vaga" defaultValue="Product Designer Pleno · Nubank" disabled />
        </div>
      ),
    },
    {
      titulo: 'Auto-resize com minRows e maxRows',
      descricao: 'O campo começa com duas linhas, cresce a cada quebra e, depois de seis, passa a rolar por dentro.',
      codigo: `<InputArea label="Texto da vaga" placeholder="Cole o texto da vaga" autoResize minRows={2} maxRows={6} />`,
      Preview: () => (
        <div className={coluna}>
          <InputArea
            label="Texto da vaga"
            placeholder="Cole o texto da vaga"
            autoResize
            minRows={2}
            maxRows={6}
            defaultValue={'Product Designer Pleno · Nubank\nRequisitos: Figma, Pesquisa, Métricas e Acessibilidade.'}
          />
        </div>
      ),
    },
    {
      titulo: 'Sem label',
      descricao: 'Sem rótulo visível, o aria-label é obrigatório. Reserve para telas em que o campo é o único assunto.',
      codigo: `<InputArea aria-label="Texto da vaga" placeholder="Cole o texto da vaga" />`,
      Preview: () => (
        <div className={coluna}>
          <InputArea aria-label="Texto da vaga" placeholder="Cole o texto da vaga" />
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Altura que combina com a resposta',
      texto: 'A altura inicial diz quanto texto se espera. Duas linhas para uma observação, seis ou mais para a vaga inteira.',
    },
    {
      titulo: 'Limite à vista',
      texto: 'Quando há limite de caracteres, use showCount com maxLength, para a pessoa ver quanto falta antes de bater no teto.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Passe label, um Field em volta ou aria-label. Em desenvolvimento, o console avisa quando falta.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'A descrição e o erro são ligados ao campo por aria-describedby. Em erro, o campo recebe aria-invalid e a mensagem é anunciada por role="alert".',
    },
    {
      titulo: 'Contador',
      texto: 'O contador é só visual. O limite continua valendo pelo atributo maxLength, que o leitor de tela conhece.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao campo e, de novo, sai dele. Tab não insere tabulação.'],
          ['Enter', 'Quebra a linha.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'InputArea',
      props: [
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo em cima do campo. Sem ele, use um Field em volta ou aria-label.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo. Some enquanto houver erro.' },
        { nome: 'error', tipo: 'ReactNode | true | { message, match }', descricao: 'Erro do campo, como no Input.' },
        { nome: 'size', tipo: "'xs' | 'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Texto e folga interna.' },
        { nome: 'rows', tipo: 'number', padrao: '3', descricao: 'Altura inicial, em linhas.' },
        { nome: 'autoResize', tipo: 'boolean', padrao: 'false', descricao: 'Cresce com o texto e tira a alça de redimensionar.' },
        { nome: 'minRows', tipo: 'number', descricao: 'Com autoResize, a altura mínima em linhas. Sem ele, vale rows.' },
        { nome: 'maxRows', tipo: 'number', descricao: 'Com autoResize, o teto em linhas. Passou disso, o campo rola.' },
        { nome: 'showCount', tipo: 'boolean', padrao: 'false', descricao: 'Contador de caracteres no rodapé. Com maxLength, mostra "usados / limite".' },
        { nome: 'optional', tipo: 'boolean', padrao: 'false', descricao: 'Escreve "(opcional)" depois do rótulo.' },
        { nome: 'labelTooltip', tipo: 'ReactNode', descricao: 'Dica num botão de informação ao lado do rótulo.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o indicador no canto e marca aria-busy.' },
        { nome: 'boxClassName', tipo: 'string', descricao: 'Classes da caixa. className vai para o contêiner do campo.' },
        { nome: '...textarea', tipo: 'TextareaHTMLAttributes', descricao: 'Aceita os atributos nativos: value, onChange, disabled, readOnly, maxLength, placeholder.' },
      ],
    },
  ],
}
