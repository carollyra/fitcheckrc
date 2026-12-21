import { AjusteConversando } from './secoes/AjusteConversando'
import { ComoFunciona } from './secoes/ComoFunciona'
import { Comparacao } from './secoes/Comparacao'
import { CtaFinal } from './secoes/CtaFinal'
import { Dores } from './secoes/Dores'
import { Hero } from './secoes/Hero'
import { Navegacao } from './secoes/Navegacao'
import { Perguntas } from './secoes/Perguntas'
import { Planos } from './secoes/Planos'
import { Recursos } from './secoes/Recursos'
import { Rodape } from './secoes/Rodape'
import { VersaoPorVaga } from './secoes/VersaoPorVaga'

/** Página inicial: cada seção é montada só com tokens, componentes e patterns do design system. */
export function Landing() {
  return (
    <div className="ds relative min-h-dvh overflow-x-clip">
      <Navegacao />
      <main>
        <Hero />
        <Dores />
        <ComoFunciona />
        <AjusteConversando />
        <Comparacao />
        <Recursos />
        <VersaoPorVaga />
        <Planos />
        <Perguntas />
        <CtaFinal />
      </main>
      <Rodape />
    </div>
  )
}
