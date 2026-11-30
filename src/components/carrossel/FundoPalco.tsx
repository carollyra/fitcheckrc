import { cn } from '../../lib/cn'

export type CorPalco = 'analisando' | 'analise' | 'chat' | 'historico'

const classes: Record<CorPalco, string> = {
  analisando: 'palco-analisando',
  analise: 'palco-analise',
  chat: 'palco-chat',
  historico: 'palco-historico',
}

const cores = Object.keys(classes) as CorPalco[]

type FundoPalcoProps = {
  atual: CorPalco
  /** Cor que estava antes: fica opaca embaixo enquanto a nova aparece, sem piscar o branco. */
  anterior: CorPalco
}

/** Degradê do palco + brilho central + ruído. A cor troca com um fade de 800ms. */
export function FundoPalco({ atual, anterior }: FundoPalcoProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {cores.map((cor) => (
        <div
          key={cor}
          className={cn(
            'palco-mesh absolute inset-0 transition-opacity duration-800 ease-apple motion-reduce:transition-none',
            classes[cor],
            cor === atual ? 'z-10 opacity-100' : cor === anterior ? 'z-0 opacity-100' : 'z-0 opacity-0',
          )}
        />
      ))}
      <div className="palco-brilho absolute inset-0 z-20" />
      <div className="palco-ruido absolute inset-0 z-20" />
    </div>
  )
}
