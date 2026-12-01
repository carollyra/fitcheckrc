import type { ReactNode } from 'react'

/** Item com ✓ lilás, usado no bloco de privacidade. */
export function ItemLista({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-center gap-12">
      <span aria-hidden="true" className="text-label text-primary-500">
        ✓
      </span>
      <span className="text-body-md text-neutral-700">{children}</span>
    </li>
  )
}
