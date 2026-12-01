import { useEffect, useRef, useState, type FormEvent } from 'react'
import { cn } from '../../lib/cn'
import { itemLista, navegarComSetas, setaItemLista } from '../../lib/lista'
import { Button } from '../ui/Button'
import { CampoTexto } from '../ui/CampoTexto'

export type TipoComplemento = 'habilidades' | 'certificados' | 'experiencias'

export type Complemento = { tipo: TipoComplemento; texto: string }

const opcoes: Array<{
  tipo: TipoComplemento
  titulo: string
  descricao: string
  simbolo: string
  cor: string
  exemplo: string
}> = [
  { tipo: 'habilidades', titulo: 'Habilidades', descricao: 'Ex: Figma, Excel, inglês', simbolo: '✦', cor: 'bg-mint-200 text-green-700', exemplo: 'Ex: Figma, Excel, inglês' },
  { tipo: 'certificados', titulo: 'Certificados', descricao: 'Cursos e certificações', simbolo: '◎', cor: 'bg-peach-200 text-yellow-700', exemplo: 'Ex: cursos e certificações' },
  { tipo: 'experiencias', titulo: 'Experiências', descricao: 'Trabalhos e projetos', simbolo: '▤', cor: 'bg-primary-50 text-primary-700', exemplo: 'Ex: trabalhos e projetos' },
]

type CardComplementarProps = {
  id: string
  /** Aberto pelo teclado: o foco vai para o primeiro item (pelo mouse, nenhum item fica destacado). */
  pelaTecla?: boolean
  onFechar: () => void
  onAdicionar: (complemento: Complemento) => void
  className?: string
}

/**
 * Menu do chip "Complementar currículo": escolhe o que falta no currículo
 * (habilidades, certificados, experiências) e abre um campo para escrever.
 */
export function CardComplementar({ id, pelaTecla = false, onFechar, onAdicionar, className }: CardComplementarProps) {
  const [tipo, setTipo] = useState<TipoComplemento | null>(null)
  const [focoTeclado, setFocoTeclado] = useState(pelaTecla)
  const raizRef = useRef<HTMLDivElement>(null)
  const campoRef = useRef<HTMLInputElement>(null)
  const opcao = opcoes.find((item) => item.tipo === tipo)

  useEffect(() => {
    const aoTeclar = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onFechar()
    }
    const aoClicar = (event: PointerEvent) => {
      const alvo = event.target as Node
      const chip = document.querySelector(`[aria-controls="${id}"]`)
      if (!raizRef.current?.contains(alvo) && !chip?.contains(alvo)) onFechar()
    }
    document.addEventListener('keydown', aoTeclar)
    document.addEventListener('pointerdown', aoClicar)
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.removeEventListener('pointerdown', aoClicar)
    }
  }, [id, onFechar])

  useEffect(() => {
    if (tipo) campoRef.current?.focus()
    else if (focoTeclado) raizRef.current?.querySelector<HTMLElement>('[data-item]')?.focus()
    else raizRef.current?.focus()
  }, [tipo, focoTeclado])

  const adicionar = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const texto = campoRef.current?.value.trim() ?? ''
    if (!texto || !tipo) {
      campoRef.current?.focus()
      return
    }
    onAdicionar({ tipo, texto })
  }

  return (
    <div
      ref={raizRef}
      id={id}
      role="dialog"
      aria-label="Complementar currículo"
      tabIndex={-1}
      className={cn('w-full max-w-modal animate-fade-up rounded-xl bg-neutral-0 p-20 shadow-lg outline-none', className)}
    >
      {opcao ? (
        <form noValidate onSubmit={adicionar} className="flex flex-col gap-16">
          <button
            type="button"
            onClick={(event) => {
              setFocoTeclado(event.detail === 0)
              setTipo(null)
            }}
            className="cursor-pointer self-start rounded-xs text-body-md font-medium text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
          >
            <span aria-hidden="true">← </span>
            {opcao.titulo}
            <span className="sr-only"> (voltar)</span>
          </button>
          <CampoTexto ref={campoRef} rotulo={opcao.titulo} rotuloOculto placeholder={opcao.exemplo} name="complemento" />
          <Button type="submit" className="self-end">
            Adicionar
          </Button>
        </form>
      ) : (
        <div className="flex flex-col gap-8">
          <p className="text-label text-neutral-900">O que não está no seu currículo?</p>
          <p className="text-caption text-neutral-500">Isso ajuda a análise a ser mais precisa.</p>
          <ul className="flex flex-col gap-8" onKeyDown={(event) => navegarComSetas(event)}>
            {opcoes.map((item) => (
              <li key={item.tipo}>
                <button
                  type="button"
                  data-item
                  onClick={() => setTipo(item.tipo)}
                  className={cn('group flex w-full cursor-pointer items-center gap-12 rounded-lg border-transparent p-8 text-left', itemLista)}
                >
                  <span aria-hidden="true" className={cn('flex size-36 shrink-0 items-center justify-center rounded-full text-label', item.cor)}>
                    {item.simbolo}
                  </span>
                  <span className="flex flex-col gap-2">
                    <span className="text-label text-neutral-900">{item.titulo}</span>
                    <span className="text-caption text-neutral-500">{item.descricao}</span>
                  </span>
                  <span aria-hidden="true" className="flex flex-1 justify-end text-body-md text-neutral-400">
                    <span className={setaItemLista}>›</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
