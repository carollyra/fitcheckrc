import { navegarComSetas } from '../../lib/lista'
import { Button } from '../ui/Button'

type AtalhosProps = {
  itens: string[]
  onEscolher?: (texto: string) => void
}

export function Atalhos({ itens, onEscolher }: AtalhosProps) {
  return (
    <ul aria-label="Sugestões de pedido" className="flex animate-fade-up flex-wrap gap-8 pl-28" onKeyDown={(event) => navegarComSetas(event, 'ambos')}>
      {itens.map((texto) => (
        <li key={texto}>
          <Button data-item variant="shortcut" size="chip" onClick={() => onEscolher?.(texto)}>
            {texto}
          </Button>
        </li>
      ))}
    </ul>
  )
}
