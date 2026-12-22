import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { curvaVaiEVolta, duracao, molaSuave } from '../tokens/motion'

/** `papel` é a folha clara com borda de linha; os outros são blocos sólidos da paleta Inverno. `tinta` é a tinta quente, quase preta. */
export type CartaoFinish = 'papel' | 'vinho' | 'tinta' | 'marinho' | 'musgo' | 'mostarda'
export type CartaoSize = 'sm' | 'md' | 'lg'
export type CartaoTagStatus = 'tem' | 'parcial' | 'adicionada'
export type CartaoTag = string | { label: string; status?: CartaoTagStatus }
/** Linha de experiência. `highlight` é o pedaço de `text` que o Fitcheck reescreveu. */
export type CartaoItem = string | { text: string; highlight?: string }

const larguras: Record<CartaoSize, number> = { sm: 200, md: 280, lg: 360 }

type Medida = {
  /** O documento é desenhado sempre nesta medida e depois escalado, para as camadas manterem a proporção. */
  largura: number
  altura: number
  raio: number
  recuo: number
  divisor: number
  meta: number
  nome: [number, number]
  cargo: [number, number]
  anel: number
  nota: number
  rotulo: number
  item: [number, number]
  itens: number
  etiqueta: number
  etiquetas: number
}

const completa: Medida = {
  largura: 320,
  altura: 448,
  raio: 16,
  recuo: 20,
  divisor: 14,
  meta: 9,
  nome: [20, 24],
  cargo: [11.5, 15],
  anel: 60,
  nota: 19,
  rotulo: 8.5,
  item: [10.5, 15],
  itens: 3,
  etiqueta: 21,
  etiquetas: 6,
}

/** No tamanho `sm` o documento perde a cidade, o cargo da vaga, uma linha de experiência e parte das tags. */
const compacta: Medida = {
  largura: 240,
  altura: 336,
  raio: 14,
  recuo: 16,
  divisor: 10,
  meta: 8.5,
  nome: [16, 20],
  cargo: [10.5, 14],
  anel: 46,
  nota: 15,
  rotulo: 8,
  item: [9.5, 13],
  itens: 2,
  etiqueta: 18,
  etiquetas: 3,
}

/** Inclinação máxima em graus, em cada eixo. */
const GIRO_X = 12
const GIRO_Y = 15

const MOLA_PONTEIRO = { stiffness: 140, damping: 18, mass: 0.7 }
const MOLA_ROLAGEM = { stiffness: 90, damping: 22, mass: 0.6 }

type Ponto = Pick<CSSProperties, 'background' | 'boxShadow'>

type Material = {
  fundo: string
  borda: string
  /** Segunda folha um pouco atrás, que dá espessura quando o cartão inclina. */
  verso: string
  tinta: string
  tintaSuave: string
  tintaSutil: string
  tracejado: string
  trilho: string
  etiqueta: string
  etiquetaBorda: string
  chip: string
  chipTinta: string
  /** Traço do anel de nota, da linha de leitura e da borda das tags adicionadas. */
  destaque: string
  /** Fundo dos trechos reescritos. */
  marcaTexto: string
  /** Reflexo neutro que segue o cursor. */
  luz: string
  pontoTem: Ponto
  pontoParcial: Ponto
  sombra: string
}

const sobre = (cor: string, forca: number) => `color-mix(in srgb, ${cor} ${forca}%, transparent)`

/** Tinta quente e papel claro que não mudam com o tema: servem de sombra, de reflexo e de chip sobre os blocos de cor. */
const TINTA = 'var(--ds-tinta-quente)'
const CLARO = 'var(--ds-on-apoio)'
const LUZ = 'var(--ds-sobre-midia)'

/** Bloco de cor sólido: toda a tinta sai da cor de texto do bloco, em forças diferentes. */
const bloco = (fundo: string, tinta: string, extras: Pick<Material, 'chip' | 'chipTinta' | 'destaque' | 'marcaTexto' | 'luz'>): Material => ({
  fundo,
  borda: sobre(tinta, 14),
  verso: `color-mix(in srgb, ${fundo} 78%, var(--ds-on-mostarda))`,
  tinta,
  tintaSuave: sobre(tinta, 82),
  tintaSutil: sobre(tinta, 66),
  tracejado: sobre(tinta, 30),
  trilho: sobre(tinta, 18),
  etiqueta: sobre(tinta, 9),
  etiquetaBorda: sobre(tinta, 24),
  pontoTem: { background: tinta },
  pontoParcial: { background: 'transparent', boxShadow: `inset 0 0 0 1px ${tinta}` },
  sombra: sobre(TINTA, 28),
  ...extras,
})

const noEscuro = { chip: CLARO, chipTinta: 'var(--ds-on-mostarda)', marcaTexto: sobre('var(--ds-mostarda)', 60), luz: sobre(LUZ, 10) }

/** As cores são as da paleta no modo claro, fixas: o cartão é um documento e não muda com o tema da página. */
const materiais: Record<CartaoFinish, Material> = {
  papel: {
    fundo: 'var(--ds-base)',
    borda: 'var(--ds-hairline)',
    verso: 'var(--ds-hairline)',
    tinta: 'var(--ds-strong)',
    tintaSuave: 'var(--ds-subtle)',
    tintaSutil: 'var(--ds-subtle)',
    tracejado: 'var(--ds-line)',
    trilho: 'var(--ds-hairline)',
    etiqueta: 'var(--ds-canvas)',
    etiquetaBorda: 'var(--ds-hairline)',
    chip: 'var(--ds-strong)',
    chipTinta: 'var(--ds-canvas)',
    destaque: 'var(--ds-brand)',
    marcaTexto: 'var(--ds-marca-texto)',
    luz: sobre(LUZ, 70),
    pontoTem: { background: 'var(--ds-sucesso)' },
    pontoParcial: { background: 'var(--ds-alerta)' },
    sombra: sobre(TINTA, 16),
  },
  vinho: bloco('var(--ds-brand)', CLARO, { ...noEscuro, destaque: CLARO }),
  // Na tinta, o anel da nota e a linha de leitura saem em mostarda, o detalhe da paleta.
  tinta: bloco(TINTA, CLARO, { ...noEscuro, destaque: 'var(--ds-mostarda)' }),
  marinho: bloco('var(--ds-marinho)', CLARO, { ...noEscuro, destaque: CLARO }),
  musgo: bloco('var(--ds-musgo)', CLARO, { ...noEscuro, destaque: CLARO }),
  mostarda: bloco('var(--ds-mostarda)', 'var(--ds-on-mostarda)', {
    chip: 'var(--ds-on-mostarda)',
    chipTinta: CLARO,
    destaque: 'var(--ds-on-mostarda)',
    marcaTexto: sobre(CLARO, 55),
    luz: sobre(LUZ, 18),
  }),
}

const semHoverConsulta = '(hover: none)'
const assinarSemHover = (avisar: () => void) => {
  const consulta = window.matchMedia(semHoverConsulta)
  consulta.addEventListener('change', avisar)
  return () => consulta.removeEventListener('change', avisar)
}
const lerSemHover = () => window.matchMedia(semHoverConsulta).matches

const limitar = (valor: number, minimo = -0.5, maximo = 0.5) => Math.min(maximo, Math.max(minimo, valor))
const aFrente = (z: number): CSSProperties => ({ transform: `translateZ(${z}px)` })

const ITENS: CartaoItem[] = [
  { text: 'Liderei o redesign do onboarding e defini métricas de ativação para o time.', highlight: 'defini métricas de ativação' },
  { text: 'Conduzi 12 pesquisas com usuários, com aumento de 18% na conversão.', highlight: 'aumento de 18% na conversão' },
  { text: 'Criei o design system adotado por 4 squads de produto.', highlight: 'adotado por 4 squads' },
]

const TAGS: CartaoTag[] = [
  'Figma',
  'Pesquisa',
  'Design system',
  { label: 'Onboarding', status: 'parcial' },
  { label: 'Métricas', status: 'adicionada' },
  { label: 'Testes A/B', status: 'adicionada' },
]

export type CartaoCurriculo3DProps = {
  /** Acabamento: `papel` ou um bloco sólido da paleta (vinho, tinta, marinho, musgo, mostarda). */
  finish?: CartaoFinish
  /** Largura máxima de 200, 280 ou 360px. O cartão encolhe junto se o contêiner for menor. */
  size?: CartaoSize
  /** Identificador do documento, no topo à esquerda. */
  docId?: string
  version?: string
  /** Empresa e cargo da vaga, no topo à direita. */
  company?: string
  jobTitle?: string
  name?: string
  role?: string
  city?: string
  /** Nota de aderência, de 0 a 100. */
  score?: number
  /** Linhas de experiência, numeradas na ordem. */
  items?: CartaoItem[]
  /** Número no contador de ajustes. Por padrão, conta as linhas com trecho reescrito. */
  adjustments?: number
  /** Palavras da vaga presentes no currículo. Uma string simples vale como `tem`. */
  tags?: CartaoTag[]
  /** Total de palavras da vaga, para o contador. Por padrão, o número de tags. */
  tagsTotal?: number
  /** Texto do chip que aparece no hover, junto do primeiro trecho reescrito. `null` esconde o chip. */
  chip?: string | null
  /** Linha de status do rodapé. */
  updatedAt?: string
  fileName?: string
  /** Inclinação fixa, de -1 a 1 em cada eixo. Desliga o mouse e a rolagem. */
  tilt?: { x: number; y: number }
  /** Força o estado de hover (reflexo e chip). Para documentação e capturas. */
  hovered?: boolean
  /** Fixa a linha de leitura numa altura, de 0 (topo) a 1 (base). Para documentação e capturas. */
  scan?: number
  /** Desliga a inclinação, a linha de leitura e o reflexo, como na preferência do sistema por menos movimento. */
  reducedMotion?: boolean
  className?: string
  /** Substitui o documento. Fica numa camada à frente da folha, dentro de um contexto 3D. */
  children?: ReactNode
}

/**
 * Currículo como documento, que inclina em perspectiva seguindo o mouse; sem hover (toque), a inclinação
 * vem da posição do cartão na janela. O reflexo e a sombra derivam dos mesmos valores da inclinação.
 */
export function CartaoCurriculo3D({
  finish = 'papel',
  size = 'md',
  docId = 'CV-0427',
  version = 'v3',
  company = 'Nubank',
  jobTitle = 'Product Designer',
  name = 'Júlia Andrade',
  role = 'Designer de produto sênior',
  city = 'São Paulo, SP',
  score = 92,
  items = ITENS,
  adjustments,
  tags = TAGS,
  tagsTotal,
  chip = "ajustando 'métricas'",
  updatedAt = 'Atualizado há 2 min',
  fileName = 'curriculo-nubank.pdf',
  tilt,
  hovered,
  scan,
  reducedMotion = false,
  className,
  children,
}: CartaoCurriculo3DProps) {
  const reduzirDoSistema = useReducedMotion()
  const reduzir = reducedMotion || Boolean(reduzirDoSistema)
  const semHover = useSyncExternalStore(assinarSemHover, lerSemHover, () => false)
  const palco = useRef<HTMLDivElement>(null)
  const naTela = useInView(palco, { once: true, amount: 0.6 })
  const material = materiais[finish]
  const medida = size === 'sm' ? compacta : completa
  const [escala, setEscala] = useState(larguras[size] / medida.largura)
  const [emCima, setEmCima] = useState(false)

  const ponteiroX = useMotionValue(0)
  const ponteiroY = useMotionValue(0)
  const molaX = useSpring(ponteiroX, MOLA_PONTEIRO)
  const molaY = useSpring(ponteiroY, MOLA_PONTEIRO)
  const { scrollYProgress } = useScroll({ target: palco, offset: ['start end', 'end start'] })
  const rolagem = useSpring(scrollYProgress, MOLA_ROLAGEM)
  /** 0: segue o ponteiro (ou a inclinação fixa); 1: segue a rolagem. */
  const fonte = useMotionValue(0)
  const presenca = useSpring(0, { stiffness: 200, damping: 30 })
  const varredura = useMotionValue(0)

  const fixo = tilt !== undefined
  const fixoX = tilt?.x ?? 0
  const fixoY = tilt?.y ?? 0
  const porRolagem = semHover && !fixo && !reduzir
  const feixeFixo = scan !== undefined
  const emHover = hovered ?? emCima

  useEffect(() => {
    fonte.set(porRolagem ? 1 : 0)
    if (reduzir) {
      ponteiroX.jump(0)
      ponteiroY.jump(0)
    } else if (fixo) {
      ponteiroX.set(limitar(fixoX / 2))
      ponteiroY.set(limitar(fixoY / 2))
    }
  }, [fonte, ponteiroX, ponteiroY, porRolagem, reduzir, fixo, fixoX, fixoY])

  useEffect(() => {
    const no = palco.current
    if (!no) return
    const observador = new ResizeObserver(([entrada]) => setEscala(entrada.contentRect.width / medida.largura))
    observador.observe(no)
    return () => observador.disconnect()
  }, [medida.largura])

  useEffect(() => {
    presenca.set(emHover && !reduzir ? 1 : 0)
  }, [presenca, emHover, reduzir])

  // A linha de leitura passa uma vez quando o cartão entra na tela e fica varrendo enquanto o mouse está em cima.
  useEffect(() => {
    if (reduzir || feixeFixo || (!emCima && !naTela)) return
    varredura.set(0)
    const controle = animate(varredura, 1, {
      duration: 1.5,
      ease: curvaVaiEVolta,
      repeat: emCima ? Infinity : 0,
      repeatDelay: 0.9,
    })
    return () => {
      controle.stop()
      // Ao sair, a linha termina a descida em vez de sumir no meio da folha.
      animate(varredura, 1, { duration: duracao.media })
    }
  }, [varredura, reduzir, feixeFixo, emCima, naTela])

  // Inclinação normalizada de -0.5 a 0.5. Tudo o mais (giro, reflexo, sombra) sai daqui.
  const inclX = useTransform<number, number>([molaX, rolagem, fonte], ([x, r, f]) => (f ? limitar((r - 0.5) * -0.45) : x))
  const inclY = useTransform<number, number>([molaY, rolagem, fonte], ([y, r, f]) => (f ? limitar((r - 0.5) * 1.5) : y))

  const rotateX = useTransform(inclY, (y) => y * -2 * GIRO_X)
  const rotateY = useTransform(inclX, (x) => x * 2 * GIRO_Y)
  const forca = useTransform<number, number>([inclX, inclY], ([x, y]) => Math.min(1, Math.hypot(x, y) * 2))

  const luzX = useTransform(inclX, (x) => x * medida.largura)
  const luzY = useTransform(inclY, (y) => y * medida.altura)
  const luzOpacidade = useTransform<number, number>([presenca, forca], ([p, f]) => Math.max(p, f))
  const feixeY = useTransform(varredura, (v) => v * medida.altura)
  const feixeOpacidade = useTransform(varredura, [0, 0.08, 0.88, 1], [0, 1, 1, 0])
  const sombraX = useTransform(inclX, (x) => x * -30)
  const sombraY = useTransform(inclY, (y) => 14 + y * -22)

  const seguir = (evento: PointerEvent<HTMLDivElement>) => {
    if (reduzir || fixo || porRolagem || evento.pointerType === 'touch') return
    const caixa = evento.currentTarget.getBoundingClientRect()
    ponteiroX.set(limitar((evento.clientX - caixa.left) / caixa.width - 0.5))
    ponteiroY.set(limitar((evento.clientY - caixa.top) / caixa.height - 0.5))
  }

  const entrar = (evento: PointerEvent<HTMLDivElement>) => {
    if (evento.pointerType !== 'touch') setEmCima(true)
  }

  const soltar = () => {
    setEmCima(false)
    if (fixo) return
    ponteiroX.set(0)
    ponteiroY.set(0)
  }

  const camada = 'pointer-events-none absolute'
  const { largura, altura, raio } = medida
  // No toque não há hover: o chip aparece junto com a primeira varredura e fica.
  const chipVisivel = emHover || (semHover && naTela)
  const lado = altura * 1.5

  return (
    <div
      ref={palco}
      // Prende os tokens no modo claro, para o papel continuar papel numa página escura.
      data-mode="light"
      role={children ? undefined : 'img'}
      aria-label={children ? undefined : `Currículo de ${name}, ${role}, na versão para ${company}. Aderência de ${Math.round(score)} em 100.`}
      onPointerEnter={entrar}
      onPointerMove={seguir}
      onPointerLeave={soltar}
      className={cn('relative w-full select-none', className)}
      style={{ maxWidth: larguras[size], aspectRatio: `${largura} / ${altura}` }}
    >
      <div
        aria-hidden={children ? undefined : true}
        className="absolute top-0 left-0 font-ds-sans"
        style={{ width: largura, height: altura, transform: `scale(${escala})`, transformOrigin: 'top left', perspective: 900 }}
      >
        <motion.div
          className={camada}
          style={{ inset: '7% 8% 2%', borderRadius: raio * 2, background: material.sombra, filter: 'blur(20px)', x: sombraX, y: sombraY }}
        />

        <motion.div data-cartao-folha className="absolute inset-0" style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
          <div className={cn(camada, 'inset-0')} style={{ borderRadius: raio, background: material.verso, transform: 'translateZ(-3px)' }} />

          {/* A folha é chata e recorta o reflexo e a linha de leitura; o conteúdo fica fora dela para poder ter profundidade. */}
          <div className="absolute inset-0 isolate overflow-hidden" style={{ borderRadius: raio, background: material.fundo }}>
            <motion.div
              data-cartao-luz
              className={camada}
              style={{
                top: '50%',
                left: '50%',
                width: lado,
                height: lado,
                marginLeft: lado / -2,
                marginTop: lado / -2,
                backgroundImage: `radial-gradient(circle, ${material.luz} 0%, transparent 62%)`,
                x: luzX,
                y: luzY,
                opacity: luzOpacidade,
              }}
            />

            {!reduzir && (
              <motion.div
                data-cartao-feixe
                className={cn(camada, 'inset-x-0 top-0')}
                style={{ height: 1.5, marginTop: -0.75, background: material.destaque, y: feixeFixo ? scan * altura : feixeY, opacity: feixeFixo ? 1 : feixeOpacidade }}
              />
            )}

            <div className={cn(camada, 'inset-0')} style={{ borderRadius: raio, boxShadow: `inset 0 0 0 1px ${material.borda}` }} />
          </div>

          <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', color: material.tinta }}>
            {children ? (
              <div className="absolute inset-0" style={aFrente(24)}>
                {children}
              </div>
            ) : (
              <Documento
                material={material}
                medida={medida}
                compacto={size === 'sm'}
                docId={docId}
                version={version}
                company={company}
                jobTitle={jobTitle}
                name={name}
                role={role}
                city={city}
                score={score}
                items={items}
                adjustments={adjustments}
                tags={tags}
                tagsTotal={tagsTotal}
                chip={chip}
                chipVisivel={chipVisivel}
                reduzir={reduzir}
                updatedAt={updatedAt}
                fileName={fileName}
              />
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

type DocumentoProps = Required<
  Pick<CartaoCurriculo3DProps, 'docId' | 'version' | 'company' | 'jobTitle' | 'name' | 'role' | 'city' | 'score' | 'items' | 'tags' | 'updatedAt' | 'fileName'>
> &
  Pick<CartaoCurriculo3DProps, 'adjustments' | 'tagsTotal' | 'chip'> & {
    material: Material
    medida: Medida
    compacto: boolean
    chipVisivel: boolean
    reduzir: boolean
  }

function Documento({
  material,
  medida,
  compacto,
  docId,
  version,
  company,
  jobTitle,
  name,
  role,
  city,
  score,
  items,
  adjustments,
  tags,
  tagsTotal,
  chip,
  chipVisivel,
  reduzir,
  updatedAt,
  fileName,
}: DocumentoProps) {
  const nota = Math.round(Math.min(100, Math.max(0, score)))
  const raioAnel = medida.anel / 2 - 3
  const volta = 2 * Math.PI * raioAnel

  const linhas = items.map((item) => (typeof item === 'string' ? { text: item, highlight: undefined } : item))
  const ajustes = adjustments ?? linhas.filter((linha) => linha.highlight && linha.text.includes(linha.highlight)).length
  const comChip = linhas.findIndex((linha) => linha.highlight && linha.text.includes(linha.highlight))
  const etiquetas = tags.map((tag) => (typeof tag === 'string' ? { label: tag, status: 'tem' as const } : { status: 'tem' as const, ...tag }))
  const visiveis = etiquetas.slice(0, medida.etiquetas)
  const escondidas = etiquetas.length - visiveis.length

  const meta: CSSProperties = { fontSize: medida.meta, lineHeight: `${medida.meta + 4}px`, letterSpacing: '0.01em', color: material.tintaSutil }
  const rotulo: CSSProperties = {
    fontSize: medida.rotulo,
    lineHeight: `${medida.rotulo + 4}px`,
    fontWeight: 500,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: material.tintaSutil,
  }
  const divisor = (z: number): CSSProperties => ({
    ...aFrente(z),
    height: 1,
    flexShrink: 0,
    margin: `${medida.divisor}px 0`,
    backgroundImage: `linear-gradient(to right, ${material.tracejado} 4px, transparent 4px)`,
    backgroundSize: '8px 1px',
  })
  const etiqueta: CSSProperties = {
    gap: 5,
    height: medida.etiqueta,
    padding: '0 7px',
    borderRadius: 6,
    fontSize: medida.etiqueta / 2 - 0.5,
    fontWeight: 500,
    border: `1px solid ${material.etiquetaBorda}`,
    background: material.etiqueta,
    whiteSpace: 'nowrap',
  }

  return (
    <div className="absolute inset-0 flex flex-col" style={{ padding: medida.recuo, transformStyle: 'preserve-3d' }}>
      <div className="flex items-center justify-between" style={{ ...aFrente(10), ...meta, gap: 12 }}>
        <span className="shrink-0">
          {docId} · {version}
        </span>
        <span className="truncate">{compacto ? company : `${company} · ${jobTitle}`}</span>
      </div>

      <div style={divisor(6)} />

      <div className="flex items-center justify-between" style={{ gap: 12, transformStyle: 'preserve-3d' }}>
        <div className="flex min-w-0 flex-col" style={{ ...aFrente(26), gap: 1 }}>
          <span className="truncate" style={{ fontSize: medida.nome[0], lineHeight: `${medida.nome[1]}px`, fontWeight: 600, letterSpacing: '-0.035em' }}>
            {name}
          </span>
          <span className="truncate" style={{ fontSize: medida.cargo[0], lineHeight: `${medida.cargo[1]}px`, color: material.tintaSuave }}>
            {role}
          </span>
          {!compacto && (
            <span className="truncate" style={{ fontSize: 10, lineHeight: '14px', color: material.tintaSutil }}>
              {city}
            </span>
          )}
        </div>

        <div className="relative shrink-0" style={{ ...aFrente(44), width: medida.anel, height: medida.anel }}>
          <svg viewBox={`0 0 ${medida.anel} ${medida.anel}`} width={medida.anel} height={medida.anel} style={{ transform: 'rotate(-90deg)' }}>
            <circle cx={medida.anel / 2} cy={medida.anel / 2} r={raioAnel} fill="none" stroke={material.trilho} strokeWidth="3.5" />
            <circle
              cx={medida.anel / 2}
              cy={medida.anel / 2}
              r={raioAnel}
              fill="none"
              stroke={material.destaque}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={`${(nota / 100) * volta} ${volta}`}
            />
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center">
            <span style={{ fontSize: medida.nota, lineHeight: 1, fontWeight: 600, letterSpacing: '-0.04em' }}>{nota}</span>
            <span style={{ fontSize: 7, lineHeight: '9px', color: material.tintaSutil }}>/100</span>
          </span>
        </div>
      </div>

      <div style={divisor(6)} />

      <div className="flex flex-col" style={{ ...aFrente(14), gap: compacto ? 5 : 7, transformStyle: 'preserve-3d' }}>
        <span style={rotulo}>
          Experiência · {ajustes} {ajustes === 1 ? 'ajuste' : 'ajustes'}
        </span>
        {linhas.slice(0, medida.itens).map((linha, indice) => {
          const corte = linha.highlight ? linha.text.indexOf(linha.highlight) : -1
          return (
            <div key={indice} className="relative flex" style={{ gap: 8, transformStyle: 'preserve-3d' }}>
              <span className="shrink-0" style={{ fontSize: medida.rotulo, lineHeight: `${medida.item[1]}px`, color: material.tintaSutil }}>
                {String(indice + 1).padStart(2, '0')}
              </span>
              <span className="line-clamp-2" style={{ fontSize: medida.item[0], lineHeight: `${medida.item[1]}px`, color: material.tintaSuave }}>
                {corte < 0 || !linha.highlight ? (
                  linha.text
                ) : (
                  <>
                    {linha.text.slice(0, corte)}
                    <span
                      data-cartao-trecho
                      style={{
                        backgroundImage: `linear-gradient(transparent 55%, ${material.marcaTexto} 55%)`,
                        color: material.tinta,
                        boxDecorationBreak: 'clone',
                        WebkitBoxDecorationBreak: 'clone',
                      }}
                    >
                      {linha.highlight}
                    </span>
                    {linha.text.slice(corte + linha.highlight.length)}
                  </>
                )}
              </span>
              {chip && indice === comChip && (
                <motion.span
                  data-cartao-chip
                  className="absolute right-0 flex items-center"
                  initial={false}
                  animate={{ opacity: chipVisivel ? 1 : 0, y: chipVisivel || reduzir ? 0 : 5, scale: chipVisivel || reduzir ? 1 : 0.96 }}
                  transition={reduzir ? { duration: duracao.rapida } : molaSuave}
                  style={{
                    z: 58,
                    top: -(medida.rotulo + 13),
                    gap: 4,
                    height: 18,
                    padding: '0 7px',
                    borderRadius: 5,
                    fontSize: 8.5,
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                    transformOrigin: 'bottom right',
                    background: material.chip,
                    color: material.chipTinta,
                    boxShadow: `0 4px 12px ${sobre(TINTA, 20)}`,
                  }}
                >
                  <span style={{ opacity: 0.6 }}>↳</span>
                  {chip}
                </motion.span>
              )}
            </div>
          )
        })}
      </div>

      <div style={divisor(6)} />

      <div className="flex flex-col" style={{ ...aFrente(28), gap: compacto ? 6 : 8 }}>
        <span style={rotulo}>
          Palavras da vaga · {etiquetas.length}/{tagsTotal ?? etiquetas.length}
        </span>
        <div className="flex flex-wrap" style={{ gap: 5 }}>
          {visiveis.map((tag) => (
            <span
              key={tag.label}
              className="inline-flex items-center"
              style={tag.status === 'adicionada' ? { ...etiqueta, border: `1px solid ${material.destaque}` } : etiqueta}
            >
              {tag.status === 'adicionada' ? (
                <span style={{ color: material.tintaSuave }}>+</span>
              ) : (
                <span className="rounded-ds-full" style={{ width: 5, height: 5, ...(tag.status === 'parcial' ? material.pontoParcial : material.pontoTem) }} />
              )}
              {tag.label}
            </span>
          ))}
          {escondidas > 0 && (
            <span className="inline-flex items-center" style={{ ...etiqueta, color: material.tintaSutil }}>
              +{escondidas}
            </span>
          )}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between" style={{ ...aFrente(10), ...meta, gap: 12 }}>
        <span className="flex shrink-0 items-center" style={{ gap: 5 }}>
          <span className="rounded-ds-full" style={{ width: 5, height: 5, ...material.pontoTem }} />
          {updatedAt}
        </span>
        <span className="truncate">{fileName}</span>
      </div>
    </div>
  )
}
