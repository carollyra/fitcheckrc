import { CartaoCurriculo3D } from '../../ds/components/CartaoCurriculo3D'
import { CtaGigante } from '../../ds/patterns/CtaGigante'
import { LIMITE_DIARIO } from '../../state/limite-context'
import { irParaCampoDaVaga } from '../foco'

/** Fechamento da página: o convite final leva de volta ao campo da vaga no hero. */
export function CtaFinal() {
  return (
    <CtaGigante
      id="comecar"
      tone="vinho"
      eyebrow="Comece agora"
      title="Na medida da vaga."
      highlight="da vaga."
      primaryLabel="Analisar currículo"
      onPrimaryClick={irParaCampoDaVaga}
      note={`${LIMITE_DIARIO} análises grátis por dia · Sem cadastro`}
      media={<CartaoCurriculo3D finish="papel" size="lg" />}
    />
  )
}
