import { TickCircle } from 'iconsax-react'
import { cn } from '../lib/cn'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'

export type Plan = {
  name: string
  price: number
  description: string
  cta: { label: string; onClick: () => void }
  features: string[]
  featured?: boolean
}

type PlanCardProps = {
  plan: Plan
  className?: string
}

const currency = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })

export function PlanCard({ plan, className }: PlanCardProps) {
  const { name, price, description, cta, features, featured = false } = plan

  const body = (
    <div className="flex flex-col gap-24 rounded-2xl border border-neutral-100 bg-neutral-0 p-32 shadow-sm">
      <div className="flex flex-col gap-12">
        <h3 className="text-label text-neutral-900">{name}</h3>
        <p className="flex items-end gap-4">
          <span
            key={price}
            className="animate-fade-up font-display text-h1 tabular-nums text-neutral-900"
          >
            R$ {currency.format(price)}
          </span>
          <span className="text-body-sm text-neutral-500">/mês</span>
        </p>
        <p className="text-body-sm text-neutral-500">{description}</p>
      </div>

      <Button onClick={cta.onClick} variant={featured ? 'primary' : 'secondary'} fullWidth>
        {cta.label}
      </Button>

      <ul className="flex flex-col gap-12">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-8 text-body-sm text-neutral-700">
            <Icon icon={TickCircle} className="text-neutral-400" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )

  if (!featured) {
    return <article className={cn('w-full max-w-card', className)}>{body}</article>
  }

  return (
    <article
      className={cn(
        'flex w-full max-w-card flex-col rounded-2xl bg-primary-50 px-4 pb-4 shadow-lg',
        className,
      )}
    >
      <p className="py-10 text-center text-label text-primary-600">✦ Recomendado</p>
      {body}
    </article>
  )
}
