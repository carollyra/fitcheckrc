import { useState } from 'react'
import { Button } from '../../components/Button'
import { Toast, Toaster, toast } from '../../components/Toast'
import type { ComponenteDoc } from '../tipos'

const esperar = <Dado,>(ms: number, dado: Dado) => new Promise<Dado>((resolver) => window.setTimeout(() => resolver(dado), ms))

const proximas = ['Pesquisa', 'Métricas', 'Acessibilidade']

function AtualizacaoFuncional() {
  const [passo, setPasso] = useState(-1)
  const lendo = passo >= 0 && passo < proximas.length

  const comecar = () => {
    setPasso(0)
    toast({ id: 'leitura', title: 'Lendo o currículo', description: 'Encontradas: Figma', loading: true, duration: Infinity })
  }

  const avancar = () => {
    const palavra = proximas[passo]
    const ultima = passo === proximas.length - 1
    toast.update('leitura', (atual) => ({
      title: ultima ? 'Leitura concluída' : atual.title,
      description: `${typeof atual.description === 'string' ? atual.description : 'Encontradas:'}, ${palavra}`,
      loading: !ultima,
      tone: ultima ? 'success' : 'neutral',
      duration: ultima ? 5000 : Infinity,
    }))
    setPasso(passo + 1)
  }

  return (
    <>
      <Button variant="tertiary" onClick={comecar}>
        {passo < 0 ? 'Começar leitura' : 'Recomeçar'}
      </Button>
      <Button variant="tertiary" disabled={!lendo} onClick={avancar}>
        Achar a próxima palavra
      </Button>
    </>
  )
}

function ComPromise() {
  const [analisando, setAnalisando] = useState(false)
  const analisar = (falhar: boolean) => {
    setAnalisando(true)
    const tarefa = esperar(2000, 86).then((nota) => {
      if (falhar) throw new Error('sem conexão')
      return nota
    })
    toast
      .promise(tarefa, {
        loading: 'Analisando…',
        success: (nota) => `Análise pronta · ${nota}/100`,
        error: { title: 'A análise não terminou', description: 'Confira a conexão e tente de novo.' },
      })
      .catch(() => undefined)
      .finally(() => setAnalisando(false))
  }
  return (
    <>
      <Button loading={analisando} onClick={() => analisar(false)}>
        Analisar currículo
      </Button>
      <Button variant="tertiary" disabled={analisando} onClick={() => analisar(true)}>
        Simular falha
      </Button>
    </>
  )
}

export const doc: ComponenteDoc = {
  slug: 'toast',
  titulo: 'Toast',
  descricao: 'Aviso breve que aparece no canto da tela, confirma o que acabou de acontecer e some sozinho.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <>
        <Button onClick={() => toast.success('Versão salva', { description: 'Product Designer Pleno · Nubank' })}>Salvar versão</Button>
        <Toaster />
      </>
    ),
    codigo: `
// Uma vez, perto da raiz do app
<Toaster />

// De qualquer lugar
<Button onClick={() => toast.success('Versão salva', { description: 'Product Designer Pleno · Nubank' })}>
  Salvar versão
</Button>
`,
  },
  Vitrine: () => (
    <div className="w-[260px]">
      <Toast tone="success" title="Versão salva" description="Product Designer Pleno · Nubank" />
    </div>
  ),
  instalacao: {
    principal: `import { Toaster, toast } from '@/ds'`,
    granular: `import { Toaster, toast } from '@/ds/components/Toast'`,
  },
  uso: `
import { Toaster, toast } from '@/ds'

// Uma vez, na raiz do app
export function App() {
  return (
    <>
      <Rotas />
      <Toaster />
    </>
  )
}

// Em qualquer componente ou função, sem hook
function salvar() {
  toast.success('Versão salva')
}
`,
  quandoUsar: [
    'Para confirmar uma ação que a pessoa acabou de fazer: salvar, copiar, excluir.',
    'Para oferecer "Desfazer" logo depois de uma ação que tem volta.',
    'Para acompanhar uma tarefa em segundo plano, como uma análise em andamento.',
    'Para avisar de um erro que não está ligado a um campo, como falta de conexão.',
  ],
  quandoNaoUsar: [
    'Para um erro de campo: a mensagem fica junto do campo.',
    'Para algo que a pessoa precisa responder: use Dialog.',
    'Para um aviso que precisa ficar na tela, como o limite do plano: use Banner ou Alert na página.',
    'Para conteúdo longo ou com várias ações: o toast some, e quem não leu a tempo perde.',
  ],
  exemplos: [
    {
      titulo: 'Título e descrição',
      descricao: 'O título diz o que aconteceu. A descrição dá o detalhe.',
      codigo: `toast({ title: 'Currículo enviado', description: 'curriculo-marina-2026.pdf · 2 páginas' })`,
      Preview: () => (
        <Button variant="tertiary" onClick={() => toast({ title: 'Currículo enviado', description: 'curriculo-marina-2026.pdf · 2 páginas' })}>
          Enviar currículo
        </Button>
      ),
    },
    {
      titulo: 'Só título',
      descricao: 'A forma mais comum. Um texto como primeiro argumento vira o título.',
      codigo: `toast('Link da vaga copiado')`,
      Preview: () => (
        <Button variant="tertiary" onClick={() => toast('Link da vaga copiado')}>
          Copiar link
        </Button>
      ),
    },
    {
      titulo: 'Só descrição',
      descricao: 'Para uma frase corrida, sem destaque.',
      codigo: `toast({ description: 'Suas alterações são salvas a cada mudança.' })`,
      Preview: () => (
        <Button variant="tertiary" onClick={() => toast({ description: 'Suas alterações são salvas a cada mudança.' })}>
          Mostrar aviso
        </Button>
      ),
    },
    {
      titulo: 'Sucesso',
      codigo: `toast.success('Versão salva', { description: 'Product Designer Pleno · Nubank' })`,
      Preview: () => (
        <Button variant="tertiary" onClick={() => toast.success('Versão salva', { description: 'Product Designer Pleno · Nubank' })}>
          Salvar versão
        </Button>
      ),
    },
    {
      titulo: 'Erro',
      descricao: 'É anunciado na hora pelo leitor de tela, com role="alert". Diga o que houve e o que fazer.',
      codigo: `toast.error('Não deu para ler o PDF', { description: 'O arquivo parece ser uma imagem. Envie um PDF com texto selecionável.' })`,
      Preview: () => (
        <Button
          variant="tertiary"
          onClick={() => toast.error('Não deu para ler o PDF', { description: 'O arquivo parece ser uma imagem. Envie um PDF com texto selecionável.' })}
        >
          Enviar PDF sem texto
        </Button>
      ),
    },
    {
      titulo: 'Alerta',
      codigo: `toast.warning('Última análise grátis de hoje', { description: 'O plano Grátis tem 3 análises por dia.' })`,
      Preview: () => (
        <Button variant="tertiary" onClick={() => toast.warning('Última análise grátis de hoje', { description: 'O plano Grátis tem 3 análises por dia.' })}>
          Usar a 3ª análise
        </Button>
      ),
    },
    {
      titulo: 'Info',
      codigo: `toast.info('A vaga foi atualizada', { description: 'Refaça a análise para comparar com o texto novo.' })`,
      Preview: () => (
        <Button variant="tertiary" onClick={() => toast.info('A vaga foi atualizada', { description: 'Refaça a análise para comparar com o texto novo.' })}>
          Abrir vaga
        </Button>
      ),
    },
    {
      titulo: 'Vários',
      descricao: 'Os toasts empilham, o mais novo embaixo. Passando do limite do Toaster (4), os mais antigos saem.',
      codigo: `
toast('Currículo enviado')
toast.success('Análise pronta · 86/100')
toast.info('2 ajustes sugeridos')
`,
      Preview: () => (
        <Button
          variant="tertiary"
          onClick={() => {
            toast('Currículo enviado')
            window.setTimeout(() => toast.success('Análise pronta · 86/100'), 300)
            window.setTimeout(() => toast.info('2 ajustes sugeridos'), 600)
          }}
        >
          Mostrar três
        </Button>
      ),
    },
    {
      titulo: 'Sem duplicar (id)',
      descricao: 'Com um id fixo, chamar de novo atualiza o toast que já está na tela e recomeça a contagem, em vez de empilhar outro igual.',
      codigo: `toast.warning('Você está sem conexão', { id: 'conexao', description: 'As alterações serão enviadas quando ela voltar.' })`,
      Preview: () => (
        <Button
          variant="tertiary"
          onClick={() => toast.warning('Você está sem conexão', { id: 'conexao', description: 'As alterações serão enviadas quando ela voltar.' })}
        >
          Clique várias vezes
        </Button>
      ),
    },
    {
      titulo: 'Atualização funcional',
      descricao: 'toast.update aceita uma função que recebe as opções atuais do toast e devolve o que muda. Serve para somar ao que já está escrito.',
      codigo: `
toast({ id: 'leitura', title: 'Lendo o currículo', description: 'Encontradas: Figma', loading: true, duration: Infinity })

toast.update('leitura', (atual) => ({
  description: \`\${atual.description}, \${palavra}\`,
}))
`,
      Preview: AtualizacaoFuncional,
    },
    {
      titulo: 'Conteúdo customizado',
      descricao: 'content entra no lugar de título e descrição. O ícone do tom, as ações e o botão de fechar continuam.',
      codigo: `
toast({
  content: (
    <div className="flex items-center gap-12">
      <span className="flex size-36 items-center justify-center rounded-ds-full bg-ds-sucesso-tint font-semibold text-ds-sucesso-texto">86</span>
      <div>
        <p className="font-semibold">Product Designer Pleno · Nubank</p>
        <p className="text-ds-subtle">6 de 6 palavras-chave</p>
      </div>
    </div>
  ),
})
`,
      Preview: () => (
        <Button
          variant="tertiary"
          onClick={() =>
            toast({
              content: (
                <div className="flex items-center gap-12 text-ds-legenda">
                  <span className="flex size-36 shrink-0 items-center justify-center rounded-ds-full bg-ds-sucesso-tint font-semibold text-ds-sucesso-texto">86</span>
                  <div className="flex min-w-0 flex-col">
                    <p className="font-semibold text-ds-strong">Product Designer Pleno · Nubank</p>
                    <p className="text-ds-subtle">6 de 6 palavras-chave</p>
                  </div>
                </div>
              ),
            })
          }
        >
          Mostrar nota
        </Button>
      ),
    },
    {
      titulo: 'Botões de ação',
      descricao: 'Uma ação fica ao lado do texto. Com duas, elas descem para baixo dele. Clicar em qualquer uma fecha o toast.',
      codigo: `
toast('Currículo excluído', {
  action: { label: 'Desfazer', onClick: restaurar },
})

toast.success('Análise pronta · 86/100', {
  duration: 8000,
  actions: [
    { label: 'Ver análise', onClick: abrirAnalise },
    { label: 'Baixar PDF', onClick: baixarPdf },
  ],
})
`,
      Preview: () => (
        <>
          <Button
            variant="tertiary"
            onClick={() => toast('Currículo excluído', { action: { label: 'Desfazer', onClick: () => toast.success('Currículo restaurado') } })}
          >
            Uma ação
          </Button>
          <Button
            variant="tertiary"
            onClick={() =>
              toast.success('Análise pronta · 86/100', {
                duration: 8000,
                actions: [
                  { label: 'Ver análise', onClick: () => toast('Abrindo a análise') },
                  { label: 'Baixar PDF', onClick: () => toast('Baixando o PDF') },
                ],
              })
            }
          >
            Duas ações
          </Button>
        </>
      ),
    },
    {
      titulo: 'Promise',
      descricao: 'toast.promise mostra o carregamento e troca o mesmo toast pelo resultado. Enquanto carrega, ele não some sozinho.',
      codigo: `
toast.promise(analisar(curriculo, vaga), {
  loading: 'Analisando…',
  success: (analise) => \`Análise pronta · \${analise.nota}/100\`,
  error: { title: 'A análise não terminou', description: 'Confira a conexão e tente de novo.' },
})
`,
      Preview: ComPromise,
    },
  ],
  diretrizes: [
    {
      titulo: 'Curto e no passado',
      texto: 'O toast confirma algo que já aconteceu: "Versão salva", "Link copiado". Uma linha de título e, no máximo, uma de descrição.',
    },
    {
      titulo: 'Tempo na tela',
      texto: 'O padrão é 5 segundos. Aumente quando houver ação ou texto mais longo. Erros que pedem providência podem ficar até a pessoa fechar, com duration: Infinity.',
    },
    {
      titulo: 'Nada essencial só no toast',
      texto: 'Quem estava olhando para outro lugar perde o aviso. Se a informação importa depois, ela também precisa estar na página.',
    },
    {
      titulo: 'Um Toaster por app',
      texto: 'Monte <Toaster /> uma vez, na raiz. Se houver mais de um montado, só o primeiro desenha, para os avisos não aparecerem em dobro.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Região viva',
      texto: 'Cada toast é role="status" e é lido quando o leitor de tela fica livre, sem tirar o foco de onde está. O de erro é role="alert" e interrompe. A pilha é uma região com o nome "Notificações".',
    },
    {
      titulo: 'Pausa no hover e no foco',
      texto: 'Com o ponteiro sobre a pilha ou o foco dentro dela, a contagem de todos os toasts para e só volta quando a pessoa sai. Ninguém perde o aviso enquanto lê ou alcança um botão.',
    },
    {
      titulo: 'Fechar pelo teclado',
      texto: 'Cada toast recebe foco pelo Tab. Com o foco nele ou em um botão dele, Esc fecha só aquele toast, sem fechar um diálogo que esteja aberto por baixo, e o foco vai para o toast vizinho ou volta para onde estava.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao toast e, depois, às ações e ao botão de fechar.'],
          ['Enter ou Espaço', 'Em uma ação, executa e fecha o toast.'],
          ['Esc', 'Fecha o toast que está com o foco.'],
        ],
      },
    },
    {
      titulo: 'Arrasto e movimento',
      texto: 'Arrastar para o lado fecha o toast, mas o botão de fechar faz o mesmo sem gesto. Com a preferência por menos movimento, a entrada e a saída são só de opacidade.',
    },
  ],
  api: [
    {
      nome: 'toast(opcoes)',
      descricao: 'toast(titulo, opcoes?) ou toast(opcoes). Devolve o id. toast.success, toast.error, toast.warning e toast.info têm a mesma assinatura e definem o tom.',
      props: [
        { nome: 'title', tipo: 'ReactNode', descricao: 'Linha principal.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Linha de apoio.' },
        { nome: 'tone', tipo: "'neutral' | 'info' | 'success' | 'warning' | 'danger'", padrao: "'neutral'", descricao: 'Ícone e cor. danger é anunciado como alerta.' },
        { nome: 'id', tipo: 'string | number', descricao: 'Com um id que já está na tela, atualiza em vez de duplicar.' },
        { nome: 'duration', tipo: 'number', padrao: '5000', descricao: 'Tempo na tela, em ms. 0 ou Infinity mantém até fechar.' },
        { nome: 'action', tipo: '{ label: string; onClick: () => void }', descricao: 'Uma ação ao lado do texto.' },
        { nome: 'actions', tipo: 'ToastAction[]', descricao: 'Mais de uma ação, embaixo do texto.' },
        { nome: 'content', tipo: 'ReactNode', descricao: 'Conteúdo livre, no lugar de título e descrição.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Troca o ícone pelo indicador de carregamento.' },
      ],
    },
    {
      nome: 'toast.promise()',
      descricao: 'toast.promise(promise, etapas). Devolve a mesma Promise.',
      props: [
        { nome: 'loading', tipo: 'ReactNode | ToastOptions', obrigatoria: true, descricao: 'O que mostrar enquanto a Promise não termina.' },
        { nome: 'success', tipo: 'ReactNode | ToastOptions | ((dado) => …)', obrigatoria: true, descricao: 'O que mostrar quando ela resolve. Como função, recebe o resultado.' },
        { nome: 'error', tipo: 'ReactNode | ToastOptions | ((erro) => …)', obrigatoria: true, descricao: 'O que mostrar quando ela rejeita.' },
        { nome: 'id', tipo: 'string | number', descricao: 'Id fixo para o toast.' },
      ],
    },
    {
      nome: 'toast.update() e toast.dismiss()',
      props: [
        { nome: 'toast.update(id, opcoes)', tipo: 'ToastOptions | ((atual: ToastOptions) => ToastOptions)', descricao: 'Troca partes de um toast na tela e recomeça a contagem.' },
        { nome: 'toast.dismiss(id?)', tipo: 'string | number', descricao: 'Fecha um toast. Sem id, fecha todos.' },
      ],
    },
    {
      nome: 'Toaster',
      descricao: 'Desenha a pilha, num portal em document.body.',
      props: [
        { nome: 'position', tipo: "'bottom-right' | 'bottom-center' | 'top-right' | 'top-center'", padrao: "'bottom-right'", descricao: 'Canto da tela.' },
        { nome: 'limit', tipo: 'number', padrao: '4', descricao: 'Quantos toasts ficam à vista.' },
        { nome: 'duration', tipo: 'number', padrao: '5000', descricao: 'Duração padrão, em ms.' },
        { nome: 'label', tipo: 'string', padrao: "'Notificações'", descricao: 'Nome da região para leitores de tela.' },
      ],
    },
    {
      nome: 'Toast',
      descricao: 'A peça visual, para usar parada em uma tela ou em documentação. Aceita title, description, tone, loading, content, action e actions.',
      props: [
        { nome: 'onClose', tipo: '() => void', descricao: 'Com ela, aparece o botão de fechar.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes da caixa.' },
      ],
    },
  ],
}
