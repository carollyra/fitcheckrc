import { DocumentUpload } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { Empty } from '../../components/Empty'
import { Input } from '../../components/Input'
import type { ComponenteDoc } from '../tipos'

const LINK_DE_EXEMPLO = 'https://www.linkedin.com/jobs/view/product-designer-pleno'

function NenhumaVaga() {
  const [link, setLink] = useState('')
  const [erro, setErro] = useState('')
  const [resultado, setResultado] = useState('')

  const analisar = () => {
    if (link.trim() === '') {
      setErro('Cole o link da vaga para analisar.')
      setResultado('')
      return
    }
    setErro('')
    setResultado('Analisando a vaga…')
  }

  return (
    <form
      noValidate
      className="w-full"
      onSubmit={(evento) => {
        evento.preventDefault()
        analisar()
      }}
    >
      <Empty
        title="Nenhuma vaga ainda"
        description="Cole o link de uma vaga para ver o quanto o seu currículo responde ao que ela pede."
        actions={
          <>
            <Button
              variant="tertiary"
              onClick={() => {
                setLink(LINK_DE_EXEMPLO)
                setErro('')
              }}
            >
              Ver exemplo
            </Button>
            <Button type="submit">Analisar</Button>
          </>
        }
      >
        <Input
          aria-label="Link da vaga"
          type="url"
          placeholder="https://…"
          value={link}
          error={erro || undefined}
          onChange={(evento) => {
            setLink(evento.target.value)
            setErro('')
          }}
        />
        <p aria-live="polite" className="min-h-20 text-center text-ds-legenda text-ds-subtle">
          {resultado}
        </p>
      </Empty>
    </form>
  )
}

function NenhumCurriculo() {
  const [enviado, setEnviado] = useState(false)
  return (
    <Empty
      title={enviado ? 'Currículo recebido' : 'Nenhum currículo enviado'}
      description={enviado ? 'curriculo-marina-2026.pdf está pronto para a primeira análise.' : 'Envie um PDF ou DOCX. Ele fica guardado para as próximas análises.'}
      actions={
        enviado ? (
          <Button variant="tertiary" onClick={() => setEnviado(false)}>
            Remover
          </Button>
        ) : (
          <Button leftIcon={DocumentUpload} onClick={() => setEnviado(true)}>
            Enviar currículo
          </Button>
        )
      }
    />
  )
}

export const doc: ComponenteDoc = {
  slug: 'empty',
  titulo: 'Empty',
  descricao: 'Ocupa o lugar de um conteúdo que ainda não existe: diz por que está vazio e qual é o próximo passo.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    disposicao: 'livre',
    Preview: NenhumaVaga,
    codigo: `
<Empty
  title="Nenhuma vaga ainda"
  description="Cole o link de uma vaga para ver o quanto o seu currículo responde ao que ela pede."
  actions={
    <>
      <Button variant="tertiary" onClick={usarExemplo}>Ver exemplo</Button>
      <Button type="submit">Analisar</Button>
    </>
  }
>
  <Input aria-label="Link da vaga" type="url" placeholder="https://…" value={link} onChange={trocarLink} />
</Empty>
`,
  },
  Vitrine: () => <Empty size="sm" title="Nenhuma vaga ainda" description="Cole o link de uma vaga para começar." className="py-0" />,
  instalacao: {
    principal: `import { Empty } from '@/ds'`,
    granular: `import { Empty } from '@/ds/components/Empty'`,
  },
  uso: `
import { Button, Empty } from '@/ds'

export function SemCurriculos() {
  return (
    <Empty
      title="Nenhum currículo enviado"
      description="Envie um PDF ou DOCX. Ele fica guardado para as próximas análises."
      actions={<Button onClick={enviar}>Enviar currículo</Button>}
    />
  )
}
`,
  quandoUsar: [
    'No primeiro uso de uma tela, quando ainda não há nada para listar: nenhum currículo, nenhuma vaga.',
    'Quando uma busca ou um filtro não encontra nada, com variant="no-results".',
    'Quando o conteúdo não carregou, com variant="error" e uma ação para tentar de novo.',
  ],
  quandoNaoUsar: [
    'Enquanto o conteúdo está carregando: use Skeleton.',
    'Para um erro de campo ou de envio: a mensagem fica junto do campo ou em um Alert.',
    'Para uma área que pode ficar vazia sem problema, como comentários opcionais: uma linha de texto basta.',
  ],
  exemplos: [
    {
      titulo: 'Tamanhos',
      descricao: 'sm para dentro de cards e painéis, base para uma seção, lg para a página inteira.',
      disposicao: 'livre',
      codigo: `
<Empty size="sm" title="Nenhuma vaga ainda" description="Cole o link de uma vaga para começar." />
<Empty size="base" title="Nenhuma vaga ainda" description="Cole o link de uma vaga para começar." />
<Empty size="lg" title="Nenhuma vaga ainda" description="Cole o link de uma vaga para começar." />
`,
      Preview: () => (
        <div className="grid items-center gap-16 @tela-md:grid-cols-3">
          {(['sm', 'base', 'lg'] as const).map((size) => (
            <div key={size} className="flex flex-col items-center gap-8">
              <Empty size={size} title="Nenhuma vaga ainda" description="Cole o link de uma vaga para começar." />
              <span className="text-ds-pequeno text-ds-subtle">{size}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      titulo: 'Com caixa de comando copiável',
      descricao: 'commandLine mostra um texto de uma linha em uma caixa com botão de copiar. Aqui, um link de vaga para quem quer testar sem ter uma em mãos.',
      disposicao: 'livre',
      codigo: `
<Empty
  title="Nenhuma vaga ainda"
  description="Sem uma vaga em mãos? Copie este link de exemplo e cole no campo de análise."
  commandLine="https://www.linkedin.com/jobs/view/product-designer-pleno"
  commandLabel="Copiar link de exemplo"
/>
`,
      Preview: () => (
        <Empty
          title="Nenhuma vaga ainda"
          description="Sem uma vaga em mãos? Copie este link de exemplo e cole no campo de análise."
          commandLine={LINK_DE_EXEMPLO}
          commandLabel="Copiar link de exemplo"
        />
      ),
    },
    {
      titulo: 'Com ações',
      descricao: 'O conteúdo filho entra entre o texto e as ações: aqui, o campo para colar o link. A ação principal vem por último; "Ver exemplo" preenche o campo.',
      disposicao: 'livre',
      codigo: `
<form onSubmit={analisar}>
  <Empty
    title="Nenhuma vaga ainda"
    description="Cole o link de uma vaga para ver o quanto o seu currículo responde ao que ela pede."
    actions={
      <>
        <Button variant="tertiary" onClick={usarExemplo}>Ver exemplo</Button>
        <Button type="submit">Analisar</Button>
      </>
    }
  >
    <Input aria-label="Link da vaga" type="url" placeholder="https://…" value={link} error={erro} onChange={trocarLink} />
  </Empty>
</form>

<Empty
  title="Nenhum currículo enviado"
  description="Envie um PDF ou DOCX. Ele fica guardado para as próximas análises."
  actions={<Button leftIcon={DocumentUpload} onClick={enviar}>Enviar currículo</Button>}
/>
`,
      Preview: () => (
        <div className="grid items-start gap-16 @tela-lg:grid-cols-2">
          <NenhumaVaga />
          <NenhumCurriculo />
        </div>
      ),
    },
    {
      titulo: 'Mínima',
      descricao: 'Só o título, sem ilustração, para espaços pequenos como uma lista dentro de um card. illustration={null} tira o desenho.',
      codigo: `<Empty size="sm" illustration={null} title="Nenhum currículo enviado" />`,
      Preview: () => (
        <div className="w-full max-w-[320px] rounded-ds-md border border-dashed border-ds-line">
          <Empty size="sm" illustration={null} title="Nenhum currículo enviado" />
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Diga o que falta e o que fazer',
      texto: 'O título nomeia o que não existe: "Nenhuma vaga ainda". A descrição aponta o próximo passo. Evite "Ops!" e textos que só constatam o vazio.',
    },
    {
      titulo: 'Uma ação principal',
      texto: 'O estado vazio é o melhor lugar para começar: ofereça o botão que cria o primeiro item. Uma segunda ação, mais leve, pode mostrar um exemplo.',
    },
    {
      titulo: 'Ilustração por situação',
      tabela: {
        colunas: ['variant', 'Quando', 'Desenho'],
        linhas: [
          ['no-data', 'Ainda não há nada.', 'Documento vazio com a linha de leitura.'],
          ['no-results', 'A busca ou o filtro não encontrou nada.', 'Linhas de uma lista com a lupa por cima.'],
          ['error', 'O conteúdo não carregou.', 'Conexão interrompida entre dois pontos.'],
        ],
      },
    },
  ],
  acessibilidade: [
    {
      titulo: 'Título no nível certo',
      texto: 'O título é um cabeçalho de verdade, h3 por padrão. Ajuste com titleAs para manter a hierarquia da página, sem pular níveis.',
    },
    {
      titulo: 'Ilustração decorativa',
      texto: 'O desenho é aria-hidden: tudo o que importa está no título e na descrição. Uma ilustração própria deve seguir a mesma regra.',
    },
    {
      titulo: 'Caixa copiável',
      texto: 'O botão de copiar leva o nome passado em commandLabel, e a confirmação "Copiado" é anunciada por uma região viva. O texto da caixa também pode ser selecionado à mão.',
    },
    {
      titulo: 'Campos e erros',
      texto: 'Um campo colocado como filho precisa de rótulo, visível ou por aria-label, e o erro dele fica ligado ao campo, como em qualquer formulário.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa pelo botão de copiar, pelo conteúdo filho e pelas ações, nessa ordem.'],
          ['Enter ou Espaço', 'Ativa o botão com o foco.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'O detalhe em cor da ilustração se move no hover. Com a preferência por menos movimento, ele fica parado.',
    },
  ],
  api: [
    {
      nome: 'Empty',
      props: [
        { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'O que não existe ali.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Por que está vazio e qual é o próximo passo.' },
        { nome: 'size', tipo: "'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Tamanho da ilustração, do texto e dos espaços.' },
        { nome: 'variant', tipo: "'no-data' | 'no-results' | 'error'", padrao: "'no-data'", descricao: 'Escolhe a ilustração.' },
        { nome: 'commandLine', tipo: 'string', descricao: 'Texto de uma linha em caixa copiável.' },
        { nome: 'commandLabel', tipo: 'string', padrao: "'Copiar'", descricao: 'Nome acessível do botão de copiar.' },
        { nome: 'children', tipo: 'ReactNode', descricao: 'Conteúdo livre entre o texto e as ações, como um campo.' },
        { nome: 'actions', tipo: 'ReactNode', descricao: 'Botões embaixo de tudo. A principal vem por último.' },
        { nome: 'illustration', tipo: 'ReactNode', descricao: 'Troca a ilustração. null tira o desenho.' },
        { nome: 'titleAs', tipo: "'h2' | 'h3' | 'h4'", padrao: "'h3'", descricao: 'Nível do título.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
  ],
}
