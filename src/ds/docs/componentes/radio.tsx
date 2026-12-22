import { useState } from 'react'
import { Radio } from '../../components/Radio'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[420px]'

function Planos() {
  const [plano, setPlano] = useState('gratis')
  return (
    <div className={coluna}>
      <Radio.Group legend="Escolha o plano" appearance="card" value={plano} onValueChange={setPlano}>
        <Radio.Item value="gratis" label="Grátis" description="R$ 0 · 3 análises por dia" />
        <Radio.Item value="pro" label="Pro" description="R$ 24/mês, ou R$ 19/mês no plano anual" />
      </Radio.Group>
    </div>
  )
}

function ComErro() {
  const [plano, setPlano] = useState<string>()
  return (
    <div className={coluna}>
      <Radio.Group
        legend="Escolha o plano"
        description="Você pode trocar depois."
        error={plano ? undefined : 'Escolha um plano para continuar.'}
        value={plano}
        onValueChange={setPlano}
        required
      >
        <Radio.Item value="gratis" label="Grátis" />
        <Radio.Item value="pro" label="Pro" />
      </Radio.Group>
    </div>
  )
}

function Controlado() {
  const [cobranca, setCobranca] = useState('mensal')
  return (
    <div className={`${coluna} flex flex-col gap-16`}>
      <Radio.Group legend="Cobrança do plano Pro" orientation="horizontal" value={cobranca} onValueChange={setCobranca}>
        <Radio.Item value="mensal" label="Mensal" />
        <Radio.Item value="anual" label="Anual" />
      </Radio.Group>
      <p aria-live="polite" className="text-ds-legenda text-ds-subtle">
        {cobranca === 'mensal' ? 'Pro por R$ 24/mês.' : 'Pro por R$ 19/mês, cobrado uma vez por ano.'}
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'radio',
  titulo: 'Radio',
  descricao: 'Escolhe uma opção só entre várias que ficam todas à vista.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: Planos,
    codigo: `
<Radio.Group legend="Escolha o plano" appearance="card" value={plano} onValueChange={setPlano}>
  <Radio.Item value="gratis" label="Grátis" description="R$ 0 · 3 análises por dia" />
  <Radio.Item value="pro" label="Pro" description="R$ 24/mês, ou R$ 19/mês no plano anual" />
</Radio.Group>
`,
  },
  Vitrine: () => (
    <Radio.Group legend="Plano" hideLegend defaultValue="gratis">
      <Radio.Item value="gratis" label="Grátis" />
      <Radio.Item value="pro" label="Pro" />
    </Radio.Group>
  ),
  instalacao: {
    principal: `import { Radio } from '@/ds'`,
    granular: `import { Radio } from '@/ds/components/Radio'`,
  },
  uso: `
import { Radio } from '@/ds'

export function EscolhaDoPlano() {
  const [plano, setPlano] = useState('gratis')
  return (
    <Radio.Group legend="Escolha o plano" value={plano} onValueChange={setPlano}>
      <Radio.Item value="gratis" label="Grátis" />
      <Radio.Item value="pro" label="Pro" />
    </Radio.Group>
  )
}
`,
  quandoUsar: [
    'Para uma escolha única entre duas a cinco opções que vale a pena comparar lado a lado.',
    'Para uma escolha com consequência, como o plano, em que ver todas as opções ajuda a decidir.',
    'Para opções com descrição, usando os cartões.',
  ],
  quandoNaoUsar: [
    'Para marcar várias opções: use Checkbox.',
    'Para mais de cinco ou seis opções: use Select.',
    'Para ligar e desligar uma coisa só: use Switch ou um Checkbox.',
    'Para trocar a visão da tela, e não um dado do formulário: use Tabs.',
  ],
  exemplos: [
    {
      titulo: 'Grupo básico',
      descricao: 'Radio.Group dá a pergunta e guarda o valor; cada Radio.Item é uma opção.',
      codigo: `
<Radio.Group legend="Escolha o plano" defaultValue="gratis">
  <Radio.Item value="gratis" label="Grátis" />
  <Radio.Item value="pro" label="Pro" />
</Radio.Group>
`,
      Preview: () => (
        <div className={coluna}>
          <Radio.Group legend="Escolha o plano" defaultValue="gratis">
            <Radio.Item value="gratis" label="Grátis" />
            <Radio.Item value="pro" label="Pro" />
          </Radio.Group>
        </div>
      ),
    },
    {
      titulo: 'Horizontal',
      descricao: 'Para duas ou três opções curtas. Em tela estreita, as opções quebram para a linha de baixo.',
      codigo: `
<Radio.Group legend="Cobrança do plano Pro" orientation="horizontal" defaultValue="mensal">
  <Radio.Item value="mensal" label="Mensal" />
  <Radio.Item value="anual" label="Anual" />
</Radio.Group>
`,
      Preview: () => (
        <div className={coluna}>
          <Radio.Group legend="Cobrança do plano Pro" orientation="horizontal" defaultValue="mensal">
            <Radio.Item value="mensal" label="Mensal" />
            <Radio.Item value="anual" label="Anual" />
          </Radio.Group>
        </div>
      ),
    },
    {
      titulo: 'Com descrição',
      descricao: 'A descrição de cada opção é lida depois do rótulo dela.',
      codigo: `
<Radio.Group legend="Escolha o plano" defaultValue="gratis">
  <Radio.Item value="gratis" label="Grátis" description="R$ 0 · 3 análises por dia" />
  <Radio.Item value="pro" label="Pro" description="R$ 24/mês, ou R$ 19/mês no plano anual" />
</Radio.Group>
`,
      Preview: () => (
        <div className={coluna}>
          <Radio.Group legend="Escolha o plano" defaultValue="gratis">
            <Radio.Item value="gratis" label="Grátis" description="R$ 0 · 3 análises por dia" />
            <Radio.Item value="pro" label="Pro" description="R$ 24/mês, ou R$ 19/mês no plano anual" />
          </Radio.Group>
        </div>
      ),
    },
    {
      titulo: 'Desabilitado',
      descricao: 'O grupo inteiro, com disabled no Group, ou uma opção só, com disabled no Item. As setas pulam a opção desabilitada.',
      codigo: `
<Radio.Group legend="Cobrança do plano Pro" defaultValue="mensal">
  <Radio.Item value="mensal" label="Mensal" />
  <Radio.Item value="anual" label="Anual" description="Indisponível no momento." disabled />
</Radio.Group>

<Radio.Group legend="Escolha o plano" defaultValue="gratis" disabled>
  <Radio.Item value="gratis" label="Grátis" />
  <Radio.Item value="pro" label="Pro" />
</Radio.Group>
`,
      Preview: () => (
        <div className={`${coluna} flex flex-col gap-24`}>
          <Radio.Group legend="Cobrança do plano Pro" defaultValue="mensal">
            <Radio.Item value="mensal" label="Mensal" />
            <Radio.Item value="anual" label="Anual" description="Indisponível no momento." disabled />
          </Radio.Group>
          <Radio.Group legend="Escolha o plano" defaultValue="gratis" disabled>
            <Radio.Item value="gratis" label="Grátis" />
            <Radio.Item value="pro" label="Pro" />
          </Radio.Group>
        </div>
      ),
    },
    {
      titulo: 'Erro',
      descricao: 'O erro entra no lugar da descrição e pinta a borda dos círculos. Escolha uma opção para ele sair.',
      codigo: `
<Radio.Group
  legend="Escolha o plano"
  description="Você pode trocar depois."
  error={plano ? undefined : 'Escolha um plano para continuar.'}
  value={plano}
  onValueChange={setPlano}
  required
>
  <Radio.Item value="gratis" label="Grátis" />
  <Radio.Item value="pro" label="Pro" />
</Radio.Group>
`,
      Preview: ComErro,
    },
    {
      titulo: 'Radio Card',
      descricao: 'Com appearance="card", o cartão inteiro é clicável e ganha a borda da marca quando escolhido.',
      codigo: `
<Radio.Group legend="Escolha o plano" appearance="card" value={plano} onValueChange={setPlano}>
  <Radio.Item value="gratis" label="Grátis" description="R$ 0 · 3 análises por dia" />
  <Radio.Item value="pro" label="Pro" description="R$ 24/mês, ou R$ 19/mês no plano anual" />
</Radio.Group>
`,
      Preview: Planos,
    },
    {
      titulo: 'Legenda oculta',
      descricao: 'Quando um título da tela já faz a pergunta, hideLegend esconde a legenda e mantém o nome do grupo para leitores de tela.',
      codigo: `
<Radio.Group legend="Cobrança do plano Pro" hideLegend orientation="horizontal" defaultValue="anual">
  <Radio.Item value="mensal" label="Mensal" />
  <Radio.Item value="anual" label="Anual" />
</Radio.Group>
`,
      Preview: () => (
        <div className={coluna}>
          <Radio.Group legend="Cobrança do plano Pro" hideLegend orientation="horizontal" defaultValue="anual">
            <Radio.Item value="mensal" label="Mensal" />
            <Radio.Item value="anual" label="Anual" />
          </Radio.Group>
        </div>
      ),
    },
    {
      titulo: 'Controlado',
      descricao: 'Com value e onValueChange, a escolha vive no estado de quem usa e pode mudar o resto da tela.',
      codigo: `
const [cobranca, setCobranca] = useState('mensal')

<Radio.Group legend="Cobrança do plano Pro" orientation="horizontal" value={cobranca} onValueChange={setCobranca}>
  <Radio.Item value="mensal" label="Mensal" />
  <Radio.Item value="anual" label="Anual" />
</Radio.Group>
<p aria-live="polite">{cobranca === 'mensal' ? 'Pro por R$ 24/mês.' : 'Pro por R$ 19/mês, cobrado uma vez por ano.'}</p>
`,
      Preview: Controlado,
    },
  ],
  diretrizes: [
    {
      titulo: 'Comece com uma opção marcada',
      texto: 'Sempre que houver um padrão seguro, marque-o de saída. Um grupo sem escolha obriga a pessoa a agir e não deixa voltar ao estado vazio.',
    },
    {
      titulo: 'Ordem das opções',
      texto: 'Ponha a opção mais comum ou a mais barata primeiro. Em planos, siga a ordem de preço.',
    },
    {
      titulo: 'Cartão para decisão que pesa',
      texto: 'Use o Radio Card quando cada opção precisa de uma linha de explicação, como preço e limite. Para opções de uma palavra, o Radio simples ocupa menos.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Papel de grupo',
      texto: 'Radio.Group renderiza um fieldset com role="radiogroup", nomeado pela legenda por aria-labelledby. Com hideLegend, a legenda continua no HTML.',
    },
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Cada Radio.Item precisa de label. O rótulo envolve o input nativo, então clicar no texto, ou no cartão, escolhe a opção.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'A descrição e o erro do grupo são ligados ao radiogroup por aria-describedby. Em erro, o grupo recebe aria-invalid e a mensagem é anunciada por role="alert".',
    },
    {
      titulo: 'Teclado',
      texto: 'O grupo tem uma parada só no Tab: a opção marcada ou, sem nenhuma, a primeira. Dentro dele, as setas levam o foco de opção em opção e escolhem a que recebe o foco.',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Entra no grupo, na opção marcada, e sai dele.'],
          ['Seta para baixo ou para a direita', 'Vai para a próxima opção e a escolhe. Da última, volta à primeira.'],
          ['Seta para cima ou para a esquerda', 'Vai para a opção anterior e a escolhe. Da primeira, vai à última.'],
          ['Espaço', 'Escolhe a opção em foco, se ainda não estiver marcada.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Radio.Group',
      props: [
        { nome: 'legend', tipo: 'ReactNode', obrigatoria: true, descricao: 'Pergunta ou título do grupo.' },
        { nome: 'hideLegend', tipo: 'boolean', padrao: 'false', descricao: 'Esconde a legenda da tela e a mantém para leitores de tela.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo das opções. Some enquanto houver erro.' },
        { nome: 'error', tipo: 'ReactNode | true', descricao: 'Erro do grupo. Entra no lugar da descrição.' },
        { nome: 'value', tipo: 'string', descricao: 'Opção escolhida, controlada.' },
        { nome: 'defaultValue', tipo: 'string', descricao: 'Opção escolhida no início, sem controle.' },
        { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado ao escolher.' },
        { nome: 'orientation', tipo: "'vertical' | 'horizontal'", padrao: "'vertical'", descricao: 'Direção das opções.' },
        { nome: 'appearance', tipo: "'default' | 'card'", padrao: "'default'", descricao: 'card desenha cada opção como um cartão clicável.' },
        { nome: 'controlFirst', tipo: 'boolean', padrao: 'true', descricao: 'Com false, o rótulo vem antes do círculo.' },
        { nome: 'size', tipo: "'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Círculo de 16, 20 ou 24px.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Desabilita todas as opções.' },
        { nome: 'required', tipo: 'boolean', padrao: 'false', descricao: 'Asterisco na legenda e aria-required no grupo.' },
        { nome: 'name', tipo: 'string', descricao: 'Nome enviado no formulário. Sem ele, o grupo gera um.' },
      ],
    },
    {
      nome: 'Radio.Item',
      props: [
        { nome: 'value', tipo: 'string', obrigatoria: true, descricao: 'Valor da opção.' },
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo ao lado do círculo.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Linha de apoio embaixo do rótulo.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Desabilita só esta opção.' },
        { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos do input de rádio.' },
      ],
    },
  ],
}
