import { Link } from 'react-router-dom'
import { formatarPreco } from '../utils/formatarPreco'
import { trocarImagem } from '../utils/trocarImagem'
import BotaoFavorito from './BotaoFavorito'

// o botão Excluir só aparece quando o componente pai passa onExcluir
function ProdutoCard({ produto, onExcluir }) {
  const esgotado = produto.estoque === 0

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
      <div className="relative">
        <img
          src={produto.imagem}
          alt={produto.nome}
          onError={trocarImagem}
          className="aspect-[4/3] w-full object-cover"
        />
        {esgotado && (
          <span className="absolute left-2 top-2 rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">
            Esgotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="min-w-0 break-words text-lg font-semibold">
            {produto.nome}
          </h2>
          <BotaoFavorito produtoId={produto.id} />
        </div>
        <p className="text-xl font-bold text-blue-700 dark:text-blue-400">
          {formatarPreco(produto.preco)}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Link
            to={`/produto/${produto.id}`}
            aria-label={`Ver detalhes de ${produto.nome}`}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800"
          >
            Ver detalhes
          </Link>
          {onExcluir && (
            <button
              type="button"
              onClick={() => onExcluir(produto)}
              aria-label={`Excluir ${produto.nome}`}
              className="rounded border border-red-600 px-4 py-2 text-sm font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800"
            >
              Excluir
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProdutoCard
