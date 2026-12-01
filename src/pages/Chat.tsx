import { Navigate, useParams } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { TelaChat } from '../screens/TelaChat'
import { useAnaliseSalva } from '../state/useAnaliseSalva'

/** /chat edita a análise atual; /chat/:id, a de uma análise do histórico. */
export function Chat() {
  useDocumentTitle('Editar currículo · Fitcheck')
  const { id } = useParams()
  const analise = useAnaliseSalva(id)

  if (id && !analise) return <Navigate to="/historico" replace />
  return <TelaChat key={id} vaga={analise} className="h-dvh" />
}
