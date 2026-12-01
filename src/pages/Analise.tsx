import { Navigate, useParams } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { TelaAnalise } from '../screens/TelaAnalise'
import { useAnaliseSalva } from '../state/useAnaliseSalva'

/** /analise mostra a análise atual; /analise/:id, uma análise do histórico. */
export function Analise() {
  useDocumentTitle('Resultado da análise · Fitcheck')
  const { id } = useParams()
  const analise = useAnaliseSalva(id)

  if (id && !analise) return <Navigate to="/historico" replace />
  return <TelaAnalise key={id} analise={analise} className="min-h-dvh" />
}
