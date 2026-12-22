import { InfoCircle, TickCircle } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { Popover, type PopoverPlacement } from '../../components/Popover'
import type { ComponenteDoc } from '../tipos'

const motivos = ['6 de 6 palavras-chave da vaga', '3 experiências alinhadas', 'Formato lido sem erro']

function Motivos() {
  return (
    <ul role="list" className="mt-10 flex flex-col gap-6">
      {motivos.map((motivo) => (
        <li key={motivo} className="flex items-center gap-8 text-ds-default">
          <Icon icon={TickCircle} size={16} variant="Bold" className="text-ds-sucesso-texto" />
          {motivo}
        </li>
      ))}
    </ul>
  )
}

function PorQue86() {
  return (
    <Popover.Root>
      <Popover.Trigger>
        <Button variant="tertiary" leftIcon={InfoCircle}>
          Por que 86?
        </Button>
      </Popover.Trigger>
      <Popover.Content className="w-[300px]">
        <Popover.Title>Como chegamos a 86/100</Popover.Title>
        <Popover.Description>Product Designer Pleno · Nubank</Popover.Description>
        <Motivos />
      </Popover.Content>
    </Popover.Root>
  )
}

const palavras = ['Figma', 'Pesquisa', 'Métricas', 'Acessibilidade', 'Design system', 'Prototipação', 'Testes de usabilidade', 'Discovery', 'Jornada', 'Handoff', 'Facilitação', 'Escrita']

function ComRolagem() {
  return (
    <Popover.Root>
      <Popover.Trigger>
        <Button variant="tertiary">Ver as 12 palavras-chave</Button>
      </Popover.Trigger>
      <Popover.Content className="w-[260px]">
        <Popover.Title>Palavras-chave da vaga</Popover.Title>
        <ul tabIndex={0} aria-label="Lista de palavras-chave" className="ds-foco mt-10 -mr-8 flex max-h-[168px] flex-col gap-2 overflow-y-auto rounded-ds-xs pr-8">
          {palavras.map((palavra) => (
            <li key={palavra} className="border-b border-ds-hairline py-6 text-ds-default last:border-b-0">
              {palavra}
            </li>
          ))}
        </ul>
      </Popover.Content>
    </Popover.Root>
  )
}

function ComFechar() {
  return (
    <Popover.Root>
      <Popover.Trigger>
        <Button variant="tertiary">O que é a nota de aderência?</Button>
      </Popover.Trigger>
      <Popover.Content className="w-[300px]">
        <Popover.Title>Nota de aderência</Popover.Title>
        <Popover.Description>De 0 a 100, mede o quanto o currículo responde ao que a vaga pede: palavras-chave, experiências e formato.</Popover.Description>
        <Popover.Close />
        <div className="mt-12 flex justify-end">
          <Popover.Close>
            <Button size="sm" variant="tertiary">
              Entendi
            </Button>
          </Popover.Close>
        </div>
      </Popover.Content>
    </Popover.Root>
  )
}

const lados: { placement: PopoverPlacement; rotulo: string }[] = [
  { placement: 'top', rotulo: 'Em cima' },
  { placement: 'right', rotulo: 'Direita' },
  { placement: 'bottom-start', rotulo: 'Embaixo, no início' },
  { placement: 'left', rotulo: 'Esquerda' },
]

function Posicionamento() {
  return (
    <>
      {lados.map(({ placement, rotulo }) => (
        <Popover.Root key={placement}>
          <Popover.Trigger>
            <Button variant="tertiary" size="sm">
              {rotulo}
            </Button>
          </Popover.Trigger>
          <Popover.Content placement={placement} arrow label={rotulo}>
            placement="{placement}"
          </Popover.Content>
        </Popover.Root>
      ))}
    </>
  )
}

function Customizado() {
  const usadas = 2
  return (
    <Popover.Root>
      <Popover.Trigger>
        <Button variant="tertiary">{usadas} de 3 análises hoje</Button>
      </Popover.Trigger>
      <Popover.Content placement="bottom-end" className="w-[280px] overflow-hidden p-0">
        <div className="flex flex-col gap-10 p-16">
          <Popover.Title>Análises de hoje</Popover.Title>
          <div className="flex gap-4" role="img" aria-label={`${usadas} de 3 análises usadas`}>
            {[1, 2, 3].map((numero) => (
              <span key={numero} className={numero <= usadas ? 'h-6 flex-1 rounded-ds-full bg-ds-brand' : 'h-6 flex-1 rounded-ds-full bg-ds-recessed'} />
            ))}
          </div>
          <Popover.Description>O plano Grátis tem 3 análises por dia. Resta 1 hoje.</Popover.Description>
        </div>
        <div className="flex items-center justify-between gap-12 border-t border-ds-hairline bg-ds-tint px-16 py-12">
          <span className="text-ds-pequeno text-ds-subtle">Pro · R$ 24/mês</span>
          <Popover.Close>
            <Button size="sm">Conhecer o Pro</Button>
          </Popover.Close>
        </div>
      </Popover.Content>
    </Popover.Root>
  )
}

function NoHover() {
  return (
    <p className="max-w-[420px] text-ds-legenda text-ds-default">
      O currículo cobre{' '}
      <Popover.Root openOnHover>
        <Popover.Trigger>
          <button type="button" className="ds-foco cursor-pointer rounded-ds-xs font-medium text-ds-link underline decoration-dotted underline-offset-4">
            6 de 6 palavras-chave
          </button>
        </Popover.Trigger>
        <Popover.Content placement="top" arrow className="w-[240px]">
          <Popover.Title>Encontradas no currículo</Popover.Title>
          <Popover.Description>Figma, Pesquisa, Métricas, Acessibilidade, Design system e Prototipação.</Popover.Description>
        </Popover.Content>
      </Popover.Root>{' '}
      da vaga de Product Designer Pleno.
    </p>
  )
}

const trechos: Record<string, string> = {
  Figma: 'Aparece em 2 experiências e na lista de ferramentas.',
  Pesquisa: 'Aparece em 1 experiência: "12 entrevistas de Pesquisa com clientes".',
  Métricas: 'Aparece em 1 experiência, sem número. Vale dizer qual métrica mudou.',
}

function AncoraVirtual() {
  const [ancora, setAncora] = useState<HTMLElement | null>(null)
  const [palavra, setPalavra] = useState('Figma')
  return (
    <Popover.Root open={ancora !== null} onOpenChange={(aberto) => !aberto && setAncora(null)} anchor={ancora}>
      <div role="group" aria-label="Palavras-chave encontradas" className="flex flex-wrap justify-center gap-8">
        {Object.keys(trechos).map((nome) => (
          <button
            key={nome}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={ancora !== null && palavra === nome}
            onClick={(evento) => {
              const mesma = ancora === evento.currentTarget
              setPalavra(nome)
              setAncora(mesma ? null : evento.currentTarget)
            }}
            className="ds-foco h-32 cursor-pointer rounded-ds-full border border-ds-line bg-ds-base px-12 text-ds-legenda font-medium text-ds-strong transition-colors duration-200 ease-ds hover:bg-ds-recessed"
          >
            {nome}
          </button>
        ))}
      </div>
      <Popover.Content placement="bottom" arrow className="w-[260px]">
        <Popover.Title>{palavra}</Popover.Title>
        <Popover.Description>{trechos[palavra]}</Popover.Description>
      </Popover.Content>
    </Popover.Root>
  )
}

export const doc: ComponenteDoc = {
  slug: 'popover',
  titulo: 'Popover',
  descricao: 'Conteúdo flutuante preso a um gatilho, para detalhes e ações que não cabem na tela o tempo todo.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: PorQue86,
    codigo: `
<Popover.Root>
  <Popover.Trigger>
    <Button variant="tertiary" leftIcon={InfoCircle}>Por que 86?</Button>
  </Popover.Trigger>
  <Popover.Content className="w-[300px]">
    <Popover.Title>Como chegamos a 86/100</Popover.Title>
    <Popover.Description>Product Designer Pleno · Nubank</Popover.Description>
    <ul>
      <li>6 de 6 palavras-chave da vaga</li>
      <li>3 experiências alinhadas</li>
      <li>Formato lido sem erro</li>
    </ul>
  </Popover.Content>
</Popover.Root>
`,
  },
  Vitrine: PorQue86,
  instalacao: {
    principal: `import { Popover } from '@/ds'`,
    granular: `import { Popover } from '@/ds/components/Popover'`,
  },
  uso: `
import { Button, Popover } from '@/ds'

export function ExplicacaoDaNota() {
  return (
    <Popover.Root>
      <Popover.Trigger>
        <Button variant="tertiary">Por que 86?</Button>
      </Popover.Trigger>
      <Popover.Content>
        <Popover.Title>Como chegamos a 86/100</Popover.Title>
        <Popover.Description>6 de 6 palavras-chave, 3 experiências alinhadas e formato lido sem erro.</Popover.Description>
      </Popover.Content>
    </Popover.Root>
  )
}
`,
  quandoUsar: [
    'Para explicar um número ou um termo no lugar onde ele aparece, como a nota de aderência.',
    'Para um conjunto pequeno de ações ou opções ligado a um botão.',
    'Quando o conteúdo tem título, lista, link ou botão, e por isso não cabe em um Tooltip.',
  ],
  quandoNaoUsar: [
    'Para o nome de um botão só de ícone ou uma dica de uma frase: use Tooltip.',
    'Para algo que a pessoa precisa responder antes de seguir: use Dialog.',
    'Para uma lista de ações de menu, com setas e letra inicial: use o menu do ButtonGroup.',
    'Para informação essencial à tarefa: ela fica visível na página.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Abre no clique, fecha no Esc, no clique fora ou ao sair com Tab.',
      codigo: `
<Popover.Root>
  <Popover.Trigger>
    <Button variant="tertiary" leftIcon={InfoCircle}>Por que 86?</Button>
  </Popover.Trigger>
  <Popover.Content className="w-[300px]">
    <Popover.Title>Como chegamos a 86/100</Popover.Title>
    <Popover.Description>Product Designer Pleno · Nubank</Popover.Description>
    <ul>
      <li>6 de 6 palavras-chave da vaga</li>
      <li>3 experiências alinhadas</li>
      <li>Formato lido sem erro</li>
    </ul>
  </Popover.Content>
</Popover.Root>
`,
      Preview: PorQue86,
    },
    {
      titulo: 'Conteúdo com rolagem',
      descricao: 'Limite a altura da parte que cresce e deixe o título fixo. A área que rola recebe tabIndex para ser alcançada pelo teclado.',
      codigo: `
<Popover.Content className="w-[260px]">
  <Popover.Title>Palavras-chave da vaga</Popover.Title>
  <ul tabIndex={0} aria-label="Lista de palavras-chave" className="ds-foco max-h-[168px] overflow-y-auto">
    {palavras.map((palavra) => <li key={palavra}>{palavra}</li>)}
  </ul>
</Popover.Content>
`,
      Preview: ComRolagem,
    },
    {
      titulo: 'Botão de fechar',
      descricao: 'Popover.Close sem filho desenha o X no canto. Em volta de um botão, faz dele uma saída. Os dois devolvem o foco ao gatilho.',
      codigo: `
<Popover.Content className="w-[300px]">
  <Popover.Title>Nota de aderência</Popover.Title>
  <Popover.Description>De 0 a 100, mede o quanto o currículo responde ao que a vaga pede.</Popover.Description>
  <Popover.Close />
  <Popover.Close>
    <Button size="sm" variant="tertiary">Entendi</Button>
  </Popover.Close>
</Popover.Content>
`,
      Preview: ComFechar,
    },
    {
      titulo: 'Posicionamento',
      descricao: 'placement escolhe o lado e, com -start ou -end, o alinhamento. Sem espaço, o conteúdo vira para o lado oposto e nunca sai da tela.',
      codigo: `
<Popover.Content placement="top" arrow>…</Popover.Content>
<Popover.Content placement="right" arrow>…</Popover.Content>
<Popover.Content placement="bottom-start" arrow>…</Popover.Content>
<Popover.Content placement="left" arrow>…</Popover.Content>
`,
      Preview: Posicionamento,
    },
    {
      titulo: 'Conteúdo customizado',
      descricao: 'O conteúdo é livre. Uma classe de padding ou de largura em className substitui o padrão: com p-0, o miolo pode ter faixas próprias, como um rodapé.',
      codigo: `
<Popover.Content placement="bottom-end" className="w-[280px] overflow-hidden p-0">
  <div className="flex flex-col gap-10 p-16">
    <Popover.Title>Análises de hoje</Popover.Title>
    <Medidor usadas={2} total={3} />
    <Popover.Description>O plano Grátis tem 3 análises por dia. Resta 1 hoje.</Popover.Description>
  </div>
  <div className="border-t border-ds-hairline bg-ds-tint px-16 py-12">
    <span>Pro · R$ 24/mês</span>
    <Popover.Close>
      <Button size="sm">Conhecer o Pro</Button>
    </Popover.Close>
  </div>
</Popover.Content>
`,
      Preview: Customizado,
    },
    {
      titulo: 'Abrir no hover',
      descricao: 'openOnHover abre ao passar o ponteiro, sem tirar o foco de onde está. O clique e o teclado continuam abrindo, e um clique fixa o conteúdo aberto.',
      codigo: `
<Popover.Root openOnHover>
  <Popover.Trigger>
    <button type="button" className="ds-foco …">6 de 6 palavras-chave</button>
  </Popover.Trigger>
  <Popover.Content placement="top" arrow className="w-[240px]">
    <Popover.Title>Encontradas no currículo</Popover.Title>
    <Popover.Description>Figma, Pesquisa, Métricas, Acessibilidade, Design system e Prototipação.</Popover.Description>
  </Popover.Content>
</Popover.Root>
`,
      Preview: NoHover,
    },
    {
      titulo: 'Âncora virtual',
      descricao: 'Com anchor, o conteúdo prende a qualquer coisa que tenha getBoundingClientRect: aqui, um único popover serve às três palavras e segue a que foi clicada.',
      codigo: `
const [ancora, setAncora] = useState<HTMLElement | null>(null)

<Popover.Root open={ancora !== null} onOpenChange={(aberto) => !aberto && setAncora(null)} anchor={ancora}>
  {palavras.map((palavra) => (
    <button key={palavra} aria-haspopup="dialog" onClick={(evento) => setAncora(evento.currentTarget)}>
      {palavra}
    </button>
  ))}
  <Popover.Content arrow className="w-[260px]">
    <Popover.Title>{palavra}</Popover.Title>
    <Popover.Description>{trechos[palavra]}</Popover.Description>
  </Popover.Content>
</Popover.Root>
`,
      Preview: AncoraVirtual,
    },
  ],
  secoes: [
    {
      titulo: 'Popover x Tooltip',
      descricao: 'Os dois flutuam ao lado de um elemento, mas servem a coisas diferentes.',
      topicos: [
        {
          titulo: 'Comparação',
          tabela: {
            colunas: ['', 'Popover', 'Tooltip'],
            linhas: [
              ['Abre com', 'Clique, Enter ou Espaço. Hover é opcional.', 'Hover e foco.'],
              ['Conteúdo', 'Título, texto, lista, links e botões.', 'Uma frase curta, sem nada clicável.'],
              ['Foco', 'Vai para dentro do conteúdo.', 'Fica no elemento.'],
              ['Papel', 'dialog, com nome próprio.', 'tooltip, ligado por aria-describedby.'],
              ['Fecha com', 'Esc, clique fora, Tab para fora ou botão de fechar.', 'Ponteiro ou foco saindo, e Esc.'],
              ['No toque', 'Funciona: abre no toque.', 'Não aparece: não há hover.'],
              ['Exemplo', '"Por que 86?" com os três motivos da nota.', '"Baixar PDF" em um botão só de ícone.'],
            ],
          },
        },
        {
          titulo: 'Regra prática',
          texto: 'Se a pessoa precisa clicar em algo lá dentro, ou se o texto passa de uma frase, é Popover. Se é só o nome ou uma dica do controle, é Tooltip.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Gatilho que parece clicável',
      texto: 'O gatilho é um botão ou um link com cara de link. Texto comum que abre um popover não é descoberto por ninguém.',
    },
    {
      titulo: 'Largura definida',
      texto: 'Dê uma largura ao conteúdo com texto corrido, entre 240 e 320px. Sem ela, o popover acompanha a linha mais longa.',
    },
    {
      titulo: 'Forma curta',
      texto: 'Para um conteúdo simples, <Popover content={…} label="…"> faz o mesmo em uma peça só. Use as subpartes quando precisar de título, descrição ou botão de fechar.',
      codigo: `
<Popover label="Explicação da nota" content={<p>6 de 6 palavras-chave da vaga.</p>}>
  <Button variant="tertiary">Por que 86?</Button>
</Popover>
`,
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nome acessível',
      texto: 'O conteúdo é role="dialog" e precisa de nome: Popover.Title o liga por aria-labelledby. Sem título visível, passe label em Popover.Content.',
    },
    {
      titulo: 'Gatilho',
      texto: 'O gatilho recebe aria-haspopup="dialog", aria-expanded e, aberto, aria-controls. Com âncora virtual, esses atributos ficam por conta de quem escreve os botões.',
    },
    {
      titulo: 'Foco',
      lista: [
        'Aberto por clique ou teclado, o foco vai para o conteúdo, ou para o elemento com data-autofocus.',
        'Aberto por hover, o foco não se move.',
        'Sair com Tab do último elemento fecha o popover e segue a ordem da página a partir do gatilho.',
        'Esc e Popover.Close devolvem o foco ao gatilho.',
      ],
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Enter ou Espaço', 'No gatilho, abre e fecha.'],
          ['Tab', 'Percorre o conteúdo; depois do último elemento, fecha e segue a página.'],
          ['Shift + Tab', 'No primeiro elemento, fecha e volta ao gatilho.'],
          ['Esc', 'Fecha e devolve o foco ao gatilho.'],
        ],
      },
    },
    {
      titulo: 'Hover não é o único caminho',
      texto: 'Com openOnHover, o clique e o teclado continuam abrindo. No toque não existe hover: o conteúdo nunca pode depender só dele.',
    },
  ],
  api: [
    {
      nome: 'Popover.Root',
      descricao: 'Guarda o estado e o entrega às subpartes. Não desenha nada.',
      props: [
        { nome: 'open', tipo: 'boolean', descricao: 'Estado controlado.' },
        { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, quando não é controlado.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado ao abrir e ao fechar.' },
        { nome: 'openOnHover', tipo: 'boolean', padrao: 'false', descricao: 'Abre também com o ponteiro sobre o gatilho.' },
        { nome: 'delay', tipo: 'number', padrao: '150', descricao: 'Espera, em ms, antes de abrir no hover.' },
        { nome: 'closeDelay', tipo: 'number', padrao: '150', descricao: 'Espera, em ms, antes de fechar quando o ponteiro sai.' },
        { nome: 'anchor', tipo: '{ getBoundingClientRect(): DOMRect } | null', descricao: 'Âncora virtual, no lugar do gatilho. Guarde em estado ou memo.' },
      ],
    },
    {
      nome: 'Popover.Trigger',
      descricao: 'Recebe um único elemento filho, faz dele o gatilho e a âncora do conteúdo.',
      props: [{ nome: 'children', tipo: 'ReactElement', obrigatoria: true, descricao: 'Elemento interativo que aceita ref, de preferência um Button.' }],
    },
    {
      nome: 'Popover.Content',
      descricao: 'O conteúdo flutuante, desenhado num portal em document.body.',
      props: [
        { nome: 'placement', tipo: "'top' | 'bottom' | 'left' | 'right' | '…-start' | '…-end'", padrao: "'bottom'", descricao: 'Lado e alinhamento em relação à âncora.' },
        { nome: 'arrow', tipo: 'boolean', padrao: 'false', descricao: 'Setinha apontando para a âncora.' },
        { nome: 'label', tipo: 'string', descricao: 'Nome acessível, quando não há Popover.Title.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do conteúdo. Uma classe w-* ou p-* substitui a largura e o padding padrão.' },
      ],
    },
    { nome: 'Popover.Title', descricao: 'Renderiza um h3 e dá o nome acessível ao conteúdo.', props: [] },
    { nome: 'Popover.Description', descricao: 'Renderiza um parágrafo ligado por aria-describedby.', props: [] },
    {
      nome: 'Popover.Close',
      descricao: 'Sem filho, é o X no canto. Com um filho, faz dele uma saída.',
      props: [
        { nome: 'children', tipo: 'ReactElement', descricao: 'Elemento que passa a fechar o popover.' },
        { nome: 'aria-label', tipo: 'string', padrao: "'Fechar'", descricao: 'Nome do X para leitores de tela.' },
      ],
    },
    {
      nome: 'Popover (forma curta)',
      descricao: 'Gatilho como filho e conteúdo por prop, em uma peça só.',
      props: [
        { nome: 'content', tipo: 'ReactNode | ((close: () => void) => ReactNode)', obrigatoria: true, descricao: 'O que flutua. Como função, recebe close.' },
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome acessível do conteúdo.' },
        { nome: 'placement', tipo: 'PopoverPlacement', padrao: "'bottom'", descricao: 'Lado e alinhamento.' },
        { nome: 'arrow', tipo: 'boolean', padrao: 'false', descricao: 'Setinha apontando para o gatilho.' },
        { nome: 'open, defaultOpen, onOpenChange', tipo: 'como em Popover.Root', descricao: 'Estado controlado ou não.' },
      ],
    },
  ],
}
