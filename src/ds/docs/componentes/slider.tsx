import { useState } from 'react'
import { Slider } from '../../components/Slider'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[400px]'

function NotaMinima() {
  const [nota, setNota] = useState(70)
  return (
    <div className={coluna}>
      <Slider label="Nota mínima de aderência" value={nota} onValueChange={setNota} showValue="label" description="Vagas abaixo desta nota saem da sua lista." />
    </div>
  )
}

function Intervalo() {
  const [faixa, setFaixa] = useState<[number, number]>([60, 90])
  return (
    <div className={`${coluna} flex flex-col gap-12`}>
      <Slider
        range
        label="Faixa de aderência"
        value={faixa}
        onValueChange={setFaixa}
        minDistance={5}
        showValue="label"
        thumbLabels={['Nota mínima', 'Nota máxima']}
      />
      <p aria-live="polite" className="text-ds-legenda text-ds-subtle">
        Mostrando vagas com nota de {faixa[0]} a {faixa[1]}.
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'slider',
  titulo: 'Slider',
  descricao: 'Escolhe um valor, ou um intervalo, arrastando um polegar sobre uma faixa.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: NotaMinima,
    codigo: `
const [nota, setNota] = useState(70)

<Slider label="Nota mínima de aderência" value={nota} onValueChange={setNota} showValue="label" description="Vagas abaixo desta nota saem da sua lista." />
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[220px]">
      <Slider label="Nota mínima" defaultValue={70} showValue="label" />
    </div>
  ),
  instalacao: {
    principal: `import { Slider } from '@/ds'`,
    granular: `import { Slider } from '@/ds/components/Slider'`,
  },
  uso: `
import { Slider } from '@/ds'

export function FiltroDeNota() {
  const [nota, setNota] = useState(70)
  return <Slider label="Nota mínima de aderência" value={nota} onValueChange={setNota} showValue="label" />
}
`,
  quandoUsar: [
    'Para um valor aproximado dentro de uma faixa conhecida, como a nota mínima de aderência.',
    'Para um filtro em que a pessoa quer ver o resultado mudar enquanto arrasta.',
    'Para um intervalo com início e fim, usando range.',
  ],
  quandoNaoUsar: [
    'Para um número exato, como um salário: use Input com type="number".',
    'Para poucas opções com nome, como Júnior, Pleno e Sênior: use Radio ou Select.',
    'Para mostrar um progresso que a pessoa não controla: use um medidor ou barra de progresso.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'De 0 a 100, de um em um. O valor aparece num balão ao arrastar e no foco por teclado.',
      codigo: `<Slider label="Nota mínima de aderência" defaultValue={70} />`,
      Preview: () => (
        <div className={coluna}>
          <Slider label="Nota mínima de aderência" defaultValue={70} />
        </div>
      ),
    },
    {
      titulo: 'Com valor visível',
      descricao: 'showValue="label" escreve o valor ao lado do rótulo, sempre à vista. "always" mantém o balão fixo sobre o polegar.',
      codigo: `
<Slider label="Nota mínima de aderência" value={nota} onValueChange={setNota} showValue="label" />
<Slider label="Nota mínima de aderência" defaultValue={86} showValue="always" formatValue={(valor) => \`\${valor}/100\`} />
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-32`}>
          <NotaMinima />
          <Slider label="Nota mínima de aderência" defaultValue={86} showValue="always" formatValue={(valor) => `${valor}/100`} />
        </div>
      ),
    },
    {
      titulo: 'Passos',
      descricao: 'Com step, o polegar para só nos valores permitidos. marks desenha um traço por passo.',
      codigo: `<Slider label="Nota mínima de aderência" defaultValue={70} step={10} marks showValue="label" />`,
      Preview: () => (
        <div className={coluna}>
          <Slider label="Nota mínima de aderência" defaultValue={70} step={10} marks showValue="label" />
        </div>
      ),
    },
    {
      titulo: 'Intervalo',
      descricao: 'Com range, o valor é o par [início, fim]. Um polegar não passa do outro, e minDistance mantém a folga entre eles.',
      codigo: `
const [faixa, setFaixa] = useState<[number, number]>([60, 90])

<Slider
  range
  label="Faixa de aderência"
  value={faixa}
  onValueChange={setFaixa}
  minDistance={5}
  showValue="label"
  thumbLabels={['Nota mínima', 'Nota máxima']}
/>
`,
      Preview: Intervalo,
    },
    {
      titulo: 'Desabilitado',
      codigo: `<Slider label="Nota mínima de aderência" defaultValue={70} showValue="label" disabled />`,
      Preview: () => (
        <div className={coluna}>
          <Slider label="Nota mínima de aderência" defaultValue={70} showValue="label" disabled />
        </div>
      ),
    },
    {
      titulo: 'Com marcas',
      descricao: 'Uma lista em marks põe traços e rótulos só nos valores que importam.',
      codigo: `
<Slider
  label="Nota mínima de aderência"
  defaultValue={70}
  marks={[
    { value: 0, label: '0' },
    { value: 50, label: 'Metade' },
    { value: 100, label: '100' },
  ]}
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Slider
            label="Nota mínima de aderência"
            defaultValue={70}
            marks={[
              { value: 0, label: '0' },
              { value: 50, label: 'Metade' },
              { value: 100, label: '100' },
            ]}
          />
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Valor sempre à vista em filtros',
      texto: 'Quando o número importa, use showValue="label". O balão que só aparece ao arrastar serve a ajustes em que a posição já diz o bastante.',
    },
    {
      titulo: 'Passo do tamanho da decisão',
      texto: 'Um passo de 1 em uma faixa de 0 a 100 pede precisão que ninguém tem com o dedo. Se a diferença entre 70 e 71 não muda nada, use passos de 5 ou 10.',
    },
    {
      titulo: 'Diga o que os extremos significam',
      texto: 'Use marcas com rótulo quando 0 e 100 não se explicam sozinhos, ou quando há um valor de referência no meio do caminho.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Passe label ou aria-label. No intervalo, o rótulo nomeia o grupo, e cada polegar tem o nome dado em thumbLabels: "Nota mínima" e "Nota máxima".',
    },
    {
      titulo: 'Papel e valor',
      texto: 'Cada polegar é um input range nativo, anunciado como controle deslizante com valor mínimo, máximo e atual. formatValue também alimenta aria-valuetext: "86/100".',
    },
    {
      titulo: 'Papel de grupo',
      texto: 'Com range, os dois polegares ficam num elemento com role="group", nomeado pelo rótulo.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Vai ao polegar. No intervalo, cada polegar é uma parada.'],
          ['Seta para a direita ou para cima', 'Aumenta um passo.'],
          ['Seta para a esquerda ou para baixo', 'Diminui um passo.'],
          ['Page Up e Page Down', 'Aumenta e diminui em saltos maiores.'],
          ['Home e End', 'Vai ao mínimo e ao máximo. No intervalo, até onde o outro polegar deixa.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'O polegar cresce um pouco ao arrastar e o balão entra com mola. Com a preferência por menos movimento, sobra só o fade.',
    },
  ],
  api: [
    {
      nome: 'Slider',
      props: [
        { nome: 'value', tipo: 'number | [number, number]', descricao: 'Valor controlado. Com range, o par [início, fim].' },
        { nome: 'defaultValue', tipo: 'number | [number, number]', descricao: 'Valor inicial, sem controle. O padrão é min, ou [min, max] no intervalo.' },
        { nome: 'onValueChange', tipo: '(value) => void', descricao: 'Recebe o número ou o par a cada mudança.' },
        { nome: 'range', tipo: 'boolean', padrao: 'false', descricao: 'Dois polegares, para escolher um intervalo.' },
        { nome: 'min', tipo: 'number', padrao: '0', descricao: 'Menor valor.' },
        { nome: 'max', tipo: 'number', padrao: '100', descricao: 'Maior valor.' },
        { nome: 'step', tipo: 'number', padrao: '1', descricao: 'Tamanho do passo.' },
        { nome: 'minDistance', tipo: 'number', padrao: '0', descricao: 'Só com range: distância mínima entre os polegares.' },
        { nome: 'thumbLabels', tipo: '[string, string]', padrao: "['Início', 'Fim']", descricao: 'Só com range: nome acessível de cada polegar.' },
        { nome: 'showValue', tipo: "'drag' | 'always' | 'label' | 'never'", padrao: "'drag'", descricao: 'Onde o valor aparece: balão ao arrastar, balão fixo, ao lado do rótulo ou em lugar nenhum.' },
        { nome: 'formatValue', tipo: '(value: number) => string', descricao: 'Formata o valor na tela e para leitores de tela.' },
        { nome: 'marks', tipo: 'boolean | (number | { value, label })[]', padrao: 'false', descricao: 'Régua embaixo do trilho. true marca cada passo.' },
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo em cima do controle.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo.' },
        { nome: 'size', tipo: "'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Polegar de 16, 20 ou 24px.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o controle.' },
        { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos, como name.' },
      ],
    },
  ],
}
