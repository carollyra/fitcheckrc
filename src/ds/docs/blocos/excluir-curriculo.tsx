import { Trash } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { ExcluirCurriculo } from '../../patterns/ExcluirCurriculo'
import type { ComponenteDoc } from '../tipos'

const NOME = 'Product Designer Pleno · Nubank'
const esperar = (ms: number) => new Promise<void>((resolver) => window.setTimeout(resolver, ms))
const aviso = 'min-h-20 text-center text-ds-legenda text-ds-subtle'

function Demo({ modo = 'basico', rotulo = 'Excluir currículo' }: { modo?: 'basico' | 'pendente' | 'erro'; rotulo?: string }) {
  const [aberto, setAberto] = useState(false)
  const [resultado, setResultado] = useState('')

  const excluir = async () => {
    if (modo === 'basico') {
      setResultado('Currículo excluído.')
      setAberto(false)
      return
    }
    await esperar(1600)
    if (modo === 'erro') throw new Error('sem conexão')
    setResultado('Currículo excluído.')
    setAberto(false)
  }

  return (
    <div className="flex flex-col items-center gap-12">
      <ExcluirCurriculo
        name={NOME}
        analyses={4}
        open={aberto}
        onOpenChange={setAberto}
        onConfirm={excluir}
        errorMessage="Não foi possível excluir: a conexão caiu. O currículo continua na sua conta. Tente de novo."
        trigger={
          <Button variant="tertiary" leftIcon={Trash}>
            {rotulo}
          </Button>
        }
      />
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'excluir-curriculo',
  titulo: 'Excluir currículo',
  descricao: 'Confirmação de exclusão em que é preciso digitar o nome do currículo para liberar o botão destrutivo.',
  grupo: 'Blocos',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <Demo />,
    codigo: `
<ExcluirCurriculo
  name="Product Designer Pleno · Nubank"
  analyses={4}
  open={aberto}
  onOpenChange={setAberto}
  onConfirm={excluir}
  trigger={<Button variant="tertiary" leftIcon={Trash}>Excluir currículo</Button>}
/>
`,
  },
  Vitrine: () => <Demo rotulo="Excluir" />,
  instalacao: {
    principal: `import { ExcluirCurriculo } from '@/ds'`,
    granular: `import { ExcluirCurriculo } from '@/ds/patterns/ExcluirCurriculo'`,
  },
  uso: `
import { Button, ExcluirCurriculo } from '@/ds'

export function Excluir({ curriculo }) {
  const [aberto, setAberto] = useState(false)

  const excluir = async () => {
    await api.excluirCurriculo(curriculo.id)
    setAberto(false)
  }

  return (
    <ExcluirCurriculo
      name={curriculo.nome}
      analyses={curriculo.analises}
      open={aberto}
      onOpenChange={setAberto}
      onConfirm={excluir}
      trigger={<Button variant="tertiary">Excluir currículo</Button>}
    />
  )
}
`,
  quandoUsar: [
    'Para excluir um currículo salvo, junto com as análises feitas com ele.',
    'Como resposta ao onDelete da Lista de currículos e à ação "Excluir" do Cabeçalho de página.',
  ],
  quandoNaoUsar: [
    'Para ações que dá para desfazer, como recusar um ajuste: faça a ação e ofereça "Desfazer".',
    'Para excluir vários currículos de uma vez: o nome digitado não se aplica. Use LayerDialog com role="alertdialog" e diga quantos saem.',
    'Para confirmações de outro assunto, como sair sem salvar: use LayerDialog.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: `Digite "${NOME}" para liberar o botão. Maiúsculas e espaços nas pontas não contam.`,
      codigo: `
const [aberto, setAberto] = useState(false)

<ExcluirCurriculo
  name="Product Designer Pleno · Nubank"
  analyses={4}
  open={aberto}
  onOpenChange={setAberto}
  onConfirm={() => {
    excluir()
    setAberto(false)
  }}
  trigger={<Button variant="tertiary" leftIcon={Trash}>Excluir currículo</Button>}
/>
`,
      Preview: () => <Demo />,
    },
    {
      titulo: 'Pendente',
      descricao: 'Quando onConfirm devolve uma Promise, o botão gira e o diálogo não fecha por X, Esc nem "Manter currículo" até ela terminar.',
      codigo: `
<ExcluirCurriculo
  name="Product Designer Pleno · Nubank"
  analyses={4}
  open={aberto}
  onOpenChange={setAberto}
  onConfirm={async () => {
    await api.excluirCurriculo(id)
    setAberto(false)
  }}
  trigger={<Button variant="tertiary" leftIcon={Trash}>Excluir com espera</Button>}
/>
`,
      Preview: () => <Demo modo="pendente" rotulo="Excluir com espera" />,
    },
    {
      titulo: 'Com erro',
      descricao: 'Se a Promise falha, o diálogo continua aberto, com o nome digitado e o erro acima do campo. Dá para tentar de novo.',
      codigo: `
<ExcluirCurriculo
  name="Product Designer Pleno · Nubank"
  analyses={4}
  open={aberto}
  onOpenChange={setAberto}
  onConfirm={() => api.excluirCurriculo(id)} // falha
  errorMessage="Não foi possível excluir: a conexão caiu. O currículo continua na sua conta. Tente de novo."
  trigger={<Button variant="tertiary" leftIcon={Trash}>Excluir com falha</Button>}
/>
`,
      Preview: () => <Demo modo="erro" rotulo="Excluir com falha" />,
    },
  ],
  secoes: [
    {
      titulo: 'Regra de negócio',
      descricao: 'O que o bloco decide sozinho.',
      topicos: [
        {
          titulo: 'Quando o botão libera',
          texto: 'O botão "Excluir currículo" só libera quando o texto digitado é igual ao nome do currículo. A comparação ignora espaços no começo e no fim e a diferença entre maiúsculas e minúsculas. Acentos e pontuação contam.',
        },
        {
          titulo: 'O que sai junto',
          texto: 'Com analyses, a descrição diz quantas análises saem com o currículo: "e as 4 análises feitas com ele". A frase sempre termina em "Não dá para desfazer".',
        },
        {
          titulo: 'Pendente',
          texto: 'Enquanto a exclusão corre, o campo fica só para leitura e o diálogo não fecha. O bloco não fecha sozinho depois do sucesso: quem usa muda open, para poder mostrar o resultado antes.',
        },
        {
          titulo: 'Erro',
          texto: 'Se a Promise de onConfirm falha, o bloco mostra errorMessage e mantém o que foi digitado. O erro some na próxima tentativa e ao reabrir o diálogo.',
        },
        {
          titulo: 'Sempre do zero',
          texto: 'Toda vez que abre ou fecha, o campo esvazia. Ninguém exclui um currículo com o nome que sobrou de outra tentativa.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Texto',
      texto: 'O título é a pergunta, a descrição diz o que sai da conta e o botão repete a ação: "Excluir currículo". O botão de desistir diz o que acontece: "Manter currículo".',
    },
    {
      titulo: 'Quando pedir o nome',
      texto: 'Digitar o nome é um atrito de propósito. Use só para o que não tem volta e leva outras coisas junto, como as análises.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Papel alertdialog',
      texto: 'O diálogo usa role="alertdialog": o título e a descrição são lidos ao abrir, o clique fora não fecha e o foco fica preso dentro dele.',
    },
    {
      titulo: 'Foco inicial no campo',
      texto: 'Ao abrir, o foco vai para o campo de confirmação, que é o primeiro passo para qualquer um dos dois caminhos. Ao fechar, volta para o botão que abriu.',
    },
    {
      titulo: 'Botão desabilitado anunciado',
      texto: 'O botão destrutivo usa aria-disabled, não disabled: continua no caminho do Tab e é anunciado como indisponível. Enquanto está travado, ele é descrito pela regra do campo ("O botão de excluir libera quando o nome estiver igual").',
    },
    {
      titulo: 'Rótulo do campo',
      texto: 'O rótulo traz o nome a digitar: "Digite Product Designer Pleno · Nubank para confirmar". Não há texto de exemplo dentro do campo fazendo o papel do rótulo.',
    },
    {
      titulo: 'Associação de erro',
      texto: 'O erro entra em uma região role="alert", lida na hora. Enquanto exclui, o diálogo marca aria-busy e o botão, também.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Anda entre o campo, "Manter currículo", "Excluir currículo" e o X.'],
          ['Enter', 'No campo, exclui se o nome estiver igual. Fora dele, ativa o botão com foco.'],
          ['Esc', 'Fecha sem excluir, se não houver exclusão em andamento.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'ExcluirCurriculo',
      props: [
        { nome: 'name', tipo: 'string', obrigatoria: true, descricao: 'Nome do currículo: o texto que precisa ser digitado.' },
        { nome: 'onConfirm', tipo: '() => void | Promise<unknown>', obrigatoria: true, descricao: 'Exclui o currículo. Com Promise, o diálogo fica pendente até ela terminar.' },
        { nome: 'analyses', tipo: 'number', descricao: 'Quantas análises saem junto. Entra na descrição.' },
        { nome: 'open', tipo: 'boolean', descricao: 'Aberto ou fechado, quando controlado.' },
        { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, quando não controlado.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado ao abrir e ao fechar.' },
        { nome: 'trigger', tipo: 'ReactElement', descricao: 'Elemento que abre o diálogo, de preferência um Button.' },
        { nome: 'pending', tipo: 'boolean', padrao: 'false', descricao: 'Exclusão em andamento, quando o estado é controlado por fora.' },
        { nome: 'error', tipo: 'ReactNode', descricao: 'Mensagem de erro, quando o estado é controlado por fora.' },
        { nome: 'errorMessage', tipo: 'ReactNode', padrao: "'Não foi possível excluir o currículo. Tente de novo.'", descricao: 'Mensagem mostrada quando a Promise de onConfirm falha.' },
      ],
    },
  ],
}
