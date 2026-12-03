import { useFavoritos } from '../hooks/useFavoritos'

// usado no card e na página de detalhes
function BotaoFavorito({ produtoId }) {
  const { alternarFavorito, ehFavorito } = useFavoritos()
  const favorito = ehFavorito(produtoId)

  return (
    <button
      type="button"
      onClick={() => alternarFavorito(produtoId)}
      aria-label={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      aria-pressed={favorito}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
    >
      {favorito ? '♥' : '♡'}
    </button>
  )
}

export default BotaoFavorito
