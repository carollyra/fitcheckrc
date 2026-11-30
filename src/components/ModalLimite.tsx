import { Clock } from 'iconsax-react'
import { useId } from 'react'
import { Link } from 'react-router'
import { tempoAteAmanha } from '../lib/tempo'
import { useLimite } from '../state/useLimite'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { Modal } from './ui/Modal'

type ModalLimiteProps = {
  aberto: boolean
  onFechar: () => void
}

/** Aviso de que as análises grátis do dia acabaram. */
export function ModalLimite({ aberto, onFechar }: ModalLimiteProps) {
  const tituloId = useId()
  const descricaoId = useId()
  const { limite } = useLimite()

  return (
    <Modal aberto={aberto} onFechar={onFechar} tituloId={tituloId} descricaoId={descricaoId} className="max-w-modal">
      <div className="flex flex-col items-center gap-16 rounded-2xl bg-neutral-0 p-32 text-center shadow-lg">
        <span aria-hidden="true" className="flex size-40 items-center justify-center rounded-full bg-neutral-50 text-neutral-900">
          <Icon icon={Clock} tamanho={20} />
        </span>
        <div className="flex flex-col gap-8">
          <h2 id={tituloId} className="text-subtitle text-neutral-900">
            Você usou as {limite} análises de hoje
          </h2>
          <p id={descricaoId} className="text-body-sm text-neutral-500">
            Volta a liberar em {tempoAteAmanha()}.
          </p>
        </div>
        <Button as={Link} to="/login" size="cta" fullWidth>
          Conhecer o Pro
        </Button>
        <button
          type="button"
          onClick={onFechar}
          className="cursor-pointer rounded-xs text-label text-neutral-500 transition-colors duration-200 ease-apple hover:text-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
        >
          Entendi
        </button>
      </div>
    </Modal>
  )
}
