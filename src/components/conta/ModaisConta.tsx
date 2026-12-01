import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '../ui/Button'
import { CampoTexto } from '../ui/CampoTexto'
import { Modal } from '../ui/Modal'

type BaseProps = {
  aberto: boolean
  onFechar: () => void
}

/** Caixa branca dos modais da conta: título, texto de apoio e ações. */
function CaixaModal({
  aberto,
  onFechar,
  titulo,
  descricao,
  children,
}: BaseProps & { titulo: string; descricao?: string; children: ReactNode }) {
  const tituloId = useId()
  const descricaoId = useId()
  return (
    <Modal
      aberto={aberto}
      onFechar={onFechar}
      tituloId={tituloId}
      descricaoId={descricao ? descricaoId : undefined}
      className="max-w-modal"
    >
      <div className="flex flex-col gap-24 rounded-2xl bg-neutral-0 p-32 shadow-lg">
        <div className="flex flex-col gap-8 text-center">
          <h2 id={tituloId} className="text-subtitle text-neutral-900">
            {titulo}
          </h2>
          {descricao && (
            <p id={descricaoId} className="text-body-sm text-neutral-500">
              {descricao}
            </p>
          )}
        </div>
        {children}
      </div>
    </Modal>
  )
}

function Acoes({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-8">{children}</div>
}

export function ModalNome({ aberto, onFechar, nome, onSalvar }: BaseProps & { nome: string; onSalvar: (nome: string) => void }) {
  return (
    <CaixaModal aberto={aberto} onFechar={onFechar} titulo="Editar nome">
      {/* Remonta a cada abertura para começar com o nome atual. */}
      {aberto && <FormNome nome={nome} onCancelar={onFechar} onSalvar={onSalvar} />}
    </CaixaModal>
  )
}

function FormNome({ nome, onCancelar, onSalvar }: { nome: string; onCancelar: () => void; onSalvar: (nome: string) => void }) {
  const [valor, setValor] = useState(nome)
  const [erro, setErro] = useState('')

  const enviar = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const limpo = valor.trim()
    if (!limpo) {
      setErro('Digite seu nome.')
      return
    }
    onSalvar(limpo)
  }

  return (
    <form noValidate onSubmit={enviar} className="flex flex-col gap-24">
      <CampoTexto
        rotulo="Nome"
        name="nome"
        autoComplete="name"
        value={valor}
        erro={erro}
        onChange={(event) => {
          setValor(event.target.value)
          if (erro) setErro('')
        }}
      />
      <Acoes>
        <Button variant="outline" size="cta" onClick={onCancelar}>
          Cancelar
        </Button>
        <Button type="submit" size="cta">
          Salvar
        </Button>
      </Acoes>
    </form>
  )
}

export function ModalExcluir({ aberto, onFechar, onExcluir }: BaseProps & { onExcluir: () => void }) {
  return (
    <CaixaModal aberto={aberto} onFechar={onFechar} titulo="Excluir sua conta?" descricao="Suas análises serão apagadas.">
      <Acoes>
        <Button variant="outline" size="cta" onClick={onFechar}>
          Cancelar
        </Button>
        <Button variant="danger" size="cta" onClick={onExcluir}>
          Excluir
        </Button>
      </Acoes>
    </CaixaModal>
  )
}

export function ModalAssinatura({
  aberto,
  onFechar,
  renovacao,
  onCancelarAssinatura,
}: BaseProps & { renovacao: string; onCancelarAssinatura: () => void }) {
  return (
    <CaixaModal
      aberto={aberto}
      onFechar={onFechar}
      titulo="Sua assinatura"
      descricao={`Fitcheck Pro. Renova em ${renovacao}.`}
    >
      <Acoes>
        <Button variant="outline" size="cta" onClick={onCancelarAssinatura}>
          Voltar ao Grátis
        </Button>
        <Button size="cta" onClick={onFechar}>
          Manter o Pro
        </Button>
      </Acoes>
    </CaixaModal>
  )
}
