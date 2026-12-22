import { useId, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Banner } from '../components/Banner'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { LayerDialog, type LayerDialogProps } from '../components/LayerDialog'

export type ExcluirCurriculoProps = {
  /** Nome do currículo. É o texto que a pessoa precisa digitar para liberar a exclusão. */
  name: string
  /** Quantas análises saem junto com o currículo. Entra na descrição. */
  analyses?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Elemento que abre o diálogo, de preferência um `Button`. */
  trigger?: LayerDialogProps['trigger']
  /** Exclui o currículo. Devolvendo uma Promise, o diálogo fica pendente até ela terminar; se ela falhar, o erro aparece. */
  onConfirm: () => void | Promise<unknown>
  /** Exclusão em andamento, quando o estado é controlado por fora. */
  pending?: boolean
  /** Mensagem de erro, quando o estado é controlado por fora. */
  error?: ReactNode
  /** Mensagem mostrada quando a Promise de `onConfirm` falha. */
  errorMessage?: ReactNode
}

/** Espaços nas pontas e diferença entre maiúsculas e minúsculas não travam a confirmação. */
const normalizar = (texto: string) => texto.trim().toLocaleLowerCase('pt-BR')

/**
 * Confirmação de exclusão de um currículo: o botão destrutivo só libera depois que a pessoa
 * digita o nome do currículo. Enquanto exclui, o diálogo não fecha; se falhar, o erro aparece ali mesmo.
 */
export function ExcluirCurriculo({
  name,
  analyses,
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  onConfirm,
  pending = false,
  error,
  errorMessage = 'Não foi possível excluir o currículo. Tente de novo.',
}: ExcluirCurriculoProps) {
  const id = useId()
  const [abertoInterno, setAbertoInterno] = useState(defaultOpen)
  const [digitado, setDigitado] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [falhou, setFalhou] = useState(false)

  const aberto = open ?? abertoInterno
  const excluindo = pending || ocupado
  const liberado = normalizar(digitado) === normalizar(name)
  const erro = error ?? (falhou ? errorMessage : null)

  /* Toda abertura começa do zero: campo vazio e sem erro antigo, mesmo quando quem fecha é a tela de fora. */
  const [abertoAntes, setAbertoAntes] = useState(aberto)
  if (abertoAntes !== aberto) {
    setAbertoAntes(aberto)
    setDigitado('')
    setFalhou(false)
  }

  const mudar = (novo: boolean) => {
    if (open === undefined) setAbertoInterno(novo)
    onOpenChange?.(novo)
  }

  const confirmar = () => {
    if (!liberado || excluindo) return
    setFalhou(false)
    const retorno = onConfirm()
    if (!(retorno instanceof Promise)) return
    setOcupado(true)
    retorno.then(
      () => setOcupado(false),
      () => {
        setOcupado(false)
        setFalhou(true)
      },
    )
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key !== 'Enter' || evento.nativeEvent.isComposing) return
    evento.preventDefault()
    confirmar()
  }

  const junto =
    analyses === undefined || analyses <= 0 ? '' : analyses === 1 ? ' e a análise feita com ele' : ` e as ${analyses} análises feitas com ele`

  return (
    <LayerDialog
      open={aberto}
      onOpenChange={mudar}
      role="alertdialog"
      size="sm"
      trigger={trigger}
      title="Excluir currículo?"
      description={`${name}${junto} ${junto ? 'saem' : 'sai'} da sua conta. Não dá para desfazer.`}
      pending={excluindo}
      cancelText="Manter currículo"
      actions={
        <Button variant="destructive" loading={excluindo} disabled={!liberado} aria-describedby={liberado ? undefined : `${id}-regra`} onClick={confirmar}>
          Excluir currículo
        </Button>
      }
    >
      <div className="flex flex-col gap-16">
        {erro && <Banner variant="danger" size="sm" description={erro} />}
        <Input
          label={
            <>
              Digite <strong className="font-semibold text-ds-strong">{name}</strong> para confirmar
            </>
          }
          description={<span id={`${id}-regra`}>O botão de excluir libera quando o nome estiver igual.</span>}
          value={digitado}
          onChange={(evento) => setDigitado(evento.target.value)}
          onKeyDown={aoTeclar}
          readOnly={excluindo}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          data-autofocus
        />
      </div>
    </LayerDialog>
  )
}
