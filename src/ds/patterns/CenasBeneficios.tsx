import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion'
import { DocumentText, Location, Call, Personalcard, TickCircle } from 'iconsax-react'
import { useRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../components/Icon'
import { suave, trecho, useTrecho, vaiEVolta } from './rolagem'

/** Toda cena recebe o progresso da própria etapa, de 0 a 1, e deriva tudo dele: nada anda por tempo. */
export type CenaBeneficioProps = { t: MotionValue<number> }

function Palco({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('absolute inset-0 overflow-hidden', className)}>
      {/* Em cards estreitos a cena inteira encolhe, sem mudar as distâncias entre as peças. */}
      <div className="relative flex size-full scale-[0.72] items-center justify-center @min-[420px]:scale-100">{children}</div>
    </div>
  )
}

const linhas = (larguras: string[], cor: string) =>
  larguras.map((largura, indice) => <i key={indice} style={{ width: largura }} className={cn('block h-[5px] rounded-ds-full', cor)} />)

/* ---------- 1. Grátis, sem cartão ---------- */

/** O cartão flutua, gira devagar e desliza de volta para dentro da carteira, que se fecha. */
export function CenaCarteira({ t }: CenaBeneficioProps) {
  const guardar = useTrecho(t, 0.2, 0.68, vaiEVolta)
  const fechar = useTrecho(t, 0.68, 0.94)
  const y = useTransform([t, guardar], ([v, g]: number[]) => -128 + Math.sin(v * Math.PI * 3) * 6 * (1 - g) + g * 132)
  const giroY = useTransform([t, guardar], ([v, g]: number[]) => (-28 + v * 40) * (1 - g))
  const giroZ = useTransform(guardar, (g) => -9 * (1 - g))
  const giroX = useTransform(guardar, (g) => 10 * (1 - g))
  const aba = useTransform(fechar, (f) => -178 + f * 178)
  const sombraAba = useTransform(fechar, (f) => f)

  return (
    <Palco>
      <div className="relative mt-[70px] h-[190px] w-[280px]">
        <div className="absolute inset-0 rounded-[22px] bg-ds-vinho-escuro brightness-75" />
        <motion.div
          style={{ y, rotateY: giroY, rotateZ: giroZ, rotateX: giroX, transformPerspective: 900 }}
          className="absolute top-16 left-1/2 -ml-[110px] flex h-[138px] w-[220px] flex-col justify-between rounded-ds-md bg-ds-vinho p-16 text-ds-on-vinho shadow-ds-4 will-change-transform"
        >
          <div className="flex items-center justify-between">
            <span className="h-[26px] w-[36px] rounded-[6px] bg-ds-rose-ponto" />
            <span className="ds-rotulo text-current opacity-70">Crédito</span>
          </div>
          <div className="flex flex-col gap-6">
            <span className="text-ds-legenda tracking-[0.12em] tabular-nums opacity-80">•••• •••• •••• ••••</span>
            {linhas(['46%'], 'bg-ds-on-vinho/30')}
          </div>
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-[132px] rounded-b-[22px] rounded-t-[10px] bg-ds-vinho-escuro shadow-ds-3">
          <div className="absolute inset-[10px] rounded-[14px] border border-dashed border-ds-on-vinho/25" />
          <span className="absolute right-[22px] bottom-[20px] size-10 rounded-ds-full bg-ds-rose-ponto" />
        </div>
        <motion.div
          style={{ rotateX: aba, transformOrigin: 'top center', transformPerspective: 900 }}
          className="absolute inset-x-0 top-0 h-[96px] rounded-t-[22px] rounded-b-[38px] bg-ds-vinho-escuro brightness-125 will-change-transform"
        >
          <motion.div style={{ opacity: sombraAba }} className="absolute inset-0 rounded-t-[22px] rounded-b-[38px] shadow-ds-3" />
          <div className="absolute inset-[10px] rounded-t-[14px] rounded-b-[30px] border border-dashed border-ds-on-vinho/25" />
        </motion.div>
      </div>
    </Palco>
  )
}

/* ---------- 2. Seus dados ficam com você ---------- */

function LinhaSensivel({ t, inicio, icone, rotulo, valor }: { t: MotionValue<number>; inicio: number; icone: typeof Call; rotulo: string; valor: string }) {
  const tarja = useTrecho(t, inicio, inicio + 0.16)
  return (
    <div className="flex items-center gap-8 text-ds-pequeno">
      <Icon icon={icone} size={14} className="shrink-0 text-ds-subtle" />
      <span className="w-[58px] shrink-0 text-ds-subtle">{rotulo}</span>
      <span className="relative text-ds-strong tabular-nums">
        {valor}
        <motion.i style={{ scaleX: tarja }} className="absolute -inset-x-4 -inset-y-2 origin-left rounded-[4px] bg-ds-strong" />
      </span>
    </div>
  )
}

/** CPF, telefone e endereço são cobertos por tarjas, um a um, antes de a folha seguir para a análise. */
export function CenaDados({ t }: CenaBeneficioProps) {
  const seguir = useTrecho(t, 0.7, 0.98, vaiEVolta)
  const x = useTransform(seguir, (s) => s * 150)
  const escala = useTransform(seguir, (s) => 1 - s * 0.26)
  const giro = useTransform(seguir, (s) => s * 6)
  const destino = useTransform(seguir, (s) => 0.35 + s * 0.65)
  const selo = useTrecho(t, 0.56, 0.7)

  return (
    <Palco>
      <motion.div style={{ opacity: destino }} className="absolute top-1/2 right-[7%] flex -translate-y-1/2 flex-col items-center gap-8">
        <span className="flex size-[72px] items-center justify-center rounded-ds-lg bg-ds-brand text-ds-on-brand">
          <Icon icon={DocumentText} size={24} />
        </span>
        <span className="ds-rotulo">Análise</span>
      </motion.div>
      <motion.div
        style={{ x, scale: escala, rotateZ: giro }}
        className="relative flex w-[280px] flex-col gap-14 rounded-ds-md border border-ds-hairline bg-ds-elevated p-20 shadow-ds-3 will-change-transform"
      >
        <div className="flex flex-col gap-2">
          <span className="text-ds-corpo font-semibold text-ds-strong">Júlia Ramos</span>
          <span className="text-ds-pequeno text-ds-subtle">UX Designer</span>
        </div>
        <div className="flex flex-col gap-10 border-y border-ds-hairline py-12">
          <LinhaSensivel t={t} inicio={0.08} icone={Personalcard} rotulo="CPF" valor="123.456.789-09" />
          <LinhaSensivel t={t} inicio={0.24} icone={Call} rotulo="Telefone" valor="(11) 91234-5678" />
          <LinhaSensivel t={t} inicio={0.4} icone={Location} rotulo="Endereço" valor="Rua das Flores, 120" />
        </div>
        <div className="flex flex-col gap-8">{linhas(['100%', '86%', '92%', '64%'], 'bg-ds-recessed')}</div>
        <motion.span
          style={{ opacity: selo }}
          className="absolute -top-10 -right-10 flex items-center gap-4 rounded-ds-full bg-ds-vinho px-10 py-4 text-ds-pequeno font-medium text-ds-on-vinho"
        >
          <Icon icon={TickCircle} size={14} />
          Dados protegidos
        </motion.span>
      </motion.div>
    </Palco>
  )
}

/* ---------- 3. Nota em segundos ---------- */

const RAIO = 78
const VOLTA = 2 * Math.PI * RAIO

/** O cronômetro gira até uns 10 segundos e, ao parar, vira o anel da nota, que enche até 86. */
export function CenaNota({ t }: CenaBeneficioProps) {
  const tempo = useTrecho(t, 0.04, 0.5, (v) => v)
  const virar = useTrecho(t, 0.5, 0.62)
  const encher = useTrecho(t, 0.6, 0.95)
  const ponteiro = useTransform(tempo, (v) => v * 360)
  const cronometro = useTransform(virar, (v) => 1 - v)
  const tracado = useTransform(encher, (v) => VOLTA * (1 - 0.86 * v))
  const segundos = useRef<HTMLSpanElement>(null)
  const nota = useRef<HTMLSpanElement>(null)

  useMotionValueEvent(tempo, 'change', (v) => {
    if (segundos.current) segundos.current.textContent = (v * 10).toFixed(1).replace('.', ',')
  })
  useMotionValueEvent(encher, 'change', (v) => {
    if (nota.current) nota.current.textContent = String(Math.round(v * 86))
  })

  return (
    <Palco>
      <div className="relative size-[220px]">
        <motion.div style={{ opacity: cronometro }} className="absolute inset-0">
          <span className="absolute -top-[14px] left-1/2 h-[18px] w-[26px] -translate-x-1/2 rounded-t-[6px] bg-ds-vinho-escuro" />
          <span className="absolute top-[8px] right-[26px] h-[14px] w-[10px] rotate-45 rounded-[3px] bg-ds-vinho-escuro" />
        </motion.div>
        <div className="absolute inset-0 rounded-ds-full border border-ds-hairline bg-ds-elevated shadow-ds-3" />
        <svg viewBox="0 0 220 220" className="absolute inset-0 size-full -rotate-90">
          <circle cx="110" cy="110" r={RAIO} fill="none" strokeWidth="12" className="stroke-ds-recessed" />
          <motion.circle
            cx="110"
            cy="110"
            r={RAIO}
            fill="none"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={VOLTA}
            style={{ strokeDashoffset: tracado, opacity: virar }}
            className="stroke-ds-vinho"
          />
        </svg>
        <motion.div style={{ opacity: cronometro }} className="absolute inset-0">
          {Array.from({ length: 12 }, (_, indice) => (
            <i
              key={indice}
              style={{ transform: `rotate(${indice * 30}deg) translateY(-96px)` }}
              className={cn('absolute top-1/2 left-1/2 -mt-[5px] -ml-px block h-10 w-[2px] rounded-ds-full', indice % 3 === 0 ? 'bg-ds-strong' : 'bg-ds-line')}
            />
          ))}
          <motion.i style={{ rotate: ponteiro }} className="absolute bottom-1/2 left-1/2 -ml-[1.5px] block h-[72px] w-[3px] origin-bottom rounded-ds-full bg-ds-brand" />
          <i className="absolute top-1/2 left-1/2 -mt-[5px] -ml-[5px] block size-10 rounded-ds-full bg-ds-brand" />
          <span className="absolute inset-x-0 bottom-[46px] text-center text-ds-legenda text-ds-subtle tabular-nums">
            <span ref={segundos}>0,0</span> s
          </span>
        </motion.div>
        <motion.div style={{ opacity: virar }} className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-ds-secao text-ds-strong tabular-nums">
            <span ref={nota}>0</span>
          </span>
          <span className="ds-rotulo">de 100</span>
        </motion.div>
      </div>
    </Palco>
  )
}

/* ---------- 4. Uma versão por vaga ---------- */

const VERSOES = [
  { vaga: 'UX Writer · iFood', nota: 82, classe: 'bg-ds-vinho-escuro text-ds-on-vinho', linha: 'bg-ds-on-vinho/25', lado: -1 },
  { vaga: 'Product Designer · Nubank', nota: 86, classe: 'bg-ds-vinho text-ds-on-vinho', linha: 'bg-ds-on-vinho/25', lado: 0 },
  { vaga: 'Analista de Dados · Itaú', nota: 88, classe: 'border border-ds-rose-borda bg-ds-rose text-ds-rose-texto', linha: 'bg-ds-rose-borda', lado: 1 },
] as const

function Versao({ t, versao }: { t: MotionValue<number>; versao: (typeof VERSOES)[number] }) {
  const abrir = useTrecho(t, 0.05, 0.6)
  const subir = useTrecho(t, 0.62, 0.92)
  const x = useTransform(abrir, (a) => versao.lado * a * 168)
  const giroZ = useTransform(abrir, (a) => versao.lado * a * 11)
  const giroY = useTransform(abrir, (a) => -versao.lado * a * 16)
  const y = useTransform([abrir, subir], ([a, s]: number[]) => Math.abs(versao.lado) * a * 26 - (versao.lado === 0 ? s * 30 : 0))
  const escala = useTransform(subir, (s) => (versao.lado === 0 ? 1 + s * 0.06 : 1 - s * 0.03))
  const rotulo = useTrecho(t, 0.3, 0.6)

  return (
    <motion.div
      style={{ x, y, rotateZ: giroZ, rotateY: giroY, scale: escala }}
      className={cn(
        'absolute flex h-[236px] w-[176px] flex-col justify-between rounded-ds-md p-16 shadow-ds-4 will-change-transform',
        versao.classe,
        versao.lado === 0 ? 'z-2' : 'z-1',
      )}
    >
      <div className="flex flex-col gap-8">
        <span className="ds-rotulo text-current opacity-70">Currículo</span>
        {linhas(['100%', '82%', '92%', '58%'], versao.linha)}
      </div>
      <motion.div style={{ opacity: rotulo }} className="flex flex-col gap-2">
        <span className="text-ds-pequeno font-medium">{versao.vaga}</span>
        <span className="text-ds-pequeno tabular-nums opacity-70">Aderência {versao.nota}</span>
      </motion.div>
    </motion.div>
  )
}

/** Três cartões-currículo se abrem em leque, cada um com o nome de uma vaga; o do meio sobe. */
export function CenaVersoes({ t }: CenaBeneficioProps) {
  return (
    <Palco>
      {VERSOES.map((versao) => (
        <Versao key={versao.vaga} t={t} versao={versao} />
      ))}
    </Palco>
  )
}

/* ---------- 5. Pronto para enviar ---------- */

/** A folha sai do envelope com o selo do arquivo, e o aviso de download aparece. */
export function CenaEnvio({ t }: CenaBeneficioProps) {
  const sair = useTransform(t, (v) => suave(trecho(v, 0.08, 0.6)))
  const y = useTransform(sair, (s) => 34 - s * 132)
  const aba = useTransform(t, (v) => -trecho(v, 0, 0.14) * 176)
  const selo = useTrecho(t, 0.52, 0.72)
  const seloY = useTransform(selo, (s) => (1 - s) * 8)
  const aviso = useTrecho(t, 0.74, 0.94)
  const avisoY = useTransform(aviso, (a) => (1 - a) * -12)

  return (
    <Palco>
      <div className="relative mt-[90px] h-[150px] w-[260px]">
        <div className="absolute inset-0 rounded-ds-md bg-ds-recessed brightness-95" />
        <motion.div style={{ rotateX: aba, transformOrigin: 'top center' }} className="absolute inset-x-0 top-0 h-[86px] rounded-t-ds-md bg-ds-recessed [clip-path:polygon(0_0,100%_0,50%_100%)]" />
        <motion.div
          style={{ y }}
          className="absolute inset-x-[22px] top-0 flex h-[190px] flex-col gap-10 rounded-ds-sm border border-ds-hairline bg-ds-elevated p-16 shadow-ds-3 will-change-transform"
        >
          <span className="text-ds-legenda font-semibold text-ds-strong">Júlia Ramos</span>
          {linhas(['100%', '88%', '94%', '70%', '82%'], 'bg-ds-recessed')}
          <motion.span
            style={{ opacity: selo, y: seloY }}
            className="absolute top-[104px] right-12 flex items-center gap-4 rounded-ds-full bg-ds-brand px-10 py-4 text-ds-pequeno font-medium text-ds-on-brand"
          >
            <Icon icon={DocumentText} size={14} />
            curriculo-v3.pdf
          </motion.span>
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-[104px] rounded-b-ds-md border border-ds-line bg-ds-base [clip-path:polygon(0_0,50%_46%,100%_0,100%_100%,0_100%)]" />
      </div>
      <motion.div
        style={{ opacity: aviso, y: avisoY }}
        className="absolute top-20 right-20 flex items-center gap-10 rounded-ds-md border border-ds-line bg-ds-elevated py-10 pr-16 pl-12 shadow-ds-3"
      >
        <Icon icon={TickCircle} size={20} variant="Bold" className="text-ds-sucesso" />
        <span className="text-ds-legenda font-medium text-ds-strong">Download pronto</span>
      </motion.div>
    </Palco>
  )
}
