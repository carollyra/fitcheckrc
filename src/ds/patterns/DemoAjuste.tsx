import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion'
import { Pause, Play, Refresh2 } from 'iconsax-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import { CartaoCurriculo3D, type CartaoCurriculo3DProps, type CartaoItem, type CartaoTag } from '../components/CartaoCurriculo3D'
import type { Glifo } from '../components/Icon'
import { FundoGrade } from '../fundos/FundoGrade'
import { curva, duracao, molaSuave } from '../tokens/motion'
import { BarraComando } from './BarraComando'

export type DemoAjusteItem = {
  id: string
  /** Rótulo da sugestão clicável. */
  suggestion: string
  icon?: Glifo
  /** Pedido digitado na barra quando a demonstração roda. */
  prompt: string
  /** Nota de aderência depois do ajuste. */
  score: number
  /** Linhas do currículo depois do ajuste, com `highlight` nos trechos reescritos. */
  items: CartaoItem[]
  tags?: CartaoTag[]
  /** Texto do chip do cartão, junto do primeiro trecho reescrito. */
  chip?: string | null
}

export type DemoAjusteProps = {
  /** Uma demonstração por sugestão, na ordem em que as sugestões aparecem. */
  demos: DemoAjusteItem[]
  /** `id` da demonstração que roda sozinha quando o pattern entra na tela. Por padrão, a primeira. */
  initial?: string
  /** Currículo antes de qualquer ajuste. */
  baseScore: number
  baseItems: CartaoItem[]
  baseTags?: CartaoTag[]
  /** Depois de uma pausa, passa para a próxima sugestão, em ciclo. Sem isso, para no estado final. */
  loop?: boolean
  placeholder?: string
  /** Dados fixos do cartão: nome, cargo, vaga, acabamento. */
  card?: Pick<CartaoCurriculo3DProps, 'finish' | 'size' | 'docId' | 'version' | 'company' | 'jobTitle' | 'name' | 'role' | 'city' | 'tagsTotal' | 'fileName'>
  className?: string
}

/** `enviando` acende a sugestão e arma o feixe; `lendo` é a varredura do cartão antes de o texto mudar. */
type Fase = 'espera' | 'digitando' | 'enviando' | 'lendo' | 'pronto'

/** Tempo de cada passo, em ms. */
const TEMPO = { entrada: 500, tecla: 26, envio: 380, armar: 320, leitura: 1250, pausa: 4200 } as const

const contarTrechos = (items: CartaoItem[]) =>
  items.filter((item) => typeof item !== 'string' && item.highlight && item.text.includes(item.highlight)).length

/**
 * Demonstração do ajuste por conversa: o pedido é digitado na barra, a sugestão acende e o currículo ao lado
 * recebe os trechos reescritos e a nova nota. Roda sozinha ao entrar na tela e a cada sugestão clicada.
 * Com movimento reduzido, mostra direto o estado final.
 */
export function DemoAjuste({ demos, initial, baseScore, baseItems, baseTags, loop = false, placeholder, card, className }: DemoAjusteProps) {
  const reduzir = useReducedMotion() ?? false
  const raiz = useRef<HTMLDivElement>(null)
  const naTela = useInView(raiz, { amount: 0.4 })

  const [ativa, setAtiva] = useState(initial ?? demos[0]?.id)
  const [faseAtual, setFase] = useState<Fase>('espera')
  const [digitado, setDigitado] = useState(0)
  const [pausado, setPausado] = useState(false)
  /** Vira falso quando a pessoa escolhe uma sugestão: daí em diante o ciclo não anda mais sozinho. */
  const [automatico, setAutomatico] = useState(true)

  const posicao = Math.max(0, demos.findIndex((item) => item.id === ativa))
  const demo = demos[posicao]
  const fase: Fase = reduzir ? 'pronto' : faseAtual
  const pronto = fase === 'pronto'
  const emCiclo = automatico && loop
  const terminado = pronto && !emCiclo
  const rodando = naTela && !pausado && !reduzir
  const tamanho = demo?.prompt.length ?? 0
  const proxima = demos[(posicao + 1) % demos.length]?.id

  useEffect(() => {
    if (!rodando) return
    let espera = 0
    if (faseAtual === 'espera') espera = window.setTimeout(() => setFase('digitando'), TEMPO.entrada)
    else if (faseAtual === 'digitando') {
      // O intervalo varia um pouco de tecla para tecla, para não parecer metrônomo.
      if (digitado < tamanho) espera = window.setTimeout(() => setDigitado(digitado + 1), TEMPO.tecla + (digitado % 4) * 9)
      else espera = window.setTimeout(() => setFase('enviando'), TEMPO.envio)
    } else if (faseAtual === 'enviando') espera = window.setTimeout(() => setFase('lendo'), TEMPO.armar)
    else if (faseAtual === 'lendo') espera = window.setTimeout(() => setFase('pronto'), TEMPO.leitura)
    else if (emCiclo && demos.length > 1)
      espera = window.setTimeout(() => {
        setAtiva(proxima)
        setDigitado(0)
        setFase('digitando')
      }, TEMPO.pausa)
    return () => window.clearTimeout(espera)
  }, [rodando, faseAtual, digitado, tamanho, emCiclo, proxima, demos.length])

  // A nota conta até o novo valor; o cartão recebe o número já arredondado.
  const alvo = pronto && demo ? demo.score : baseScore
  const nota = useMotionValue(alvo)
  const [notaVisivel, setNotaVisivel] = useState(alvo)
  useEffect(() => nota.on('change', (valor) => setNotaVisivel(Math.round(valor))), [nota])
  useEffect(() => {
    if (reduzir) {
      nota.set(alvo)
      return
    }
    const controle = animate(nota, alvo, { duration: alvo > nota.get() ? duracao.cena * 1.4 : duracao.media, ease: curva })
    return () => controle.stop()
  }, [nota, alvo, reduzir])

  if (!demo) return null

  const rodar = (id: string) => {
    setAtiva(id)
    setDigitado(0)
    setPausado(false)
    setFase('digitando')
  }

  const escolher = (id: string) => {
    setAutomatico(false)
    rodar(id)
  }

  /** Enviar no meio da demonstração aplica o pedido na hora; com o pedido já aplicado, roda de novo. */
  const enviar = () => {
    if (pronto) rodar(demo.id)
    else {
      setPausado(false)
      setFase('pronto')
    }
  }

  const alternar = () => {
    if (terminado) rodar(demo.id)
    else setPausado(!pausado)
  }

  const trechos = contarTrechos(demo.items)
  const textoTrechos = `${trechos} ${trechos === 1 ? 'trecho reescrito' : 'trechos reescritos'}`
  const pedido = fase === 'espera' ? '' : fase === 'digitando' ? demo.prompt.slice(0, digitado) : demo.prompt
  // No ciclo automático a sugestão só acende quando o pedido é enviado; no clique, acende na hora.
  const acesa = fase === 'espera' || (fase === 'digitando' && automatico) ? undefined : demo.id
  const situacao = pronto ? (
    <>
      {textoTrechos} · nota {baseScore} → <span data-demo-nota="">{notaVisivel}</span>
    </>
  ) : fase === 'enviando' || fase === 'lendo' ? (
    'Ajustando o currículo…'
  ) : (
    'Chat de edição'
  )
  const controle = terminado
    ? { rotulo: 'Repetir', nome: 'Repetir demonstração', icone: Refresh2 }
    : pausado
      ? { rotulo: 'Continuar', nome: 'Continuar demonstração', icone: Play }
      : { rotulo: 'Pausar', nome: 'Pausar demonstração', icone: Pause }

  return (
    <div ref={raiz} data-demo-fase={fase} className={cn('grid items-center gap-40 font-ds-sans lg:grid-cols-2 lg:gap-64', className)}>
      <div className="flex min-w-0 flex-col gap-16">
        <BarraComando
          value={pedido}
          placeholder={placeholder}
          readOnly
          typing={fase === 'digitando'}
          hint={situacao}
          onSubmit={enviar}
          suggestions={demos.map((item) => ({ value: item.id, label: item.suggestion, icon: item.icon }))}
          activeSuggestion={acesa}
          onSuggestionSelect={escolher}
        />
        {!reduzir && (
          <Button variant="ghost" size="sm" leftIcon={controle.icone} aria-label={controle.nome} onClick={alternar} className="-ml-12 self-start text-ds-fg-muted">
            {controle.rotulo}
          </Button>
        )}
        {/* Só o resultado de um pedido feito pela pessoa é anunciado; o ciclo automático fica em silêncio. */}
        <p aria-live="polite" className="sr-only">
          {pronto && !automatico ? `Pedido aplicado: ${textoTrechos}, aderência de ${demo.score} em 100.` : ''}
        </p>
      </div>

      <div className="relative flex min-w-0 justify-center overflow-hidden rounded-ds-xl border border-ds-border bg-ds-surface px-20 py-32 md:py-48">
        <FundoGrade fade="radial" />
        <motion.div
          className="relative flex w-full justify-center"
          initial={false}
          animate={{ scale: fase === 'lendo' && !reduzir ? 0.985 : 1 }}
          transition={molaSuave}
        >
          <CartaoCurriculo3D
            size="lg"
            {...card}
            score={notaVisivel}
            items={pronto ? demo.items : baseItems}
            tags={pronto ? (demo.tags ?? baseTags) : baseTags}
            chip={pronto ? (demo.chip ?? null) : null}
            // O feixe fica armado no topo enquanto o pedido é enviado e desce quando a leitura começa.
            scan={fase === 'enviando' ? 0 : undefined}
          />
        </motion.div>
      </div>
    </div>
  )
}
