import { useState } from 'react'
import { perguntas } from '../../../landing/dados/perguntas'
import { Button } from '../../components/Button'
import { Collapsible } from '../../components/Collapsible'
import type { ComponenteDoc } from '../tipos'

const ajustes = [
  'Resumo reescrito com as palavras da vaga.',
  'Experiência mais recente com Métricas em destaque.',
  'Seção de habilidades reordenada: Figma e Pesquisa primeiro.',
]

function Ajustes() {
  return (
    <ul className="list-disc pl-20">
      {ajustes.map((ajuste) => (
        <li key={ajuste}>{ajuste}</li>
      ))}
    </ul>
  )
}

const caixa = 'w-full max-w-[420px]'

function Controlado() {
  const [aberto, setAberto] = useState(false)
  return (
    <div className={`${caixa} flex flex-col gap-12`}>
      <div className="flex flex-wrap items-center gap-8">
        <Button variant="tertiary" size="sm" onClick={() => setAberto(true)}>
          Abrir
        </Button>
        <Button variant="tertiary" size="sm" onClick={() => setAberto(false)}>
          Fechar
        </Button>
        <span aria-live="polite" className="text-ds-pequeno text-ds-subtle">
          {aberto ? 'Aberto' : 'Fechado'}
        </span>
      </div>
      <Collapsible.Root open={aberto} onOpenChange={setAberto}>
        <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
        <Collapsible.Content>
          <Ajustes />
        </Collapsible.Content>
      </Collapsible.Root>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'collapsible',
  titulo: 'Collapsible',
  descricao: 'Um trecho de conteúdo que abre e fecha embaixo do próprio gatilho.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <div className={caixa}>
        <Collapsible.Root>
          <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
          <Collapsible.Content>
            <Ajustes />
          </Collapsible.Content>
        </Collapsible.Root>
      </div>
    ),
    codigo: `
<Collapsible.Root>
  <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
  <Collapsible.Content>
    <ul className="list-disc pl-20">
      <li>Resumo reescrito com as palavras da vaga.</li>
      <li>Experiência mais recente com Métricas em destaque.</li>
      <li>Seção de habilidades reordenada: Figma e Pesquisa primeiro.</li>
    </ul>
  </Collapsible.Content>
</Collapsible.Root>
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-240">
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
        <Collapsible.Content>Resumo reescrito com as palavras da vaga.</Collapsible.Content>
      </Collapsible.Root>
    </div>
  ),
  instalacao: {
    principal: `import { Collapsible } from '@/ds'`,
    granular: `import { Collapsible } from '@/ds/components/Collapsible'`,
  },
  uso: `
import { Collapsible } from '@/ds'

export function AjustesAplicados() {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
      <Collapsible.Content>…</Collapsible.Content>
    </Collapsible.Root>
  )
}
`,
  quandoUsar: [
    'Para guardar um detalhe que nem todo mundo precisa ver: os ajustes aplicados, os critérios da nota.',
    'Para encurtar uma tela longa sem tirar conteúdo dela.',
    'Para perguntas independentes, em que várias podem ficar abertas ao mesmo tempo.',
  ],
  quandoNaoUsar: [
    'Para seções que se fecham umas às outras, com setas entre os títulos: use Accordion.',
    'Para conteúdo que a pessoa precisa ler para seguir: deixe à vista.',
    'Para conteúdo que flutua sobre a página: use Popover.',
    'Para trocar entre visões do mesmo assunto: use Tabs.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'O gatilho é um botão com seta. O conteúdo abre logo embaixo.',
      codigo: `
<Collapsible.Root>
  <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
  <Collapsible.Content>…</Collapsible.Content>
</Collapsible.Root>
`,
      Preview: () => (
        <div className={caixa}>
          <Collapsible.Root>
            <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
            <Collapsible.Content>
              <Ajustes />
            </Collapsible.Content>
          </Collapsible.Root>
        </div>
      ),
    },
    {
      titulo: 'Aberto por padrão',
      descricao: 'defaultOpen define só o estado inicial. Depois, o componente cuida de si.',
      codigo: `
<Collapsible.Root defaultOpen>
  <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
  <Collapsible.Content>…</Collapsible.Content>
</Collapsible.Root>
`,
      Preview: () => (
        <div className={caixa}>
          <Collapsible.Root defaultOpen>
            <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
            <Collapsible.Content>
              <Ajustes />
            </Collapsible.Content>
          </Collapsible.Root>
        </div>
      ),
    },
    {
      titulo: 'Controlado',
      descricao: 'Com open e onOpenChange, o estado fica em quem usa e pode ser mudado por fora.',
      codigo: `
const [aberto, setAberto] = useState(false)

<Button onClick={() => setAberto(true)}>Abrir</Button>
<Button onClick={() => setAberto(false)}>Fechar</Button>

<Collapsible.Root open={aberto} onOpenChange={setAberto}>
  <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
  <Collapsible.Content>…</Collapsible.Content>
</Collapsible.Root>
`,
      Preview: Controlado,
    },
    {
      titulo: 'Desabilitado',
      descricao: 'O gatilho não abre, mas continua no caminho do Tab e é anunciado como indisponível.',
      codigo: `
<Collapsible.Root disabled>
  <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
  <Collapsible.Content>…</Collapsible.Content>
</Collapsible.Root>
`,
      Preview: () => (
        <div className={caixa}>
          <Collapsible.Root disabled>
            <Collapsible.Trigger>Ver os 3 ajustes aplicados</Collapsible.Trigger>
            <Collapsible.Content>
              <Ajustes />
            </Collapsible.Content>
          </Collapsible.Root>
        </div>
      ),
    },
    {
      titulo: 'Vários em sequência',
      descricao: 'Cada um abre e fecha por conta própria. fullWidth põe a pergunta à esquerda e a seta à direita.',
      disposicao: 'livre',
      codigo: `
<div className="divide-y divide-ds-hairline">
  {perguntas.map((pergunta) => (
    <Collapsible.Root key={pergunta.question}>
      <h3>
        <Collapsible.Trigger fullWidth>{pergunta.question}</Collapsible.Trigger>
      </h3>
      <Collapsible.Content className="pt-0 pb-16">{pergunta.answer}</Collapsible.Content>
    </Collapsible.Root>
  ))}
</div>
`,
      Preview: () => (
        <div className="mx-auto w-full max-w-[640px] divide-y divide-ds-hairline">
          {perguntas.map((pergunta) => (
            <Collapsible.Root key={pergunta.question}>
              <h3>
                <Collapsible.Trigger fullWidth>{pergunta.question}</Collapsible.Trigger>
              </h3>
              <Collapsible.Content className="pt-0 pb-16">{pergunta.answer}</Collapsible.Content>
            </Collapsible.Root>
          ))}
        </div>
      ),
    },
  ],
  secoes: [
    {
      titulo: 'Collapsible x Accordion',
      topicos: [
        {
          titulo: 'Qual usar',
          tabela: {
            colunas: ['', 'Collapsible', 'Accordion'],
            linhas: [
              ['Quantidade', 'Um trecho por vez, independente.', 'Uma lista de seções do mesmo assunto.'],
              ['Estado', 'Cada um guarda o seu.', 'O grupo decide: um aberto por vez ou vários.'],
              ['Teclado', 'Tab entre os gatilhos.', 'Setas, Home e End entre os títulos.'],
              ['Aparência', 'Link com seta ou linha inteira.', 'Linhas ou cards, com divisor.'],
            ],
          },
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'O gatilho diz o que tem dentro',
      texto: 'Escreva o que a pessoa vai encontrar, de preferência com a quantidade: "Ver os 3 ajustes aplicados". Evite "Ver mais".',
    },
    {
      titulo: 'Nada essencial escondido',
      texto: 'O que está fechado pode não ser lido. Erros, preços e o próximo passo ficam sempre à vista.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Estado anunciado',
      texto: 'O gatilho é um botão com aria-expanded e aria-controls apontando para o conteúdo. O leitor de tela anuncia "recolhido" ou "expandido".',
    },
    {
      titulo: 'Conteúdo fechado',
      texto: 'Fechado, o conteúdo fica com visibility: hidden: sai da leitura e os controles de dentro saem do caminho do Tab.',
    },
    {
      titulo: 'Gatilho dentro de título',
      texto: 'Em listas de perguntas, envolva o gatilho em um título (h3, por exemplo), para a pessoa navegar de pergunta em pergunta pelos títulos.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao gatilho e, aberto, aos controles do conteúdo.'],
          ['Enter ou Espaço', 'Abre ou fecha o conteúdo.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'A altura abre com a mola suave. Com a preferência por menos movimento, o conteúdo aparece e some na hora.',
    },
  ],
  api: [
    {
      nome: 'Collapsible.Root',
      descricao: 'Guarda o estado e liga o gatilho ao conteúdo.',
      props: [
        { nome: 'open', tipo: 'boolean', descricao: 'Estado controlado.' },
        { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial quando não é controlado.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Avisa quando abre ou fecha.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o gatilho.' },
        { nome: '...div', tipo: 'HTMLAttributes', descricao: 'Aceita os atributos nativos, como className.' },
      ],
    },
    {
      nome: 'Collapsible.Trigger',
      descricao: 'O botão que abre e fecha.',
      props: [
        { nome: 'fullWidth', tipo: 'boolean', padrao: 'false', descricao: 'Ocupa a largura toda, com a seta à direita.' },
        { nome: 'hideIcon', tipo: 'boolean', padrao: 'false', descricao: 'Esconde a seta.' },
        { nome: '...button', tipo: 'ButtonHTMLAttributes', descricao: 'Aceita os atributos nativos do botão.' },
      ],
    },
    {
      nome: 'Collapsible.Content',
      descricao: 'O conteúdo que abre embaixo do gatilho.',
      props: [],
    },
  ],
}
