import { useCallback } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { TelaAnalisando } from '../screens/TelaAnalisando'
import { useVaga } from '../state/useVaga'

export function Analisando() {
  const { vaga } = useVaga()
  useDocumentTitle('Analisando seu currículo · Fitcheck')
  const navigate = useNavigate()
  const abrirResultado = useCallback(() => navigate('/analise', { replace: true }), [navigate])

  // Sem a vaga não há o que analisar: volta para a Home.
  if (!vaga.trim()) return <Navigate to="/" replace />

  return <TelaAnalisando onConcluir={abrirResultado} className="min-h-dvh" />
}
