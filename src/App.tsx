import { createBrowserRouter, Navigate, Outlet, ScrollRestoration } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Landing } from './landing/Landing'
import { AuthProvider } from './state/AuthProvider'
import { LimiteProvider } from './state/LimiteProvider'
import { VagaProvider } from './state/VagaProvider'

function Layout() {
  // `@container`: as telas respondem à largura do container (no carrossel, à tela reduzida).
  return (
    <div className="@container">
      <ScrollRestoration />
      <Outlet />
    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    // Enquanto uma tela carregada sob demanda chega no primeiro acesso.
    hydrateFallbackElement: <div className="min-h-dvh bg-ds-bg" />,
    children: [
      { path: '/', element: <Landing /> },
      // As telas do app carregam sob demanda.
      { path: '/analisando', lazy: async () => ({ Component: (await import('./pages/Analisando')).Analisando }) },
      { path: '/analise/:id?', lazy: async () => ({ Component: (await import('./pages/Analise')).Analise }) },
      { path: '/chat/:id?', lazy: async () => ({ Component: (await import('./pages/Chat')).Chat }) },
      { path: '/login', lazy: async () => ({ Component: (await import('./pages/Login')).Login }) },
      { path: '/conta', lazy: async () => ({ Component: (await import('./pages/Conta')).Conta }) },
      { path: '/historico', lazy: async () => ({ Component: (await import('./pages/Historico')).Historico }) },
      {
        path: '/design-system/:slug?',
        lazy: async () => ({ Component: (await import('./ds/docs/DesignSystem')).DesignSystem }),
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export default function App() {
  return (
    <AuthProvider>
      <VagaProvider>
        <LimiteProvider>
          <RouterProvider router={router} />
        </LimiteProvider>
      </VagaProvider>
    </AuthProvider>
  )
}
