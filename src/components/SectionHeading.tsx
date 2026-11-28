
import { Pill } from './ui/Pill'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  id?: string
}

/** Pílula + título H2 + subtítulo, centralizados. */
export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center gap-12 text-center">
      <Pill>{eyebrow}</Pill>
      <h2 id={id} className="font-display text-h2 font-semibold text-neutral-900">
        {title}
      </h2>
      <p className="text-body-md text-neutral-500">{description}</p>
    </div>
  )
}
