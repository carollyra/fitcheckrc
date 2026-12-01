import { Navigate, useLocation, useParams } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { TelaChat } from '../screens/TelaChat'
import type { EstadoNavegacao } from '../state/navegacao'
import { useAnaliseSalva } from '../state/useAnaliseSalva'

/** /chat edita a análise atual; /chat/:id, a de uma análise do histórico. */
export function Chat() {
  useDocumentTitle('Editar currículo · Fitcheck')
  const { id } = useParams()
  const location = useLocation()
  const analise = useAnaliseSalva(id)
  const novaConversa = !id && Boolean((location.state as EstadoNavegacao)?.novaConversa)

  if (id && !analise) return <Navigate to="/historico" replace />
  // Cada "Nova análise" remonta a tela, para começar sem as mensagens anteriores.
  return (
    <TelaChat
      key={novaConversa ? `nova-${location.key}` : id}
      vaga={analise}
      novaConversa={novaConversa}
      className="h-dvh"
    />
  )
}
