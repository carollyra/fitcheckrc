import { useState } from 'react'
import { DatePicker, DatePickerField, type DateRange } from '../../components/DatePicker'
import type { ComponenteDoc } from '../tipos'

const curto = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' })
const longo = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

const legenda = 'text-center text-ds-legenda text-ds-subtle'
const pilha = 'flex max-w-full flex-col items-center gap-12'

function Unico() {
  const [data, setData] = useState<Date | null>(new Date(2026, 11, 21))
  return (
    <div className={pilha}>
      <DatePicker aria-label="Data da análise" value={data} onValueChange={setData} />
      <p role="status" className={legenda}>
        {data ? `Análise de ${longo.format(data)}` : 'Nenhuma data escolhida.'}
      </p>
    </div>
  )
}

function Multiplo() {
  const [datas, setDatas] = useState([new Date(2026, 11, 3), new Date(2026, 11, 10), new Date(2026, 11, 17)])
  return (
    <div className={pilha}>
      <DatePicker mode="multiple" aria-label="Dias de entrevista" defaultMonth={new Date(2026, 11, 1)} value={datas} onValueChange={setDatas} />
      <p role="status" className={legenda}>
        {datas.length > 0 ? `Entrevistas em ${datas.map((data) => curto.format(data)).join(', ')}` : 'Nenhum dia marcado.'}
      </p>
    </div>
  )
}

function Intervalo() {
  const [periodo, setPeriodo] = useState<DateRange>({ from: new Date(2026, 11, 1), to: new Date(2026, 11, 21) })
  return (
    <div className={pilha}>
      <DatePicker mode="range" numberOfMonths={2} aria-label="Período das análises" value={periodo} onValueChange={setPeriodo} />
      <p role="status" className={legenda}>
        {periodo.from && periodo.to
          ? `Análises de ${curto.format(periodo.from)} a ${longo.format(periodo.to)}`
          : periodo.from
            ? 'Escolha o fim do período.'
            : 'Escolha o começo do período.'}
      </p>
    </div>
  )
}

function ComPopover() {
  const [periodo, setPeriodo] = useState<DateRange>({ from: new Date(2026, 11, 1), to: new Date(2026, 11, 21) })
  return (
    <div className="flex w-full max-w-[320px] flex-col gap-20">
      <DatePickerField label="Data da entrevista" placeholder="Escolha o dia" description="O calendário fecha ao escolher." />
      <DatePickerField mode="range" label="Período das análises" value={periodo} onValueChange={setPeriodo} />
    </div>
  )
}

function ComPresets() {
  const [hoje] = useState(() => new Date())
  const [periodo, setPeriodo] = useState<DateRange>({ from: null, to: null })
  return (
    <div className={pilha}>
      <DatePicker
        mode="range"
        aria-label="Período do histórico"
        value={periodo}
        onValueChange={setPeriodo}
        max={hoje}
        presets={[
          { label: 'Hoje', value: { from: hoje, to: hoje } },
          { label: 'Últimos 7 dias', value: { from: new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - 6), to: hoje } },
          { label: 'Este mês', value: { from: new Date(hoje.getFullYear(), hoje.getMonth(), 1), to: hoje } },
        ]}
      />
      <p role="status" className={legenda}>
        {periodo.from && periodo.to ? `Histórico de ${curto.format(periodo.from)} a ${longo.format(periodo.to)}` : 'Escolha um atalho ou marque o período no calendário.'}
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'date-picker',
  titulo: 'DatePicker',
  descricao: 'Calendário para escolher uma data, várias ou um intervalo.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: Intervalo,
    codigo: `
const [periodo, setPeriodo] = useState<DateRange>({
  from: new Date(2026, 11, 1),
  to: new Date(2026, 11, 21),
})

<DatePicker mode="range" numberOfMonths={2} aria-label="Período das análises" value={periodo} onValueChange={setPeriodo} />
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[240px]">
      <DatePickerField aria-label="Data da análise" defaultValue={new Date(2026, 11, 21)} />
    </div>
  ),
  instalacao: {
    principal: `import { DatePicker, DatePickerField } from '@/ds'`,
    granular: `import { DatePicker, DatePickerField } from '@/ds/components/DatePicker'`,
  },
  uso: `
import { DatePicker } from '@/ds'

export function DataDaAnalise() {
  const [data, setData] = useState<Date | null>(null)
  return <DatePicker aria-label="Data da análise" value={data} onValueChange={setData} />
}
`,
  quandoUsar: [
    'Para filtrar o histórico por período: "análises de 1 a 21 de dezembro".',
    'Para marcar um dia próximo, em que ver a semana ajuda: a data de uma entrevista.',
    'Com DatePickerField, quando o calendário não pode ocupar espaço fixo na tela.',
  ],
  quandoNaoUsar: [
    'Para datas distantes e conhecidas de cor, como a de nascimento: um Input com máscara é mais rápido.',
    'Para escolher só mês e ano: dois Select resolvem.',
    'Para períodos fixos (7, 30, 90 dias) sem data exata: use Select ou SegmentedControl.',
  ],
  exemplos: [
    {
      titulo: 'Único',
      descricao: 'O modo padrão. Clicar em outro dia troca a escolha. O dia de hoje leva um ponto embaixo do número.',
      codigo: `
const [data, setData] = useState<Date | null>(new Date(2026, 11, 21))

<DatePicker aria-label="Data da análise" value={data} onValueChange={setData} />
`,
      Preview: Unico,
    },
    {
      titulo: 'Múltiplo',
      descricao: 'Com mode="multiple", cada clique marca ou desmarca um dia. O valor volta em ordem cronológica.',
      codigo: `
const [datas, setDatas] = useState([new Date(2026, 11, 3), new Date(2026, 11, 10), new Date(2026, 11, 17)])

<DatePicker mode="multiple" aria-label="Dias de entrevista" value={datas} onValueChange={setDatas} />
`,
      Preview: Multiplo,
    },
    {
      titulo: 'Intervalo com dois meses lado a lado',
      descricao: 'Com mode="range", o primeiro clique marca o começo e o segundo, o fim. numberOfMonths={2} mostra dois meses; em telas estreitas, um fica embaixo do outro.',
      codigo: `
const [periodo, setPeriodo] = useState<DateRange>({
  from: new Date(2026, 11, 1),
  to: new Date(2026, 11, 21),
})

<DatePicker mode="range" numberOfMonths={2} aria-label="Período das análises" value={periodo} onValueChange={setPeriodo} />
`,
      Preview: Intervalo,
    },
    {
      titulo: 'Limites mín/máx',
      descricao: 'Dias fora de min e max ficam apagados e não podem ser escolhidos. As setas de mês param no limite.',
      codigo: `
<DatePicker
  aria-label="Data da análise"
  defaultValue={new Date(2026, 11, 15)}
  min={new Date(2026, 11, 1)}
  max={new Date(2026, 11, 21)}
/>
`,
      Preview: () => (
        <DatePicker aria-label="Data da análise" defaultValue={new Date(2026, 11, 15)} min={new Date(2026, 11, 1)} max={new Date(2026, 11, 21)} />
      ),
    },
    {
      titulo: 'Dropdown de mês e ano',
      descricao: 'captionLayout="dropdown" troca o título por seletores, para pular vários meses de uma vez. Os anos vão de min a max.',
      codigo: `
<DatePicker
  captionLayout="dropdown"
  aria-label="Início no cargo atual"
  defaultValue={new Date(2026, 11, 21)}
  min={new Date(2015, 0, 1)}
  max={new Date(2026, 11, 31)}
/>
`,
      Preview: () => (
        <DatePicker captionLayout="dropdown" aria-label="Início no cargo atual" defaultValue={new Date(2026, 11, 21)} min={new Date(2015, 0, 1)} max={new Date(2026, 11, 31)} />
      ),
    },
    {
      titulo: 'Com popover',
      descricao: 'DatePickerField é um campo que abre o calendário num painel. Fecha ao escolher a data, ou o fim do intervalo, e devolve o foco ao campo.',
      codigo: `
<DatePickerField label="Data da entrevista" placeholder="Escolha o dia" description="O calendário fecha ao escolher." />

<DatePickerField mode="range" label="Período das análises" value={periodo} onValueChange={setPeriodo} />
`,
      Preview: ComPopover,
    },
    {
      titulo: 'Presets',
      descricao: 'presets coloca atalhos ao lado do calendário. O atalho que bate com o valor atual fica marcado.',
      codigo: `
const hoje = new Date()

<DatePicker
  mode="range"
  aria-label="Período do histórico"
  value={periodo}
  onValueChange={setPeriodo}
  max={hoje}
  presets={[
    { label: 'Hoje', value: { from: hoje, to: hoje } },
    { label: 'Últimos 7 dias', value: { from: new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - 6), to: hoje } },
    { label: 'Este mês', value: { from: new Date(hoje.getFullYear(), hoje.getMonth(), 1), to: hoje } },
  ]}
/>
`,
      Preview: ComPresets,
    },
  ],
  secoes: [
    {
      titulo: 'Idioma e semana',
      topicos: [
        {
          titulo: 'Português do Brasil por padrão',
          texto: 'Os nomes de mês e de dia saem do Intl.DateTimeFormat com o idioma pt-BR, sem biblioteca de datas. A semana começa no domingo. Para outro idioma, passe locale, como "en-US".',
        },
        {
          titulo: 'Valores',
          texto: 'O componente trabalha com objetos Date no fuso do navegador e só olha dia, mês e ano: a hora é ignorada.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Comece no mês certo',
      texto: 'O calendário abre no mês da data escolhida ou, sem ela, no mês atual. Se a tarefa aponta para outro período, use defaultMonth.',
    },
    {
      titulo: 'Diga o período por extenso',
      texto: 'Perto do calendário, repita a escolha em texto: "Análises de 1 a 21 de dezembro de 2026". Confirma o que foi marcado e serve a quem não vê as cores.',
    },
    {
      titulo: 'Atalhos para o que se repete',
      texto: 'Se a maioria escolhe "Últimos 7 dias", ofereça como preset em vez de pedir dois cliques no calendário.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nome do calendário',
      texto: 'Passe aria-label dizendo para que serve a data ("Período das análises"). No DatePickerField, o label faz esse papel e o campo anuncia o rótulo junto com a data escolhida.',
    },
    {
      titulo: 'Grade',
      texto: 'Cada mês é uma tabela com role grid, nomeada pelo título do mês. Os cabeçalhos trazem o nome inteiro do dia da semana. Cada dia é um botão com a data por extenso ("segunda-feira, 21 de dezembro de 2026"), aria-pressed quando escolhido, aria-current="date" no dia de hoje e aria-disabled fora dos limites.',
    },
    {
      titulo: 'Regiões vivas',
      texto: 'O título do mês é anunciado ao trocar de mês. Uma região com role status diz a data ou o intervalo escolhido e, no intervalo, pede o fim depois do começo.',
    },
    {
      titulo: 'Teclado',
      texto: 'Só um dia por vez fica no caminho do Tab; as setas andam pela grade e trocam de mês sozinhas nas bordas.',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Setas para a esquerda / direita', 'Dia anterior ou seguinte.'],
          ['Setas para cima / baixo', 'Mesmo dia da semana anterior ou seguinte.'],
          ['Home / End', 'Domingo ou sábado da semana.'],
          ['PageUp / PageDown', 'Mesmo dia do mês anterior ou seguinte.'],
          ['Shift + PageUp / PageDown', 'Mesmo dia do ano anterior ou seguinte.'],
          ['Enter ou Espaço', 'Escolhe o dia em foco.'],
          ['Seta para baixo, Enter ou Espaço no campo', 'No DatePickerField, abre o calendário.'],
          ['Esc', 'No DatePickerField, fecha o calendário e devolve o foco ao campo.'],
        ],
      },
    },
    {
      titulo: 'Além da cor',
      texto: 'O dia escolhido muda de fundo e de peso; hoje tem um ponto; dias bloqueados ficam apagados e com cursor de proibido. Nenhum estado depende só da cor.',
    },
  ],
  api: [
    {
      nome: 'DatePicker',
      props: [
        { nome: 'mode', tipo: "'single' | 'multiple' | 'range'", padrao: "'single'", descricao: 'Uma data, várias ou um intervalo.' },
        { nome: 'value', tipo: 'Date | null, Date[] ou DateRange', descricao: 'Valor no modo controlado. O formato segue o mode.' },
        { nome: 'defaultValue', tipo: 'Date | null, Date[] ou DateRange', descricao: 'Valor inicial, no modo não controlado.' },
        { nome: 'onValueChange', tipo: '(value) => void', descricao: 'Chamado a cada escolha. No intervalo, to vem null enquanto só o começo foi marcado.' },
        { nome: 'min', tipo: 'Date', descricao: 'Primeiro dia que pode ser escolhido.' },
        { nome: 'max', tipo: 'Date', descricao: 'Último dia que pode ser escolhido.' },
        { nome: 'isDateDisabled', tipo: '(date: Date) => boolean', descricao: 'Bloqueia dias avulsos, como fins de semana.' },
        { nome: 'numberOfMonths', tipo: '1 | 2', padrao: '1', descricao: 'Meses mostrados lado a lado.' },
        { nome: 'captionLayout', tipo: "'label' | 'dropdown'", padrao: "'label'", descricao: 'Título por extenso ou seletores de mês e ano.' },
        { nome: 'defaultMonth', tipo: 'Date', descricao: 'Mês mostrado ao abrir.' },
        { nome: 'presets', tipo: '{ label: string; value }[]', descricao: 'Atalhos ao lado do calendário. O value tem o formato do mode.' },
        { nome: 'locale', tipo: 'string', padrao: "'pt-BR'", descricao: 'Idioma dos nomes de mês e dia.' },
        { nome: 'aria-label', tipo: 'string', padrao: "'Calendário'", descricao: 'Nome do calendário para leitores de tela.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes da moldura.' },
      ],
    },
    {
      nome: 'DatePickerField',
      descricao: 'Campo que abre o calendário. Aceita todas as props do DatePicker e mais estas.',
      props: [
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo. Com ele, o campo monta o próprio Field.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo do campo.' },
        { nome: 'error', tipo: 'FieldError', descricao: 'Mensagem de erro, ou true para só marcar como inválido.' },
        { nome: 'placeholder', tipo: 'string', padrao: "'Escolha uma data'", descricao: 'Texto do campo vazio.' },
        { nome: 'size', tipo: "'xs' | 'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Altura de 28, 32, 40 ou 48px.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o campo.' },
        { nome: 'required', tipo: 'boolean', descricao: 'Marca o rótulo com asterisco.' },
        { nome: 'placement', tipo: "'bottom-start' | 'bottom-end' | 'top-start' | …", padrao: "'bottom-start'", descricao: 'Lado e alinhamento do calendário em relação ao campo.' },
        { nome: 'format', tipo: 'Intl.DateTimeFormatOptions', padrao: "{ day: 'numeric', month: 'short', year: 'numeric' }", descricao: 'Como a data aparece no campo.' },
      ],
    },
    {
      nome: 'DateRange',
      descricao: 'Formato do valor no modo range.',
      props: [
        { nome: 'from', tipo: 'Date | null', descricao: 'Começo do intervalo.', obrigatoria: true },
        { nome: 'to', tipo: 'Date | null', descricao: 'Fim do intervalo. null enquanto só o começo foi escolhido.', obrigatoria: true },
      ],
    },
  ],
}
