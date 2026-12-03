import { Link, NavLink } from 'react-router-dom'
import { useCarrinho } from '../hooks/useCarrinho'
import { useTema } from '../hooks/useTema'

// classes do link: destaca a página atual
function classesLink({ isActive }) {
  const base =
    'rounded px-3 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
  if (isActive) {
    return base + ' bg-blue-600 text-white'
  }
  return base + ' text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
}

function Cabecalho() {
  // soma das quantidades de todos os itens do carrinho
  const { quantidadeTotal } = useCarrinho()
  const { tema, alternarTema } = useTema()

  return (
    <header className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link
          to="/"
          className="rounded text-xl font-bold text-blue-700 dark:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Mini E-commerce
        </Link>
        <nav aria-label="Menu principal" className="flex flex-wrap items-center gap-1">
          <NavLink to="/" end className={classesLink}>
            Home
          </NavLink>
          <NavLink to="/favoritos" className={classesLink}>
            Favoritos
          </NavLink>
          <NavLink to="/cadastro" className={classesLink}>
            Novo produto
          </NavLink>
          <NavLink to="/carrinho" className={classesLink}>
            Carrinho ({quantidadeTotal})
          </NavLink>
          <button
            type="button"
            onClick={alternarTema}
            className="rounded border border-gray-300 dark:border-gray-600 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {tema === 'claro' ? 'Tema escuro' : 'Tema claro'}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
