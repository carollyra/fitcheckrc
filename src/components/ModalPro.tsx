import { TickCircle } from 'iconsax-react'
import { useId } from 'react'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { Modal } from './ui/Modal'

type ModalProProps = {
  aberto: boolean
  onFechar: () => void
  onAssinar: () => void
  /** Valor mensal do período escolhido nos Planos. */
  preco: number
  anual: boolean
  beneficios: string[]
}

/** Assinatura do Pro, aberto pelo "Assinar o Pro" dos Planos quando a pessoa já está logada. */
export function ModalPro({ aberto, onFechar, onAssinar, preco, anual, beneficios }: ModalProProps) {
  const tituloId = useId()
  const descricaoId = useId()

  return (
    <Modal aberto={aberto} onFechar={onFechar} tituloId={tituloId} descricaoId={descricaoId} className="max-w-modal">
      <div className="flex flex-col items-center gap-16 rounded-2xl bg-neutral-0 p-32 text-center shadow-lg">
        <span
          aria-hidden="true"
          className="flex size-40 items-center justify-center rounded-full bg-primary-50 font-display text-subtitle text-primary-500"
        >
          ✦
        </span>
        <div className="flex flex-col gap-8">
          <h2 id={tituloId} className="text-subtitle text-neutral-900">
            Assine o Fitcheck Pro
          </h2>
          <p id={descricaoId} className="text-body-sm text-neutral-500">
            R$ {preco}/mês{anual ? ' no plano anual' : ''}. Cancele quando quiser.
          </p>
        </div>
        <ul className="flex w-full flex-col gap-12 rounded-lg bg-neutral-50 p-16 text-left">
          {beneficios.map((beneficio) => (
            <li key={beneficio} className="flex items-center gap-8 text-body-sm text-neutral-700">
              <Icon icon={TickCircle} className="text-neutral-400" />
              {beneficio}
            </li>
          ))}
        </ul>
        <Button size="cta" fullWidth onClick={onAssinar}>
          Assinar o Pro
        </Button>
        <button
          type="button"
          onClick={onFechar}
          className="cursor-pointer rounded-xs text-label text-neutral-500 transition-colors duration-200 ease-apple hover:text-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
        >
          Agora não
        </button>
      </div>
    </Modal>
  )
}
