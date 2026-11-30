import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'

type ModalProps = {
  aberto: boolean
  onFechar: () => void
  /** id do título do modal (aria-labelledby). */
  tituloId: string
  /** id do texto de apoio (aria-describedby). */
  descricaoId?: string
  children: ReactNode
  className?: string
}

const FOCAVEIS =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Diálogo modal sobre a página atual: fundo escurecido com blur, foco preso
 * dentro do modal, fecha com Esc ou clicando fora e devolve o foco a quem o abriu.
 */
export function Modal({ aberto, onFechar, tituloId, descricaoId, children, className }: ModalProps) {
  const painelRef = useRef<HTMLDivElement>(null)
  const onFecharRef = useRef(onFechar)
  const cliqueComecouFora = useRef(false)
  const [montado, setMontado] = useState(aberto)

  // Abre na hora; ao fechar, espera a animação de saída terminar para desmontar.
  if (aberto && !montado) setMontado(true)
  const fechando = montado && !aberto

  useEffect(() => {
    onFecharRef.current = onFechar
  }, [onFechar])

  useEffect(() => {
    if (!aberto) return
    const origem = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const raiz = document.getElementById('root')
    const overflowAnterior = document.body.style.overflow

    raiz?.setAttribute('inert', '')
    document.body.style.overflow = 'hidden'
    const painel = painelRef.current
    ;(painel?.querySelector<HTMLElement>(FOCAVEIS) ?? painel)?.focus()

    const aoTeclar = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onFecharRef.current()
        return
      }
      if (event.key !== 'Tab' || !painel) return
      const focaveis = [...painel.querySelectorAll<HTMLElement>(FOCAVEIS)]
      if (!focaveis.length) {
        event.preventDefault()
        return
      }
      const primeiro = focaveis[0]
      const ultimo = focaveis[focaveis.length - 1]
      const ativo = document.activeElement
      if (event.shiftKey && (ativo === primeiro || !painel.contains(ativo))) {
        event.preventDefault()
        ultimo.focus()
      } else if (!event.shiftKey && (ativo === ultimo || !painel.contains(ativo))) {
        event.preventDefault()
        primeiro.focus()
      }
    }

    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      raiz?.removeAttribute('inert')
      document.body.style.overflow = overflowAnterior
      origem?.focus()
    }
  }, [aberto])

  if (!montado) return null

  // Fecha só quando o clique começa e termina no fundo (não ao arrastar uma seleção para fora).
  const cliqueNoFundo = (event: MouseEvent<HTMLDivElement>) => event.target === event.currentTarget

  return createPortal(
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/30 p-20 backdrop-blur-overlay',
        fechando ? 'animate-fade-out' : 'animate-fade-in',
      )}
      onMouseDown={(event) => {
        cliqueComecouFora.current = cliqueNoFundo(event)
      }}
      onClick={(event) => {
        if (cliqueComecouFora.current && cliqueNoFundo(event)) onFechar()
        cliqueComecouFora.current = false
      }}
    >
      <div
        ref={painelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        aria-describedby={descricaoId}
        tabIndex={-1}
        onAnimationEnd={(event) => {
          if (fechando && event.target === event.currentTarget) setMontado(false)
        }}
        className={cn(
          'w-full outline-none',
          fechando ? 'animate-modal-out' : 'animate-modal-in',
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
