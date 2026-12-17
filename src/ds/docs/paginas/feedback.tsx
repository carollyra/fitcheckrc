import { Magicpen, Refresh, SearchNormal1, Setting2, Tag } from 'iconsax-react'
import { useState, type ReactNode } from 'react'
import { Alert, type AlertTone } from '../../components/Alert'
import { Button } from '../../components/Button'
import { EmptyState, type EmptyStateSize, type EmptyStateVariant } from '../../components/EmptyState'
import { Modal, type ModalSize } from '../../components/Modal'
import { Popover, type PopoverPlacement } from '../../components/Popover'
import { Sheet, type SheetSide, type SheetSize } from '../../components/Sheet'
import { Toast, ToastProvider, useToast, type ToastTone } from '../../components/Toast'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

const TAMANHOS = ['sm', 'md', 'lg'] as const

function Paragrafo({ children }: { children: ReactNode }) {
  return <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">{children}</p>
}

/** Campo de texto simples, só para os exemplos com formulário. */
function CampoDeExemplo({ rotulo, ...resto }: { rotulo: string; defaultValue?: string; placeholder?: string; 'data-autofocus'?: boolean }) {
  return (
    <label className="flex flex-col gap-6 text-ds-footnote font-medium text-ds-fg">
      {rotulo}
      <input
        type="text"
        className="ds-foco h-40 rounded-ds-sm border border-ds-border-strong bg-ds-surface px-12 text-ds-subheadline font-normal text-ds-fg placeholder:text-ds-fg-subtle"
        {...resto}
      />
    </label>
  )
}

/* ----------------------------------- Toast ----------------------------------- */

const TONS_DE_TOAST: ToastTone[] = ['neutral', 'info', 'success', 'warning', 'danger']

const textosDeToast: Record<ToastTone, { title: string; description: string }> = {
  neutral: { title: 'Currículo salvo', description: 'A versão para a vaga de Designer de produto está no histórico.' },
  info: { title: 'Análise em andamento', description: 'Avisamos quando a comparação com a vaga terminar.' },
  success: { title: 'Aderência de 82%', description: 'Três palavras-chave novas foram reconhecidas.' },
  warning: { title: 'Vaga sem requisitos claros', description: 'A análise pode ficar menos precisa.' },
  danger: { title: 'Não foi possível ler o PDF', description: 'Envie o arquivo de novo ou cole o texto do currículo.' },
}

function ConteudoToast() {
  const { toast, dismiss } = useToast()
  const [desfeitos, setDesfeitos] = useState(0)

  return (
    <>
      <Exemplo
        descricao="Os toasts aparecem no canto inferior direito. Passe o mouse para pausar o tempo, arraste para o lado para dispensar."
        codigo={`
import { ToastProvider, useToast } from '@/ds/components/Toast'

// uma vez, perto da raiz do app
<ToastProvider>
  <App />
</ToastProvider>

// em qualquer componente
const { toast } = useToast()

<Button
  onClick={() =>
    toast({
      tone: 'success',
      title: 'Etiqueta removida',
      description: '"Figma" saiu do currículo.',
      action: { label: 'Desfazer', onClick: desfazer },
    })
  }
>
  Remover etiqueta
</Button>
`}
      >
        <Button
          leftIcon={Tag}
          onClick={() =>
            toast({
              tone: 'success',
              title: 'Etiqueta removida',
              description: '"Figma" saiu do currículo.',
              action: { label: 'Desfazer', onClick: () => setDesfeitos((total) => total + 1) },
            })
          }
        >
          Remover etiqueta
        </Button>
        <Button variant="tertiary" onClick={() => dismiss()}>
          Fechar todos
        </Button>
        <p className="w-full text-center font-ds-mono text-ds-caption1 text-ds-fg-subtle">desfeitos: {desfeitos}</p>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O tom muda o ícone. Danger interrompe o leitor de tela, os outros esperam a vez.">
        <Variantes colunas={2}>
          {TONS_DE_TOAST.map((tom) => (
            <Variante key={tom} rotulo={tom}>
              <Toast tone={tom} {...textosDeToast[tom]} onClose={() => {}} />
            </Variante>
          ))}
          <Variante rotulo="disparar">
            <div className="flex flex-wrap justify-center gap-8">
              {TONS_DE_TOAST.map((tom) => (
                <Button key={tom} size="sm" variant="tertiary" onClick={() => toast({ tone: tom, ...textosDeToast[tom] })}>
                  {tom}
                </Button>
              ))}
            </div>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={2}>
          <Variante rotulo="só título">
            <Toast title="Link copiado" onClose={() => {}} />
          </Variante>
          <Variante rotulo="com descrição">
            <Toast title="Currículo salvo" description="A versão está no histórico." onClose={() => {}} />
          </Variante>
          <Variante rotulo="com ação">
            <Toast tone="success" title="Etiqueta removida" action={{ label: 'Desfazer', onClick: () => {} }} onClose={() => {}} />
          </Variante>
          <Variante rotulo="sem botão de fechar">
            <Toast tone="info" title="Análise em andamento" />
          </Variante>
          <Variante rotulo="persistente (duration: 0)">
            <Button
              size="sm"
              variant="tertiary"
              onClick={() => toast({ tone: 'warning', title: 'Sessão prestes a expirar', description: 'Salve o que estiver editando.', duration: 0 })}
            >
              Disparar
            </Button>
          </Variante>
          <Variante rotulo="pilha (limit: 4)">
            <Button
              size="sm"
              variant="tertiary"
              onClick={() => TONS_DE_TOAST.forEach((tom, i) => window.setTimeout(() => toast({ tone: tom, ...textosDeToast[tom] }), i * 250))}
            >
              Disparar cinco
            </Button>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <Paragrafo>
          A pilha é uma região com nome e aria-live="polite", então cada toast novo é anunciado sem tirar o foco de onde está. O tempo pausa
          enquanto o mouse ou o foco estiverem na pilha. Com movimento reduzido, a entrada vira um fade simples. Não coloque em toast nada que
          a pessoa precise para continuar: para isso, use Alert ou Modal.
        </Paragrafo>
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="toast(opções)"
          linhas={[
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Mensagem principal, curta.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Complemento em uma linha ou duas.' },
            { nome: 'tone', tipo: "'neutral' | 'info' | 'success' | 'warning' | 'danger'", padrao: "'neutral'", descricao: 'Define o ícone e a urgência do anúncio.' },
            { nome: 'action', tipo: '{ label: string; onClick: () => void }', descricao: 'Uma ação curta, como Desfazer. Clicar nela fecha o toast.' },
            { nome: 'duration', tipo: 'number', padrao: '5000', descricao: 'Tempo na tela em ms. Zero ou Infinity mantém até a pessoa fechar.' },
          ]}
        />
        <Props
          titulo="useToast()"
          linhas={[
            { nome: 'toast', tipo: '(opções: ToastOptions) => number', descricao: 'Empilha um toast e devolve o id.' },
            { nome: 'dismiss', tipo: '(id?: number) => void', descricao: 'Fecha um toast pelo id. Sem id, fecha todos.' },
          ]}
        />
        <Props
          titulo="ToastProvider"
          linhas={[
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'O app.' },
            { nome: 'position', tipo: "'bottom-right' | 'bottom-center' | 'top-right' | 'top-center'", padrao: "'bottom-right'", descricao: 'Canto da pilha.' },
            { nome: 'limit', tipo: 'number', padrao: '4', descricao: 'Quantos toasts ficam na pilha. Os mais antigos saem primeiro.' },
            { nome: 'duration', tipo: 'number', padrao: '5000', descricao: 'Duração padrão em ms.' },
            { nome: 'label', tipo: 'string', padrao: "'Notificações'", descricao: 'Nome da região para leitores de tela.' },
          ]}
        />
        <Props
          titulo="Toast (peça visual)"
          linhas={[
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Mensagem principal.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Complemento.' },
            { nome: 'tone', tipo: 'ToastTone', padrao: "'neutral'", descricao: 'Tom do ícone.' },
            { nome: 'action', tipo: '{ label: string; onClick: () => void }', descricao: 'Ação curta.' },
            { nome: 'onClose', tipo: '() => void', descricao: 'Com esta prop, aparece o botão de fechar.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
      </Secao>
    </>
  )
}

function PaginaToast() {
  return (
    <ToastProvider>
      <ConteudoToast />
    </ToastProvider>
  )
}

/* ----------------------------------- Alert ----------------------------------- */

const TONS_DE_ALERTA: AlertTone[] = ['info', 'success', 'warning', 'danger', 'neutral']

const textosDeAlerta: Record<AlertTone, { title: string; texto: string }> = {
  info: { title: 'A vaga foi atualizada', texto: 'A empresa mudou os requisitos ontem. Refaça a análise para ver a aderência atual.' },
  success: { title: 'Currículo sob medida', texto: 'Todas as palavras-chave obrigatórias da vaga aparecem no seu currículo.' },
  warning: { title: 'Três etiquetas ainda faltam', texto: 'Sem elas, o currículo pode ser barrado na triagem automática.' },
  danger: { title: 'Não foi possível analisar', texto: 'O arquivo enviado está protegido por senha. Envie uma versão sem proteção.' },
  neutral: { title: 'Você tem 2 análises neste mês', texto: 'O plano gratuito renova no dia 1º.' },
}

function PaginaAlert() {
  const [visivel, setVisivel] = useState(true)

  return (
    <>
      <Exemplo
        codigo={`
import { Alert } from '@/ds/components/Alert'

<Alert
  tone="warning"
  title="Três etiquetas ainda faltam"
  onClose={() => setVisivel(false)}
  actions={
    <>
      <Button size="sm" variant="secondary">Ver etiquetas</Button>
      <Button size="sm" variant="ghost">Agora não</Button>
    </>
  }
>
  Sem elas, o currículo pode ser barrado na triagem automática.
</Alert>
`}
      >
        <div className="flex w-full max-w-ds-prosa flex-col items-center gap-16">
          {visivel ? (
            <Alert
              tone="warning"
              title={textosDeAlerta.warning.title}
              onClose={() => setVisivel(false)}
              actions={
                <>
                  <Button size="sm" variant="secondary">
                    Ver etiquetas
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setVisivel(false)}>
                    Agora não
                  </Button>
                </>
              }
            >
              {textosDeAlerta.warning.texto}
            </Alert>
          ) : (
            <Button variant="tertiary" leftIcon={Refresh} onClick={() => setVisivel(true)}>
              Mostrar o aviso de novo
            </Button>
          )}
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O tom acompanha a gravidade. Não use danger para o que é só informativo.">
        <Variantes colunas={2}>
          {TONS_DE_ALERTA.map((tom) => (
            <Variante key={tom} rotulo={tom}>
              <Alert tone={tom} title={textosDeAlerta[tom].title} role="presentation">
                {textosDeAlerta[tom].texto}
              </Alert>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={2}>
          <Variante rotulo="só texto">
            <Alert role="presentation">A análise usa a descrição pública da vaga.</Alert>
          </Variante>
          <Variante rotulo="só título">
            <Alert role="presentation" tone="success" title="Currículo enviado para análise" />
          </Variante>
          <Variante rotulo="sem ícone">
            <Alert role="presentation" tone="neutral" icon={false} title="Plano gratuito">
              Duas análises por mês.
            </Alert>
          </Variante>
          <Variante rotulo="ícone próprio">
            <Alert role="presentation" tone="info" icon={Magicpen} title="Sugestão do assistente">
              Troque "responsável por" por um verbo de ação.
            </Alert>
          </Variante>
          <Variante rotulo="com fechar">
            <Alert role="presentation" tone="info" title="A vaga foi atualizada" onClose={() => {}}>
              Refaça a análise.
            </Alert>
          </Variante>
          <Variante rotulo="com ações">
            <Alert
              role="presentation"
              tone="danger"
              title="Não foi possível analisar"
              actions={
                <Button size="sm" variant="secondary">
                  Enviar de novo
                </Button>
              }
            >
              O arquivo está protegido por senha.
            </Alert>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <Paragrafo>
          Os tons danger e warning usam role="alert" e são anunciados na hora. Os outros usam role="status" e esperam o leitor de tela terminar
          a frase atual. A cor nunca é o único sinal: o ícone e o título dizem a mesma coisa. Se o aviso já está na tela quando a página abre,
          passe um role mais calmo pela prop role.
        </Paragrafo>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'tone', tipo: "'info' | 'success' | 'warning' | 'danger' | 'neutral'", padrao: "'info'", descricao: 'Cor, ícone e urgência do anúncio.' },
            { nome: 'title', tipo: 'ReactNode', descricao: 'Título curto.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Texto do aviso.' },
            { nome: 'icon', tipo: 'Icon | false', padrao: 'ícone do tom', descricao: 'Troca o ícone. false tira o ícone.' },
            { nome: 'actions', tipo: 'ReactNode', descricao: 'Botões ou links embaixo do texto.' },
            { nome: 'onClose', tipo: '() => void', descricao: 'Com esta prop, aparece o botão de fechar. Quem usa decide tirar o aviso da tela.' },
            { nome: 'role', tipo: 'string', padrao: "'alert' ou 'status'", descricao: 'Sobrescreve o papel escolhido pelo tom.' },
            { nome: '...div', tipo: 'HTMLAttributes', descricao: 'Aceita os atributos nativos de div.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------- Modal ----------------------------------- */

function PaginaModal() {
  const [aberto, setAberto] = useState<string | null>(null)
  const [resposta, setResposta] = useState('nenhuma')
  const fechar = (aberta: boolean) => !aberta && setAberto(null)
  const responder = (texto: string) => {
    setResposta(texto)
    setAberto(null)
  }

  return (
    <>
      <Exemplo
        codigo={`
import { Modal } from '@/ds/components/Modal'

const [aberto, setAberto] = useState(false)

<Button variant="destructive" onClick={() => setAberto(true)}>Excluir análise</Button>

<Modal
  open={aberto}
  onOpenChange={setAberto}
  size="sm"
  title="Excluir esta análise?"
  description="O currículo ajustado e o histórico do chat serão apagados. Não dá para desfazer."
  footer={
    <>
      <Button variant="tertiary" onClick={() => setAberto(false)}>Cancelar</Button>
      <Button variant="destructive" onClick={excluir}>Excluir</Button>
    </>
  }
/>
`}
      >
        <Button variant="destructive" onClick={() => setAberto('excluir')}>
          Excluir análise
        </Button>
        <p className="w-full text-center font-ds-mono text-ds-caption1 text-ds-fg-subtle">última resposta: {resposta}</p>
        <Modal
          open={aberto === 'excluir'}
          onOpenChange={fechar}
          size="sm"
          title="Excluir esta análise?"
          description="O currículo ajustado e o histórico do chat serão apagados. Não dá para desfazer."
          footer={
            <>
              <Button variant="tertiary" onClick={() => responder('cancelou')}>
                Cancelar
              </Button>
              <Button variant="destructive" onClick={() => responder('excluiu')}>
                Excluir
              </Button>
            </>
          }
        />
      </Exemplo>

      <Secao titulo="Variantes" descricao="Confirmação curta, formulário e conteúdo longo com rolagem interna.">
        <Variantes colunas={3}>
          <Variante rotulo="confirmação">
            <Button variant="tertiary" onClick={() => setAberto('excluir')}>
              Abrir
            </Button>
          </Variante>
          <Variante rotulo="formulário (data-autofocus)">
            <Button variant="tertiary" onClick={() => setAberto('renomear')}>
              Abrir
            </Button>
          </Variante>
          <Variante rotulo="conteúdo longo">
            <Button variant="tertiary" onClick={() => setAberto('longo')}>
              Abrir
            </Button>
          </Variante>
        </Variantes>
        <Modal
          open={aberto === 'renomear'}
          onOpenChange={fechar}
          title="Renomear versão"
          description="O nome aparece no histórico e no arquivo exportado."
          footer={
            <>
              <Button variant="tertiary" onClick={() => setAberto(null)}>
                Cancelar
              </Button>
              <Button onClick={() => responder('renomeou')}>Salvar</Button>
            </>
          }
        >
          <CampoDeExemplo rotulo="Nome da versão" defaultValue="Designer de produto, Nuvem" data-autofocus />
        </Modal>
        <Modal
          open={aberto === 'longo'}
          onOpenChange={fechar}
          title="Como calculamos a aderência"
          footer={<Button onClick={() => setAberto(null)}>Entendi</Button>}
        >
          <div className="flex flex-col gap-12">
            {Array.from({ length: 10 }, (_, i) => (
              <p key={i}>
                Comparamos cada requisito da vaga com o texto do seu currículo. Palavras-chave obrigatórias pesam mais do que as desejáveis, e
                sinônimos reconhecidos contam como presentes. O resultado vai de 0 a 100.
              </p>
            ))}
          </div>
        </Modal>
      </Secao>

      <Secao titulo="Tamanhos" descricao="Larguras máximas de 400, 520 e 720px. Em telas estreitas, todos ocupam a largura disponível.">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho: ModalSize) => (
            <Variante key={tamanho} rotulo={tamanho}>
              <Button variant="tertiary" onClick={() => setAberto(`tamanho-${tamanho}`)}>
                Abrir {tamanho}
              </Button>
              <Modal
                open={aberto === `tamanho-${tamanho}`}
                onOpenChange={fechar}
                size={tamanho}
                title={`Modal ${tamanho}`}
                description="A largura muda, o resto continua igual."
                footer={<Button onClick={() => setAberto(null)}>Fechar</Button>}
              >
                Use o menor tamanho que acomode o conteúdo com folga.
              </Modal>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante rotulo="dismissible={false}">
            <Button variant="tertiary" onClick={() => setAberto('travado')}>
              Abrir
            </Button>
          </Variante>
          <Variante rotulo="hideClose">
            <Button variant="tertiary" onClick={() => setAberto('sem-x')}>
              Abrir
            </Button>
          </Variante>
          <Variante rotulo="ação carregando">
            <Button variant="tertiary" onClick={() => setAberto('carregando')}>
              Abrir
            </Button>
          </Variante>
        </Variantes>
        <Modal
          open={aberto === 'travado'}
          onOpenChange={fechar}
          dismissible={false}
          size="sm"
          title="Descartar alterações?"
          description="Esc e clique fora não fecham este diálogo: é preciso escolher."
          footer={
            <>
              <Button variant="tertiary" onClick={() => responder('continuou editando')}>
                Continuar editando
              </Button>
              <Button variant="destructive" onClick={() => responder('descartou')}>
                Descartar
              </Button>
            </>
          }
        />
        <Modal
          open={aberto === 'sem-x'}
          onOpenChange={fechar}
          hideClose
          size="sm"
          title="Análise concluída"
          description="Seu currículo cobre 82% dos requisitos da vaga."
          footer={<Button onClick={() => setAberto(null)}>Ver resultado</Button>}
        />
        <Modal
          open={aberto === 'carregando'}
          onOpenChange={fechar}
          size="sm"
          title="Exportando o currículo"
          description="Isso leva alguns segundos."
          footer={
            <>
              <Button variant="tertiary" onClick={() => setAberto(null)}>
                Cancelar
              </Button>
              <Button loading>Exportar PDF</Button>
            </>
          }
        />
      </Secao>

      <Secao titulo="Acessibilidade">
        <Paragrafo>
          O diálogo usa role="dialog" com aria-modal, e o título e a descrição ficam ligados por aria-labelledby e aria-describedby. Ao abrir,
          o foco vai para o diálogo, ou para o elemento marcado com data-autofocus, e Tab circula só por dentro. Esc, clique fora e o botão do
          canto fecham, e o foco volta para quem abriu. A rolagem da página fica travada enquanto isso.
        </Paragrafo>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'open', tipo: 'boolean', obrigatoria: true, descricao: 'Se o diálogo está aberto.' },
            { nome: 'onOpenChange', tipo: '(open: boolean) => void', obrigatoria: true, descricao: 'Chamado com false quando a pessoa pede para fechar.' },
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título, que também dá nome ao diálogo.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de apoio embaixo do título.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Corpo. Rola por dentro quando não cabe na tela.' },
            { nome: 'footer', tipo: 'ReactNode', descricao: 'Ações, alinhadas à direita. A principal vem por último.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Largura máxima de 400, 520 ou 720px.' },
            { nome: 'dismissible', tipo: 'boolean', padrao: 'true', descricao: 'false desliga o fechar por Esc e por clique fora.' },
            { nome: 'hideClose', tipo: 'boolean', padrao: 'false', descricao: 'Esconde o botão de fechar do canto.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no painel.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------- Sheet ----------------------------------- */

const LADOS: SheetSide[] = ['right', 'left', 'bottom']

const etiquetasDaVaga = ['Figma', 'Design system', 'Pesquisa com usuários', 'Prototipagem', 'Acessibilidade', 'Métricas de produto']

function ListaDeEtiquetas() {
  return (
    <ul role="list" className="flex flex-col">
      {etiquetasDaVaga.map((etiqueta, i) => (
        <li key={etiqueta} className="flex items-center justify-between border-b border-ds-border py-12 last:border-b-0">
          <span className="text-ds-fg">{etiqueta}</span>
          <span className={i < 4 ? 'text-ds-footnote text-ds-success-fg' : 'text-ds-footnote text-ds-warning-fg'}>{i < 4 ? 'No currículo' : 'Faltando'}</span>
        </li>
      ))}
    </ul>
  )
}

function PaginaSheet() {
  const [aberto, setAberto] = useState<string | null>(null)
  const fechar = (aberta: boolean) => !aberta && setAberto(null)

  return (
    <>
      <Exemplo
        codigo={`
import { Sheet } from '@/ds/components/Sheet'

const [aberto, setAberto] = useState(false)

<Button onClick={() => setAberto(true)}>Ver etiquetas da vaga</Button>

<Sheet
  open={aberto}
  onOpenChange={setAberto}
  title="Etiquetas da vaga"
  description="Seis palavras-chave, quatro já no currículo."
  footer={<Button onClick={() => setAberto(false)}>Ajustar currículo</Button>}
>
  <ListaDeEtiquetas />
</Sheet>
`}
      >
        <Button leftIcon={Tag} onClick={() => setAberto('right-md')}>
          Ver etiquetas da vaga
        </Button>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O painel entra pela direita, pela esquerda ou por baixo. O de baixo tem uma alça: arraste para baixo para fechar.">
        <Variantes colunas={3}>
          {LADOS.map((lado) => (
            <Variante key={lado} rotulo={lado}>
              <Button variant="tertiary" onClick={() => setAberto(`${lado}-md`)}>
                Abrir
              </Button>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos" descricao="Nas laterais, larguras de 320, 420 e 560px. No de baixo, larguras máximas de 480, 640 e 880px.">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho: SheetSize) => (
            <Variante key={tamanho} rotulo={`right ${tamanho}`}>
              <Button variant="tertiary" onClick={() => setAberto(`right-${tamanho}`)}>
                Abrir {tamanho}
              </Button>
            </Variante>
          ))}
          {TAMANHOS.map((tamanho: SheetSize) => (
            <Variante key={tamanho} rotulo={`bottom ${tamanho}`}>
              <Button variant="tertiary" onClick={() => setAberto(`bottom-${tamanho}`)}>
                Abrir {tamanho}
              </Button>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante rotulo="dismissible={false}">
            <Button variant="tertiary" onClick={() => setAberto('travado')}>
              Abrir
            </Button>
          </Variante>
          <Variante rotulo="sem rodapé">
            <Button variant="tertiary" onClick={() => setAberto('sem-rodape')}>
              Abrir
            </Button>
          </Variante>
          <Variante rotulo="conteúdo longo">
            <Button variant="tertiary" onClick={() => setAberto('longo')}>
              Abrir
            </Button>
          </Variante>
        </Variantes>
      </Secao>

      {LADOS.flatMap((lado) =>
        TAMANHOS.map((tamanho) => (
          <Sheet
            key={`${lado}-${tamanho}`}
            open={aberto === `${lado}-${tamanho}`}
            onOpenChange={fechar}
            side={lado}
            size={tamanho}
            title="Etiquetas da vaga"
            description="Seis palavras-chave, quatro já no currículo."
            footer={
              <>
                <Button variant="tertiary" onClick={() => setAberto(null)}>
                  Fechar
                </Button>
                <Button onClick={() => setAberto(null)}>Ajustar currículo</Button>
              </>
            }
          >
            <ListaDeEtiquetas />
          </Sheet>
        )),
      )}
      <Sheet
        open={aberto === 'travado'}
        onOpenChange={fechar}
        side="bottom"
        dismissible={false}
        title="Edição em andamento"
        description="Esc, clique fora e arraste não fecham este painel."
        footer={<Button onClick={() => setAberto(null)}>Concluir</Button>}
      >
        O assistente está reescrevendo o resumo profissional.
      </Sheet>
      <Sheet open={aberto === 'sem-rodape'} onOpenChange={fechar} title="Etiquetas da vaga">
        <ListaDeEtiquetas />
      </Sheet>
      <Sheet open={aberto === 'longo'} onOpenChange={fechar} title="Histórico de versões" footer={<Button onClick={() => setAberto(null)}>Fechar</Button>}>
        <ul role="list" className="flex flex-col">
          {Array.from({ length: 24 }, (_, i) => (
            <li key={i} className="flex items-center justify-between border-b border-ds-border py-12 last:border-b-0">
              <span className="text-ds-fg">Versão {24 - i}</span>
              <span className="text-ds-footnote text-ds-fg-muted">aderência de {86 - i}%</span>
            </li>
          ))}
        </ul>
      </Sheet>

      <Secao titulo="Acessibilidade">
        <Paragrafo>
          O painel tem as mesmas garantias do Modal: role="dialog" com aria-modal, foco preso e devolvido, Esc para fechar e rolagem do fundo
          travada. A alça do painel de baixo é um atalho de toque, e o botão de fechar continua lá para teclado e leitores de tela.
        </Paragrafo>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'open', tipo: 'boolean', obrigatoria: true, descricao: 'Se o painel está aberto.' },
            { nome: 'onOpenChange', tipo: '(open: boolean) => void', obrigatoria: true, descricao: 'Chamado com false quando a pessoa pede para fechar.' },
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título, que também dá nome ao painel.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de apoio embaixo do título.' },
            { nome: 'children', tipo: 'ReactNode', descricao: 'Corpo, com rolagem própria.' },
            { nome: 'footer', tipo: 'ReactNode', descricao: 'Ações fixas no fim do painel.' },
            { nome: 'side', tipo: "'right' | 'left' | 'bottom'", padrao: "'right'", descricao: 'De onde o painel entra. Em bottom há alça e arraste para fechar.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Largura do painel.' },
            { nome: 'dismissible', tipo: 'boolean', padrao: 'true', descricao: 'false desliga o fechar por Esc, clique fora e arraste.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no painel.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------------------------------- Popover ---------------------------------- */

const POSICOES: PopoverPlacement[] = ['top-start', 'top', 'top-end', 'right', 'left', 'bottom-start', 'bottom', 'bottom-end']

const explicacao = (
  <div style={{ width: 240 }} className="flex max-w-full flex-col gap-4">
    <p className="font-semibold text-ds-fg">Aderência</p>
    <p className="text-ds-footnote text-ds-fg-muted">Quanto do que a vaga pede aparece no seu currículo, de 0 a 100.</p>
  </div>
)

function PaginaPopover() {
  const [aberto, setAberto] = useState(false)
  const [tom, setTom] = useState('Formal')

  return (
    <>
      <Exemplo
        codigo={`
import { Popover } from '@/ds/components/Popover'

const [aberto, setAberto] = useState(false)

<Popover
  open={aberto}
  onOpenChange={setAberto}
  placement="bottom-start"
  label="Tom do texto"
  content={(close) => (
    <div>
      {['Formal', 'Direto', 'Descontraído'].map((opcao) => (
        <Button key={opcao} variant="ghost" size="sm" fullWidth onClick={() => { setTom(opcao); close() }}>
          {opcao}
        </Button>
      ))}
    </div>
  )}
>
  <Button variant="tertiary" leftIcon={Setting2}>Tom: {tom}</Button>
</Popover>
`}
      >
        <Popover
          open={aberto}
          onOpenChange={setAberto}
          placement="bottom-start"
          label="Tom do texto"
          className="p-8"
          content={(close) => (
            <div style={{ width: 200 }} className="flex flex-col gap-2">
              <p className="px-12 py-6 text-ds-caption1 font-medium text-ds-fg-subtle">Tom do texto</p>
              {['Formal', 'Direto', 'Descontraído'].map((opcao) => (
                <Button
                  key={opcao}
                  variant="ghost"
                  size="sm"
                  fullWidth
                  aria-pressed={opcao === tom}
                  className={opcao === tom ? 'justify-start bg-ds-hover' : 'justify-start'}
                  onClick={() => {
                    setTom(opcao)
                    close()
                  }}
                >
                  {opcao}
                </Button>
              ))}
            </div>
          )}
        >
          <Button variant="tertiary" leftIcon={Setting2}>
            Tom: {tom}
          </Button>
        </Popover>
        <p className="w-full text-center font-ds-mono text-ds-caption1 text-ds-fg-subtle">open: {String(aberto)}</p>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Lado e alinhamento em relação ao gatilho. Se faltar espaço, o popover vira para o lado oposto e desliza para não sair da tela.">
        <Variantes colunas={4}>
          {POSICOES.map((posicao) => (
            <Variante key={posicao} rotulo={posicao}>
              <Popover placement={posicao} label="O que é aderência" content={explicacao}>
                <Button variant="tertiary" size="sm">
                  Abrir
                </Button>
              </Popover>
            </Variante>
          ))}
        </Variantes>
        <Exemplo
          titulo="Com seta"
          codigo={`
<Popover arrow placement="top" label="O que é aderência" content={<Explicacao />}>
  <Button variant="tertiary">Com seta, em cima</Button>
</Popover>
`}
        >
          {(['top', 'right', 'bottom', 'left'] as const).map((posicao) => (
            <Popover key={posicao} arrow placement={posicao} label="O que é aderência" content={explicacao}>
              <Button variant="tertiary">arrow {posicao}</Button>
            </Popover>
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante rotulo="fechado">
            <Popover label="Exemplo" content={explicacao}>
              <Button variant="tertiary">Abrir</Button>
            </Popover>
          </Variante>
          <Variante rotulo="com formulário">
            <Popover
              label="Buscar etiqueta"
              placement="bottom-start"
              content={(close) => (
                <form
                  style={{ width: 260 }}
                  className="flex max-w-full flex-col gap-12"
                  onSubmit={(evento) => {
                    evento.preventDefault()
                    close()
                  }}
                >
                  <CampoDeExemplo rotulo="Etiqueta" placeholder="Ex.: Figma" data-autofocus />
                  <div className="flex justify-end gap-8">
                    <Button size="sm" variant="ghost" onClick={close}>
                      Cancelar
                    </Button>
                    <Button size="sm" type="submit">
                      Adicionar
                    </Button>
                  </div>
                </form>
              )}
            >
              <Button variant="tertiary" leftIcon={SearchNormal1}>
                Adicionar etiqueta
              </Button>
            </Popover>
          </Variante>
          <Variante rotulo="gatilho desabilitado">
            <Popover label="Exemplo" content={explicacao}>
              <Button variant="tertiary" disabled>
                Abrir
              </Button>
            </Popover>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <Paragrafo>
          O gatilho recebe aria-haspopup, aria-expanded e aria-controls. Ao abrir, o foco entra no conteúdo, ou no elemento marcado com
          data-autofocus. Esc fecha e devolve o foco ao gatilho, clique fora fecha, e sair com Tab fecha e retoma a ordem da página a partir
          do gatilho. O popover não é modal: não use para decisões que bloqueiam o fluxo.
        </Paragrafo>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'children', tipo: 'ReactElement', obrigatoria: true, descricao: 'O gatilho: um único elemento interativo, de preferência um Button.' },
            { nome: 'content', tipo: 'ReactNode | ((close: () => void) => ReactNode)', obrigatoria: true, descricao: 'Conteúdo flutuante. Como função, recebe close para fechar por dentro.' },
            { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome do conteúdo para leitores de tela.' },
            { nome: 'placement', tipo: "'top' | 'bottom' | 'left' | 'right', com '-start' ou '-end'", padrao: "'bottom'", descricao: 'Lado e alinhamento em relação ao gatilho.' },
            { nome: 'arrow', tipo: 'boolean', padrao: 'false', descricao: 'Setinha apontando para o gatilho.' },
            { nome: 'open', tipo: 'boolean', descricao: 'Estado, no modo controlado.' },
            { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, no modo não controlado.' },
            { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado quando abre ou fecha.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no conteúdo flutuante.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* -------------------------------- Empty state -------------------------------- */

const VAZIOS: Record<EmptyStateVariant, { title: string; description: string; acao: string }> = {
  'no-data': { title: 'Nenhuma análise ainda', description: 'Envie seu currículo e a descrição de uma vaga para medir a aderência.', acao: 'Analisar currículo' },
  'no-results': { title: 'Nada com "kubernetes"', description: 'Nenhuma etiqueta bate com a busca. Tente outro termo ou limpe os filtros.', acao: 'Limpar busca' },
  error: { title: 'Conexão interrompida', description: 'Não foi possível carregar suas análises. Seus dados estão salvos, tente de novo.', acao: 'Tentar de novo' },
}

function PaginaEmptyState() {
  const [variante, setVariante] = useState<EmptyStateVariant>('no-data')
  const ordem: EmptyStateVariant[] = ['no-data', 'no-results', 'error']
  const proxima = ordem[(ordem.indexOf(variante) + 1) % ordem.length]

  return (
    <>
      <Exemplo
        descricao="Passe o mouse sobre o bloco: o detalhe no espectro reage. O botão principal troca a variante."
        codigo={`
import { EmptyState } from '@/ds/components/EmptyState'

<EmptyState
  title="Nenhuma análise ainda"
  description="Envie seu currículo e a descrição de uma vaga para medir a aderência."
  actions={
    <>
      <Button>Analisar currículo</Button>
      <Button variant="tertiary">Ver exemplo</Button>
    </>
  }
/>
`}
      >
        <EmptyState
          variant={variante}
          title={VAZIOS[variante].title}
          description={VAZIOS[variante].description}
          actions={
            <>
              <Button onClick={() => setVariante(proxima)}>{VAZIOS[variante].acao}</Button>
              <Button variant="tertiary">Ver exemplo</Button>
            </>
          }
        />
      </Exemplo>

      <Secao titulo="Variantes" descricao="Cada situação tem um desenho em traço fino: documento vazio em moldura tracejada, lupa sobre linhas sem correspondência, conexão interrompida. Só um detalhe usa o espectro, e é ele que reage.">
        <Variantes colunas={3}>
          {ordem.map((item) => (
            <Variante key={item} rotulo={item}>
              <EmptyState variant={item} size="sm" title={VAZIOS[item].title} description={VAZIOS[item].description} />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos" descricao="sm para cartões e painéis, md para seções, lg para a página inteira.">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho: EmptyStateSize) => (
            <Variante key={tamanho} rotulo={tamanho}>
              <EmptyState size={tamanho} title="Nenhuma etiqueta" description="Cole a descrição da vaga." />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante rotulo="só título">
            <EmptyState size="sm" title="Sem versões anteriores" />
          </Variante>
          <Variante rotulo="com ações">
            <EmptyState
              size="sm"
              variant="error"
              title="Conexão interrompida"
              description="Não foi possível carregar."
              actions={
                <Button size="sm" variant="secondary" leftIcon={Refresh}>
                  Tentar de novo
                </Button>
              }
            />
          </Variante>
          <Variante rotulo="ilustração própria">
            <EmptyState
              size="sm"
              title="Chat vazio"
              description="Peça o primeiro ajuste."
              illustration={
                <span className="flex size-56 items-center justify-center rounded-ds-full bg-ds-brand-subtle text-ds-brand-fg">
                  <Magicpen size={24} color="currentColor" aria-hidden="true" />
                </span>
              }
            />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <Paragrafo>
          A ilustração é decorativa e fica fora da leitura. O título é um heading de verdade: ajuste o nível com titleAs para ele encaixar na
          hierarquia da página. Com movimento reduzido, a ilustração não reage ao hover.
        </Paragrafo>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'O que está vazio, em poucas palavras.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Por que está vazio e o que fazer.' },
            { nome: 'variant', tipo: "'no-data' | 'no-results' | 'error'", padrao: "'no-data'", descricao: 'Escolhe a ilustração.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Tamanho da ilustração, do texto e do respiro.' },
            { nome: 'actions', tipo: 'ReactNode', descricao: 'Botões embaixo do texto. A ação principal vem primeiro.' },
            { nome: 'illustration', tipo: 'ReactNode', descricao: 'Troca a ilustração padrão.' },
            { nome: 'titleAs', tipo: "'h2' | 'h3' | 'h4'", padrao: "'h3'", descricao: 'Nível do título.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no contêiner.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  { slug: 'toast', titulo: 'Toast', grupo: 'Componentes', secao: 'Feedback', descricao: 'Notificação breve que aparece no canto e some sozinha.', Conteudo: PaginaToast },
  { slug: 'alert', titulo: 'Alert', grupo: 'Componentes', secao: 'Feedback', descricao: 'Aviso em linha, dentro do fluxo da página.', Conteudo: PaginaAlert },
  { slug: 'modal', titulo: 'Modal', grupo: 'Componentes', secao: 'Feedback', descricao: 'Diálogo que pede uma decisão antes de a pessoa continuar.', Conteudo: PaginaModal },
  { slug: 'sheet', titulo: 'Sheet', grupo: 'Componentes', secao: 'Feedback', descricao: 'Painel que desliza de uma borda da tela, sem tirar a pessoa do contexto.', Conteudo: PaginaSheet },
  { slug: 'popover', titulo: 'Popover', grupo: 'Componentes', secao: 'Feedback', descricao: 'Conteúdo flutuante ancorado a um gatilho.', Conteudo: PaginaPopover },
  { slug: 'empty-state', titulo: 'Empty state', grupo: 'Componentes', secao: 'Feedback', descricao: 'Explica por que não há nada ali e aponta o próximo passo.', Conteudo: PaginaEmptyState },
]
