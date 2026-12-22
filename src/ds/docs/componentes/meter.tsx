import { Refresh2 } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { Meter } from '../../components/Meter'
import { Slider } from '../../components/Slider'
import type { ComponenteDoc } from '../tipos'

function Faixas() {
  const [nota, setNota] = useState(62)
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-24">
      <Meter value={nota} label="Aderência à vaga" showValue />
      <Slider label="Mude a nota" value={nota} onValueChange={setNota} min={0} max={100} />
      <div className="flex flex-col gap-12">
        <Meter value={38} label="Abaixo de 50" showValue size="sm" />
        <Meter value={62} label="De 50 a 74" showValue size="sm" />
        <Meter value={86} label="75 ou mais" showValue size="sm" />
        <Meter value={86} label="Marca" showValue size="sm" tone="brand" />
      </div>
    </div>
  )
}

function Animado() {
  const [rodada, setRodada] = useState(0)
  return (
    <div className="flex w-full max-w-[360px] flex-col items-start gap-20">
      <div key={rodada} className="flex w-full items-center gap-24">
        <Meter shape="ring" value={86} aria-label="Aderência à vaga" animateOnView />
        <div className="flex min-w-0 flex-1 flex-col gap-12">
          <Meter value={90} label="Palavras-chave" showValue size="sm" animateOnView />
          <Meter value={72} label="Experiências" showValue size="sm" animateOnView />
          <Meter value={44} label="Formato" showValue size="sm" animateOnView />
        </div>
      </div>
      <Button variant="tertiary" size="sm" leftIcon={Refresh2} onClick={() => setRodada((atual) => atual + 1)}>
        Repetir animação
      </Button>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'meter',
  titulo: 'Meter',
  descricao: 'Mostra um valor dentro de um intervalo conhecido, como a aderência do currículo à vaga.',
  grupo: 'Componentes',
  status: ['novo', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <div className="w-full max-w-[360px]">
        <Meter value={86} label="Aderência à vaga" showValue />
      </div>
    ),
    codigo: `<Meter value={86} label="Aderência à vaga" showValue />`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[220px]">
      <Meter value={86} label="Aderência" showValue />
    </div>
  ),
  instalacao: {
    principal: `import { Meter } from '@/ds'`,
    granular: `import { Meter } from '@/ds/components/Meter'`,
  },
  uso: `
import { Meter } from '@/ds'

export function Aderencia({ nota }: { nota: number }) {
  return <Meter value={nota} label="Aderência à vaga" showValue />
}
`,
  quandoUsar: [
    'Para a nota de aderência de um currículo a uma vaga, de 0 a 100.',
    'Para a nota de cada critério da análise: palavras-chave, experiências, formato.',
    'Para qualquer medida com mínimo e máximo conhecidos, como o uso do limite diário de análises.',
  ],
  quandoNaoUsar: [
    'Para uma tarefa em andamento, como o envio de um arquivo: use Progress.',
    'Para um valor que a pessoa ajusta: use Slider.',
    'Para um número sem máximo definido: mostre o número em texto.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Só a barra. Sem rótulo visível, o aria-label é obrigatório.',
      codigo: `<Meter value={86} aria-label="Aderência à vaga" />`,
      Preview: () => (
        <div className="w-full max-w-[360px]">
          <Meter value={86} aria-label="Aderência à vaga" />
        </div>
      ),
    },
    {
      titulo: 'Com rótulo e valor',
      descricao: 'O rótulo nomeia o medidor e showValue mostra o valor em texto. valueText troca o formato, por exemplo para um limite de uso.',
      codigo: `
<Meter value={86} label="Aderência à vaga" showValue />
<Meter
  value={2}
  max={3}
  tone="neutral"
  label="Análises de hoje"
  showValue
  valueText={(valor, maximo) => \`\${valor} de \${maximo} análises\`}
/>
`,
      Preview: () => (
        <div className="flex w-full max-w-[360px] flex-col gap-20">
          <Meter value={86} label="Aderência à vaga" showValue />
          <Meter value={2} max={3} tone="neutral" label="Análises de hoje" showValue valueText={(valor, maximo) => `${valor} de ${maximo} análises`} />
        </div>
      ),
    },
    {
      titulo: 'Tons por faixa',
      descricao: 'No tom auto, a cor segue a faixa: abaixo de 50 é erro, de 50 a 74 é alerta e 75 ou mais é sucesso. O tom brand usa o vinho da marca em qualquer valor.',
      codigo: `
const [nota, setNota] = useState(62)

<Meter value={nota} label="Aderência à vaga" showValue />
<Slider label="Mude a nota" value={nota} onValueChange={setNota} />

<Meter value={38} label="Abaixo de 50" showValue size="sm" />
<Meter value={62} label="De 50 a 74" showValue size="sm" />
<Meter value={86} label="75 ou mais" showValue size="sm" />
<Meter value={86} label="Marca" showValue size="sm" tone="brand" />
`,
      Preview: Faixas,
    },
    {
      titulo: 'Tamanhos',
      descricao: 'Barras de 4, 8 e 12px de altura.',
      codigo: `
<Meter size="sm" value={86} label="Pequeno" />
<Meter size="md" value={86} label="Médio" />
<Meter size="lg" value={86} label="Grande" />
`,
      Preview: () => (
        <div className="flex w-full max-w-[360px] flex-col gap-20">
          <Meter size="sm" value={86} label="Pequeno" />
          <Meter size="md" value={86} label="Médio" />
          <Meter size="lg" value={86} label="Grande" />
        </div>
      ),
    },
    {
      titulo: 'Em anel',
      descricao: 'Com shape="ring", o medidor usa o anel de nota, com o número no centro. Os tamanhos são 48, 80 e 120px.',
      codigo: `
<Meter shape="ring" size="sm" value={38} aria-label="Aderência à vaga" />
<Meter shape="ring" size="md" value={62} label="Aderência" />
<Meter shape="ring" size="lg" value={86} label="Aderência" />
`,
      Preview: () => (
        <div className="flex flex-wrap items-end justify-center gap-32">
          <Meter shape="ring" size="sm" value={38} aria-label="Aderência à vaga" />
          <Meter shape="ring" size="md" value={62} label="Aderência" />
          <Meter shape="ring" size="lg" value={86} label="Aderência" />
        </div>
      ),
    },
    {
      titulo: 'Animado ao entrar na tela',
      descricao: 'Com animateOnView, a barra e o anel enchem a partir do zero quando aparecem, uma vez só. Com a preferência por menos movimento, o valor aparece direto.',
      codigo: `
<Meter shape="ring" value={86} aria-label="Aderência à vaga" animateOnView />
<Meter value={90} label="Palavras-chave" showValue size="sm" animateOnView />
<Meter value={72} label="Experiências" showValue size="sm" animateOnView />
<Meter value={44} label="Formato" showValue size="sm" animateOnView />
`,
      Preview: Animado,
    },
  ],
  secoes: [
    {
      titulo: 'Meter x Progress',
      topicos: [
        {
          titulo: 'Qual usar',
          tabela: {
            colunas: ['', 'Meter', 'Progress'],
            linhas: [
              ['O que mostra', 'Uma medida: quanto vale agora.', 'Uma tarefa: quanto falta para acabar.'],
              ['Papel', 'meter', 'progressbar'],
              ['Estado indeterminado', 'Não existe.', 'Existe, quando não dá para saber o quanto falta.'],
              ['No Fitcheck', 'Nota de aderência e nota por critério.', 'Envio do currículo e andamento da análise.'],
            ],
          },
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Cor não é a única pista',
      texto: 'A faixa muda a cor, mas o valor precisa estar escrito por perto. Use showValue, o anel com o número ou um texto ao lado.',
    },
    {
      titulo: 'Vinho só para a marca',
      texto: 'O tom brand serve para a nota em destaque de uma análise. Em listas e comparações, prefira o tom auto, que ajuda a separar as faixas de relance.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Todo medidor precisa de nome. Com label, o nome vem do texto visível por aria-labelledby. Sem label, passe aria-label.',
    },
    {
      titulo: 'Papel e valores',
      texto: [
        'A barra tem role="meter" com aria-valuenow, aria-valuemin e aria-valuemax. O aria-valuetext lê o valor por extenso, "86 de 100", em vez de uma porcentagem solta.',
        'O texto mostrado por showValue fica escondido do leitor de tela, para o valor não ser lido duas vezes.',
      ],
    },
    {
      titulo: 'Teclado',
      texto: 'O medidor não é interativo e não entra no caminho do Tab. O leitor de tela chega nele pela leitura da página.',
    },
    {
      titulo: 'Movimento',
      texto: 'O enchimento usa só transform e opacity. Com a preferência por menos movimento, a barra e o anel aparecem já no valor final.',
    },
  ],
  api: [
    {
      nome: 'Meter',
      props: [
        { nome: 'value', tipo: 'number', obrigatoria: true, descricao: 'Valor medido, entre min e max.' },
        { nome: 'min', tipo: 'number', padrao: '0', descricao: 'Menor valor do intervalo.' },
        { nome: 'max', tipo: 'number', padrao: '100', descricao: 'Maior valor do intervalo.' },
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo visível. Sem ele, informe aria-label.' },
        { nome: 'showValue', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o valor em texto ao lado do rótulo. Só na barra.' },
        { nome: 'valueText', tipo: '(value: number, max: number) => string', padrao: '"86 de 100"', descricao: 'Texto do valor, lido pelo leitor de tela e mostrado com showValue. Só na barra.' },
        { nome: 'tone', tipo: "'auto' | 'brand' | 'neutral' | 'success' | 'warning' | 'danger'", padrao: "'auto'", descricao: 'Cor do preenchimento. auto escolhe pela faixa.' },
        { nome: 'thresholds', tipo: '[number, number]', padrao: '[50, 75]', descricao: 'Limites entre as faixas baixa, média e alta, em porcentagem do intervalo.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Barra de 4, 8 ou 12px; anel de 48, 80 ou 120px.' },
        { nome: 'shape', tipo: "'bar' | 'ring'", padrao: "'bar'", descricao: 'Barra ou anel. O anel mostra o valor numa escala de 0 a 100.' },
        { nome: 'animateOnView', tipo: 'boolean', padrao: 'false', descricao: 'Enche a partir do zero quando entra na tela, uma vez.' },
        { nome: 'aria-label', tipo: 'string', descricao: 'Nome do medidor quando não há label.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
  ],
}
