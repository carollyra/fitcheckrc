import { useState } from 'react'
import { Button } from '../../components/Button'
import { Checkbox } from '../../components/Checkbox'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[420px]'

const melhorias = [
  { value: 'palavras-chave', label: 'Palavras-chave', descricao: 'Termos da vaga que faltam no currículo.' },
  { value: 'resumo', label: 'Resumo', descricao: 'O parágrafo de abertura.' },
  { value: 'experiencias', label: 'Experiências', descricao: 'Resultados e verbos de ação.' },
  { value: 'formatacao', label: 'Formatação', descricao: 'Ordem das seções e leitura rápida.' },
]

function Grupo() {
  const [marcados, setMarcados] = useState(['palavras-chave', 'resumo'])
  return (
    <div className={coluna}>
      <Checkbox.Group legend="O que você quer melhorar?" description="Marque quantas quiser." value={marcados} onValueChange={setMarcados}>
        {melhorias.map((item) => (
          <Checkbox.Item key={item.value} value={item.value} label={item.label} />
        ))}
      </Checkbox.Group>
    </div>
  )
}

function Indeterminado() {
  const [marcados, setMarcados] = useState(['palavras-chave'])
  const todos = marcados.length === melhorias.length
  return (
    <div className="flex flex-col gap-12">
      <Checkbox
        label="Melhorar tudo"
        checked={todos}
        indeterminate={marcados.length > 0 && !todos}
        onCheckedChange={(marcar) => setMarcados(marcar ? melhorias.map((item) => item.value) : [])}
      />
      <div className="pl-[30px]">
        <Checkbox.Group legend="Partes do currículo" hideLegend value={marcados} onValueChange={setMarcados}>
          {melhorias.map((item) => (
            <Checkbox.Item key={item.value} value={item.value} label={item.label} />
          ))}
        </Checkbox.Group>
      </div>
    </div>
  )
}

function ComErro() {
  const [aceito, setAceito] = useState(false)
  const [tentou, setTentou] = useState(true)
  return (
    <form
      noValidate
      className="flex flex-col items-start gap-16"
      onSubmit={(evento) => {
        evento.preventDefault()
        setTentou(true)
      }}
    >
      <Checkbox
        label="Li e aceito os termos de uso"
        checked={aceito}
        onCheckedChange={setAceito}
        required
        error={tentou && !aceito ? 'Aceite os termos para criar a conta.' : undefined}
      />
      <Button type="submit" size="sm" variant="tertiary">
        Criar conta
      </Button>
    </form>
  )
}

function GrupoComErro() {
  const [marcados, setMarcados] = useState<string[]>([])
  return (
    <div className={coluna}>
      <Checkbox.Group
        legend="O que você quer melhorar?"
        description="Marque quantas quiser."
        error={marcados.length === 0 ? 'Escolha pelo menos uma parte do currículo.' : undefined}
        value={marcados}
        onValueChange={setMarcados}
        required
      >
        {melhorias.map((item) => (
          <Checkbox.Item key={item.value} value={item.value} label={item.label} />
        ))}
      </Checkbox.Group>
    </div>
  )
}

function Cartoes({ orientation }: { orientation: 'vertical' | 'horizontal' }) {
  const [marcados, setMarcados] = useState(['palavras-chave'])
  const itens = orientation === 'horizontal' ? melhorias.slice(0, 2) : melhorias
  return (
    <div className={orientation === 'horizontal' ? 'w-full max-w-[560px]' : coluna}>
      <Checkbox.Group legend="O que você quer melhorar?" appearance="card" orientation={orientation} value={marcados} onValueChange={setMarcados}>
        {itens.map((item) => (
          <Checkbox.Item key={item.value} value={item.value} label={item.label} description={item.descricao} />
        ))}
      </Checkbox.Group>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'checkbox',
  titulo: 'Checkbox',
  descricao: 'Marca uma opção, ou várias de uma lista, que só vale ao enviar o formulário.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: Grupo,
    codigo: `
<Checkbox.Group legend="O que você quer melhorar?" description="Marque quantas quiser." value={marcados} onValueChange={setMarcados}>
  <Checkbox.Item value="palavras-chave" label="Palavras-chave" />
  <Checkbox.Item value="resumo" label="Resumo" />
  <Checkbox.Item value="experiencias" label="Experiências" />
  <Checkbox.Item value="formatacao" label="Formatação" />
</Checkbox.Group>
`,
  },
  Vitrine: () => (
    <div className="flex flex-col gap-10">
      <Checkbox label="Palavras-chave" defaultChecked />
      <Checkbox label="Resumo" defaultChecked />
      <Checkbox label="Experiências" />
    </div>
  ),
  instalacao: {
    principal: `import { Checkbox } from '@/ds'`,
    granular: `import { Checkbox } from '@/ds/components/Checkbox'`,
  },
  uso: `
import { Checkbox } from '@/ds'

export function Termos() {
  const [aceito, setAceito] = useState(false)
  return <Checkbox label="Li e aceito os termos de uso" checked={aceito} onCheckedChange={setAceito} />
}
`,
  quandoUsar: [
    'Para escolher nenhuma, uma ou várias opções de uma lista curta.',
    'Para um aceite isolado, como os termos de uso.',
    'Para "selecionar tudo" numa lista ou tabela, com o estado indeterminado.',
  ],
  quandoNaoUsar: [
    'Para uma escolha só entre várias: use Radio.',
    'Para ligar e desligar algo com efeito imediato, sem botão de salvar: use Switch.',
    'Para uma lista longa de opções: use um Select ou um campo de busca.',
  ],
  exemplos: [
    {
      titulo: 'Padrão',
      codigo: `<Checkbox label="Receber o resumo semanal por e-mail" />`,
      Preview: () => <Checkbox label="Receber o resumo semanal por e-mail" />,
    },
    {
      titulo: 'Marcado',
      descricao: 'defaultChecked para começar marcado sem controlar; checked com onCheckedChange para controlar.',
      codigo: `<Checkbox label="Palavras-chave" defaultChecked />`,
      Preview: () => <Checkbox label="Palavras-chave" defaultChecked />,
    },
    {
      titulo: 'Indeterminado',
      descricao: 'O traço aparece quando só parte dos itens de baixo está marcada. Clicar nele marca todos.',
      codigo: `
<Checkbox
  label="Melhorar tudo"
  checked={todos}
  indeterminate={marcados.length > 0 && !todos}
  onCheckedChange={(marcar) => setMarcados(marcar ? todosOsValores : [])}
/>
<Checkbox.Group legend="Partes do currículo" hideLegend value={marcados} onValueChange={setMarcados}>
  <Checkbox.Item value="palavras-chave" label="Palavras-chave" />
  <Checkbox.Item value="resumo" label="Resumo" />
  <Checkbox.Item value="experiencias" label="Experiências" />
  <Checkbox.Item value="formatacao" label="Formatação" />
</Checkbox.Group>
`,
      Preview: Indeterminado,
    },
    {
      titulo: 'Label primeiro',
      descricao: 'Com controlFirst={false}, o texto vem antes da caixa. Serve a listas em que as caixas se alinham à direita.',
      codigo: `
<Checkbox label="Palavras-chave" controlFirst={false} className="w-full" defaultChecked />
<Checkbox label="Resumo" controlFirst={false} className="w-full" />
`,
      Preview: () => (
        <div className="flex w-full max-w-[280px] flex-col gap-12">
          <Checkbox label="Palavras-chave" controlFirst={false} className="w-full" defaultChecked />
          <Checkbox label="Resumo" controlFirst={false} className="w-full" />
        </div>
      ),
    },
    {
      titulo: 'Desabilitado',
      codigo: `
<Checkbox label="Formatação" disabled />
<Checkbox label="Palavras-chave" disabled defaultChecked />
`,
      Preview: () => (
        <div className="flex flex-col gap-12">
          <Checkbox label="Formatação" disabled />
          <Checkbox label="Palavras-chave" disabled defaultChecked />
        </div>
      ),
    },
    {
      titulo: 'Erro',
      descricao: 'A mensagem fica embaixo do rótulo e some quando a caixa é marcada.',
      codigo: `
<Checkbox
  label="Li e aceito os termos de uso"
  checked={aceito}
  onCheckedChange={setAceito}
  required
  error={tentou && !aceito ? 'Aceite os termos para criar a conta.' : undefined}
/>
`,
      Preview: ComErro,
    },
    {
      titulo: 'Grupo',
      descricao: 'Checkbox.Group é um fieldset: a legenda é a pergunta, e o valor é a lista dos itens marcados.',
      codigo: `
<Checkbox.Group legend="O que você quer melhorar?" description="Marque quantas quiser." value={marcados} onValueChange={setMarcados}>
  <Checkbox.Item value="palavras-chave" label="Palavras-chave" />
  <Checkbox.Item value="resumo" label="Resumo" />
  <Checkbox.Item value="experiencias" label="Experiências" />
  <Checkbox.Item value="formatacao" label="Formatação" />
</Checkbox.Group>
`,
      Preview: Grupo,
    },
    {
      titulo: 'Grupo com erro',
      descricao: 'O erro do grupo entra no lugar da descrição e pinta a borda de todas as caixas. Marque uma para ele sair.',
      codigo: `
<Checkbox.Group
  legend="O que você quer melhorar?"
  description="Marque quantas quiser."
  error={marcados.length === 0 ? 'Escolha pelo menos uma parte do currículo.' : undefined}
  value={marcados}
  onValueChange={setMarcados}
  required
>
  …
</Checkbox.Group>
`,
      Preview: GrupoComErro,
    },
    {
      titulo: 'Checkbox Card vertical',
      descricao: 'Com appearance="card", o cartão inteiro é clicável e ganha a borda da marca quando marcado.',
      codigo: `
<Checkbox.Group legend="O que você quer melhorar?" appearance="card" value={marcados} onValueChange={setMarcados}>
  <Checkbox.Item value="palavras-chave" label="Palavras-chave" description="Termos da vaga que faltam no currículo." />
  <Checkbox.Item value="resumo" label="Resumo" description="O parágrafo de abertura." />
  <Checkbox.Item value="experiencias" label="Experiências" description="Resultados e verbos de ação." />
  <Checkbox.Item value="formatacao" label="Formatação" description="Ordem das seções e leitura rápida." />
</Checkbox.Group>
`,
      Preview: () => <Cartoes orientation="vertical" />,
    },
    {
      titulo: 'Checkbox Card horizontal',
      descricao: 'Com orientation="horizontal", os cartões dividem a largura e quebram para baixo em telas estreitas.',
      codigo: `
<Checkbox.Group legend="O que você quer melhorar?" appearance="card" orientation="horizontal" value={marcados} onValueChange={setMarcados}>
  <Checkbox.Item value="palavras-chave" label="Palavras-chave" description="Termos da vaga que faltam no currículo." />
  <Checkbox.Item value="resumo" label="Resumo" description="O parágrafo de abertura." />
</Checkbox.Group>
`,
      Preview: () => <Cartoes orientation="horizontal" />,
    },
    {
      titulo: 'Legenda oculta',
      descricao: 'Quando um título da tela já faz a pergunta, hideLegend esconde a legenda e a mantém para leitores de tela.',
      codigo: `
<Checkbox.Group legend="O que você quer melhorar?" hideLegend defaultValue={['resumo']}>
  <Checkbox.Item value="palavras-chave" label="Palavras-chave" />
  <Checkbox.Item value="resumo" label="Resumo" />
</Checkbox.Group>
`,
      Preview: () => (
        <div className={coluna}>
          <Checkbox.Group legend="O que você quer melhorar?" hideLegend defaultValue={['resumo']}>
            <Checkbox.Item value="palavras-chave" label="Palavras-chave" />
            <Checkbox.Item value="resumo" label="Resumo" />
          </Checkbox.Group>
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Rótulo afirmativo',
      texto: 'Escreva o que acontece quando a caixa está marcada: "Receber o resumo semanal". Evite negações, como "Não quero receber", que obrigam a pensar ao contrário.',
    },
    {
      titulo: 'Lista na vertical',
      texto: 'Uma opção por linha é mais fácil de percorrer com os olhos. Use a horizontal só com duas ou três opções curtas, ou com cartões.',
    },
    {
      titulo: 'Checkbox ou Switch',
      texto: 'O Checkbox espera o botão de salvar. Se a mudança vale na hora, o controle certo é o Switch.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'O rótulo envolve o input nativo, então clicar no texto marca a caixa. Sem rótulo visível, como numa tabela, passe aria-label.',
    },
    {
      titulo: 'Papel de grupo',
      texto: 'Checkbox.Group renderiza fieldset e legend, o que dá ao conjunto o papel de grupo com a pergunta como nome. Com hideLegend, a legenda continua no HTML.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'O erro de uma caixa é ligado a ela por aria-describedby. O erro do grupo é ligado ao fieldset, e cada caixa recebe aria-invalid. As mensagens têm role="alert".',
    },
    {
      titulo: 'Indeterminado',
      texto: 'O estado misto é passado ao input nativo, que o anuncia como "parcialmente marcado".',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Vai de uma caixa à outra. Cada caixa é uma parada.'],
          ['Espaço', 'Marca ou desmarca a caixa em foco.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Checkbox',
      props: [
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo ao lado da caixa. Sem ele, passe aria-label.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Linha de apoio embaixo do rótulo.' },
        { nome: 'checked', tipo: 'boolean', descricao: 'Estado controlado.' },
        { nome: 'defaultChecked', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, sem controle.' },
        { nome: 'onCheckedChange', tipo: '(checked: boolean) => void', descricao: 'Chamado ao marcar ou desmarcar.' },
        { nome: 'indeterminate', tipo: 'boolean', padrao: 'false', descricao: 'Estado misto. Tem precedência visual sobre checked.' },
        { nome: 'error', tipo: 'ReactNode | true', descricao: 'Mensagem de erro. Com true, só pinta a borda.' },
        { nome: 'controlFirst', tipo: 'boolean', padrao: 'true', descricao: 'Com false, o rótulo vem antes da caixa.' },
        { nome: 'appearance', tipo: "'default' | 'card'", padrao: "'default'", descricao: 'card desenha a opção como um cartão clicável.' },
        { nome: 'size', tipo: "'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Caixa de 16, 20 ou 24px.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia a caixa e apaga o rótulo.' },
        { nome: '...input', tipo: 'InputHTMLAttributes', descricao: 'Aceita os atributos nativos: name, value, required.' },
      ],
    },
    {
      nome: 'Checkbox.Group',
      props: [
        { nome: 'legend', tipo: 'ReactNode', obrigatoria: true, descricao: 'Pergunta ou título do grupo.' },
        { nome: 'hideLegend', tipo: 'boolean', padrao: 'false', descricao: 'Esconde a legenda da tela e a mantém para leitores de tela.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo das opções. Some enquanto houver erro.' },
        { nome: 'error', tipo: 'ReactNode | true', descricao: 'Erro do grupo. Entra no lugar da descrição.' },
        { nome: 'value', tipo: 'string[]', descricao: 'Valores marcados, controlados.' },
        { nome: 'defaultValue', tipo: 'string[]', padrao: '[]', descricao: 'Valores marcados no início, sem controle.' },
        { nome: 'onValueChange', tipo: '(value: string[]) => void', descricao: 'Recebe a lista nova a cada mudança.' },
        { nome: 'orientation', tipo: "'vertical' | 'horizontal'", padrao: "'vertical'", descricao: 'Direção das opções.' },
        { nome: 'appearance', tipo: "'default' | 'card'", padrao: "'default'", descricao: 'Aparência de todos os itens.' },
        { nome: 'controlFirst', tipo: 'boolean', padrao: 'true', descricao: 'Posição da caixa em todos os itens.' },
        { nome: 'size', tipo: "'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Tamanho de todos os itens.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Desabilita todos os itens.' },
        { nome: 'required', tipo: 'boolean', padrao: 'false', descricao: 'Põe o asterisco na legenda.' },
        { nome: 'name', tipo: 'string', descricao: 'Nome enviado no formulário por cada item marcado.' },
      ],
    },
    {
      nome: 'Checkbox.Item',
      descricao: 'Uma opção do grupo. Aceita as props do Checkbox, menos checked e defaultChecked.',
      props: [{ nome: 'value', tipo: 'string', obrigatoria: true, descricao: 'Valor do item na lista do grupo.' }],
    },
  ],
}
