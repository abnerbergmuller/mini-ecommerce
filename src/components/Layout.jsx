import { Outlet } from 'react-router-dom'
import Cabecalho from './Cabecalho'

// estrutura comum: o cabeçalho aparece em todas as páginas
function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Cabecalho />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
