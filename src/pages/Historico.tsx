import { Navigate } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { TelaHistorico } from '../screens/TelaHistorico'
import { useAuth } from '../state/useAuth'

export function Historico() {
  useDocumentTitle('Suas análises · Fitcheck')
  const { usuario } = useAuth()
  // O histórico é da conta: sem login, vai para a tela de entrar.
  if (!usuario) return <Navigate to="/login" replace />
  return <TelaHistorico className="min-h-dvh" />
}
