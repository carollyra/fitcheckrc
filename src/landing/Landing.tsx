import { Hero } from './secoes/Hero'
import { Navegacao } from './secoes/Navegacao'
import { Roda } from './secoes/Roda'

/** Página inicial: cada seção é montada só com tokens, componentes e patterns do design system. */
export function Landing() {
  return (
    <div className="ds relative min-h-dvh overflow-x-clip text-ds-corpo">
      <Navegacao />
      <main>
        <Hero />
        <Roda />
      </main>
    </div>
  )
}
