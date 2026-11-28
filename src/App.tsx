import { createBrowserRouter, Navigate, Outlet, ScrollRestoration } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Analise } from './pages/Analise'
import { Analisando } from './pages/Analisando'
import { Chat } from './pages/Chat'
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
      { path: '/chat', element: <Chat /> },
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
