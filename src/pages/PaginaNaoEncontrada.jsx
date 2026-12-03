import { Link } from 'react-router-dom'

function PaginaNaoEncontrada() {
  return (
    <section className="py-10 text-center">
      <h1 className="text-2xl font-bold">Página não encontrada</h1>
      <Link
        to="/"
        className="mt-4 inline-block rounded text-blue-700 dark:text-blue-400 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        Voltar para a Home
      </Link>
    </section>
  )
}

export default PaginaNaoEncontrada
