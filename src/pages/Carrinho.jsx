import { Link } from 'react-router-dom'
import { useCarrinho } from '../hooks/useCarrinho'
import { formatarPreco } from '../utils/formatarPreco'
import { trocarImagem } from '../utils/trocarImagem'

const classesBotaoQuantidade =
  'h-9 w-9 rounded border border-gray-300 text-lg font-bold hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-40'

function Carrinho() {
  const {
    itens,
    valorTotal,
    aumentarQuantidade,
    diminuirQuantidade,
    removerDoCarrinho,
    limparCarrinho,
  } = useCarrinho()

  if (itens.length === 0) {
    return (
      <section className="py-10 text-center">
        <p className="text-gray-700">Seu carrinho está vazio.</p>
        <Link
          to="/"
          className="mt-3 inline-block rounded text-blue-700 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Voltar para a Home
        </Link>
      </section>
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Carrinho</h1>

      <ul className="flex flex-col gap-3">
        {itens.map((item) => {
          const estoqueMaximo = item.quantidade >= item.estoque

          return (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <img
                src={item.imagem}
                alt={item.nome}
                onError={trocarImagem}
                className="h-20 w-20 rounded object-cover"
              />

              <div className="min-w-0 flex-1">
                <h2 className="break-words font-semibold">{item.nome}</h2>
                <p className="text-sm text-gray-700">
                  Preço unitário: {formatarPreco(item.preco)}
                </p>
                <p className="text-sm text-gray-700">
                  Estoque máximo: {item.estoque}
                </p>
                <p className="font-medium">
                  Subtotal: {formatarPreco(item.preco * item.quantidade)}
                </p>
                {estoqueMaximo && (
                  <p role="alert" className="text-sm font-semibold text-red-700">
                    Estoque máximo atingido
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => diminuirQuantidade(item.id)}
                  disabled={item.quantidade === 1}
                  aria-label={`Diminuir quantidade de ${item.nome}`}
                  className={classesBotaoQuantidade}
                >
                  -
                </button>
                <span className="w-8 text-center font-semibold">
                  <span className="sr-only">Quantidade: </span>
                  {item.quantidade}
                </span>
                <button
                  type="button"
                  onClick={() => aumentarQuantidade(item.id)}
                  disabled={estoqueMaximo}
                  aria-label={`Aumentar quantidade de ${item.nome}`}
                  className={classesBotaoQuantidade}
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removerDoCarrinho(item.id)}
                  aria-label={`Remover ${item.nome} do carrinho`}
                  className="rounded border border-red-600 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  Remover
                </button>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="mt-6 flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xl font-bold">Total: {formatarPreco(valorTotal)}</p>
        <button
          type="button"
          onClick={limparCarrinho}
          className="rounded border border-gray-400 px-4 py-2 font-medium hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Limpar carrinho
        </button>
      </div>
    </section>
  )
}

export default Carrinho
