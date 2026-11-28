import { createBrowserRouter, Navigate, Outlet, ScrollRestoration } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Analise } from './pages/Analise'
import { Analisando } from './pages/Analisando'
import { EmBreve } from './pages/EmBreve'
import { Home } from './pages/Home'
import { VagaProvider } from './state/VagaProvider'

function Layout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/analisando', element: <Analisando /> },
      { path: '/analise', element: <Analise /> },
      {
        path: '/chat',
        element: (
          <EmBreve
            titulo="Edite o currículo conversando"
            descricao="Estamos construindo o chat. Logo você vai poder pedir mudanças e ver o currículo mudar ao lado."
            voltar={{ label: 'Voltar para a análise', to: '/analise' }}
          />
        ),
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export default function App() {
  return (
    <VagaProvider>
      <RouterProvider router={router} />
    </VagaProvider>
  )
}
