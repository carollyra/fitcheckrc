import { ArrowDown2 } from 'iconsax-react'
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button, type ButtonProps, type ButtonSize, type ButtonVariant } from './Button'
import { MenuSuspenso, type ItemDeMenu } from './menuSuspenso'
import type { Posicao } from './sobreposicao'
import { Tooltip, type TooltipProps } from './Tooltip'

export type ButtonGroupOrientation = 'horizontal' | 'vertical'
export type ButtonGroupMenuItem = ItemDeMenu

type Lugar = { primeiro: boolean; ultimo: boolean }

/*
 * A emenda entre dois botões: os cantos de dentro ficam retos, a borda de dentro sai e entra um
 * fio de 1px na cor do texto do botão, que funciona tanto no botão cheio quanto no de contorno.
 */
function classesDaEmenda(orientation: ButtonGroupOrientation, { primeiro, ultimo }: Lugar) {
  if (orientation === 'vertical') {
    return cn(
      'w-full focus-visible:z-(--ds-z-raised)',
      !primeiro && 'rounded-t-none border-t-0 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-current before:opacity-20',
      !ultimo && 'rounded-b-none',
    )
  }
  return cn(
    'focus-visible:z-(--ds-z-raised)',
    !primeiro && 'rounded-l-none border-l-0 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-current before:opacity-20',
    !ultimo && 'rounded-r-none',
  )
}

type Herdado = { size?: ButtonSize; variant?: ButtonVariant; disabled?: boolean; className?: string }

export type ButtonGroupMenuProps = Omit<ButtonProps, 'children' | 'iconOnly' | 'href' | 'target' | 'rel' | 'loading'> & {
  /** Nome do botão que abre o menu e do próprio menu. Obrigatório: o botão só tem a seta. */
  label: string
  /** Ações do menu. Cada uma é uma ação (`onSelect`) ou um link (`href`). */
  items: ButtonGroupMenuItem[]
  placement?: Posicao
  onOpenChange?: (open: boolean) => void
}

/** A metade "menu" do botão dividido: uma seta que abre as outras opções da ação principal. */
function Menu({ label, items, placement = 'bottom-end', onOpenChange, disabled, onClick, onKeyDown, ...resto }: ButtonGroupMenuProps) {
  return (
    <MenuSuspenso
      itens={items}
      label={label}
      placement={placement}
      disabled={disabled}
      onOpenChange={onOpenChange}
      gatilho={(props) => (
        <Button
          {...resto}
          {...props}
          disabled={disabled}
          iconOnly={ArrowDown2}
          aria-label={label}
          onClick={(evento) => {
            onClick?.(evento)
            props.onClick(evento)
          }}
          onKeyDown={(evento) => {
            onKeyDown?.(evento)
            props.onKeyDown(evento)
          }}
        />
      )}
    />
  )
}

export type ButtonGroupProps = {
  orientation?: ButtonGroupOrientation
  /** Tamanho de todos os botões do grupo. Um botão com `size` próprio mantém o dele. */
  size?: ButtonSize
  /** Variante de todos os botões do grupo. Um botão com `variant` própria mantém a dele. */
  variant?: ButtonVariant
  /** Desabilita o grupo inteiro. */
  disabled?: boolean
  /** Ocupa a largura do contêiner, dividindo o espaço entre os botões. */
  fullWidth?: boolean
  /** Nome do grupo para leitores de tela. */
  'aria-label'?: string
  'aria-labelledby'?: string
  className?: string
  /** `Button`, `ButtonGroup.Menu` ou um deles dentro de `Tooltip`. */
  children: ReactNode
}

function ButtonGroupRaiz({
  orientation = 'horizontal',
  size,
  variant,
  disabled,
  fullWidth = false,
  className,
  children,
  ...resto
}: ButtonGroupProps) {
  const filhos = Children.toArray(children).filter(isValidElement)

  const vestir = (filho: ReactElement, lugar: Lugar): ReactElement => {
    /* A dica envolve o botão: as classes da emenda vão para o botão de dentro. */
    if (filho.type === Tooltip) {
      const dica = filho as ReactElement<TooltipProps>
      return cloneElement(dica, { children: vestir(dica.props.children, lugar) as TooltipProps['children'] })
    }
    const peca = filho as ReactElement<Herdado>
    const emenda = cn(classesDaEmenda(orientation, lugar), fullWidth && orientation === 'horizontal' && 'flex-1', peca.props.className)
    if (peca.type === Button || peca.type === Menu) {
      return cloneElement(peca, {
        size: peca.props.size ?? size,
        variant: peca.props.variant ?? variant,
        disabled: peca.props.disabled ?? disabled,
        className: emenda,
      })
    }
    return cloneElement(peca, { className: emenda })
  }

  return (
    <div
      role="group"
      className={cn(
        'font-ds-sans',
        fullWidth ? 'flex w-full' : 'inline-flex',
        orientation === 'vertical' ? 'flex-col items-stretch' : 'items-stretch',
        className,
      )}
      {...resto}
    >
      {filhos.map((filho, posicao) => vestir(filho, { primeiro: posicao === 0, ultimo: posicao === filhos.length - 1 }))}
    </div>
  )
}

/**
 * Junta botões relacionados em uma peça só, com as bordas unidas. Com `ButtonGroup.Menu` no fim,
 * vira o botão dividido: a ação principal de um lado e as variações dela em um menu.
 */
export const ButtonGroup = Object.assign(ButtonGroupRaiz, { Menu }) as ((props: ButtonGroupProps) => ReactElement) & { Menu: typeof Menu }
