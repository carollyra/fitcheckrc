import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { TopoApp } from '../components/TopoApp'
import { Button } from '../components/ui/Button'
import { Pill } from '../components/ui/Pill'
import { vagaAnalisada } from '../data/analise'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

type EmBreveProps = {
  titulo: string
  descricao: string
  voltar: { label: string; to: string }
}

export function EmBreve({ titulo, descricao, voltar }: EmBreveProps) {
  useDocumentTitle(`${titulo} · Fitcheck`)
  const tituloRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    tituloRef.current?.focus()
  }, [])

  return (
    <div className="flex min-h-dvh flex-col bg-neutral-0">
      <TopoApp cargo={vagaAnalisada.cargo} empresa={vagaAnalisada.empresa} />
      <main className="flex flex-1 animate-fade-up flex-col items-center justify-center gap-24 px-20 pb-64 text-center">
        <div className="flex flex-col items-center gap-12">
          <Pill>Em breve</Pill>
          <h1
            ref={tituloRef}
            tabIndex={-1}
            className="font-display text-h2 font-semibold text-neutral-900 outline-none"
          >
            {titulo}
          </h1>
          <p className="max-w-title text-body-md text-neutral-500">{descricao}</p>
        </div>
        <Button as={Link} to={voltar.to} variant="secondary">
          {voltar.label}
        </Button>
      </main>
    </div>
  )
}
