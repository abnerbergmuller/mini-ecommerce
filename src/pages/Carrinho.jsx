import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCarrinho } from '../hooks/useCarrinho'
import { buscarProdutoPorId, atualizarEstoque } from '../services/produtosService'
import { criarPedido } from '../services/pedidosService'
import { formatarPreco } from '../utils/formatarPreco'
import { trocarImagem } from '../utils/trocarImagem'
import MensagemErro from '../components/MensagemErro'

const classesBotaoQuantidade =
  'h-9 w-9 rounded border border-gray-300 dark:border-gray-600 text-lg font-bold hover:bg-gray-100 dark:hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-40'

function Carrinho() {
  const {
    itens,
    valorTotal,
    aumentarQuantidade,
    diminuirQuantidade,
    removerDoCarrinho,
    limparCarrinho,
  } = useCarrinho()
  const navigate = useNavigate()
  const [finalizando, setFinalizando] = useState(false)
  const [erroCompra, setErroCompra] = useState(null)

  async function finalizarCompra() {
    setFinalizando(true)
    setErroCompra(null)
    try {
      // 1. confere na API se o estoque atual ainda é suficiente
      const produtosAtuais = []
      for (const item of itens) {
        const produto = await buscarProdutoPorId(item.id)
        if (!produto) {
          setErroCompra(`O produto "${item.nome}" não está mais disponível.`)
          return
        }
        if (produto.estoque < item.quantidade) {
          setErroCompra(
            `Estoque insuficiente para o produto "${item.nome}". Disponível: ${produto.estoque}.`
          )
          return
        }
        produtosAtuais.push(produto)
      }

      // 2. cria o pedido
      const pedido = await criarPedido({
        itens: itens.map((item) => ({
          produtoId: item.id,
          nome: item.nome,
          preco: item.preco,
          quantidade: item.quantidade,
        })),
        total: valorTotal,
        data: new Date().toISOString(),
      })

      // 3. baixa o estoque de cada produto
      for (let i = 0; i < itens.length; i++) {
        const novoEstoque = produtosAtuais[i].estoque - itens[i].quantidade
        await atualizarEstoque(itens[i].id, novoEstoque)
      }

      // 4 e 5. limpa o carrinho e mostra o pedido criado
      limparCarrinho()
      navigate(`/pedido/${pedido.id}`)
    } catch (e) {
      // em caso de falha o carrinho não é limpo
      setErroCompra(e.message)
    } finally {
      setFinalizando(false)
    }
  }

  if (itens.length === 0) {
    return (
      <section className="py-10 text-center">
        <p className="text-gray-700 dark:text-gray-300">Seu carrinho está vazio.</p>
        <Link
          to="/"
          className="mt-3 inline-block rounded text-blue-700 dark:text-blue-400 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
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
              className="flex flex-col gap-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <img
                src={item.imagem}
                alt={item.nome}
                onError={trocarImagem}
                className="h-20 w-20 rounded object-cover"
              />

              <div className="min-w-0 flex-1">
                <h2 className="break-words font-semibold">{item.nome}</h2>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Preço unitário: {formatarPreco(item.preco)}
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Estoque máximo: {item.estoque}
                </p>
                <p className="font-medium">
                  Subtotal: {formatarPreco(item.preco * item.quantidade)}
                </p>
                {estoqueMaximo && (
                  <p role="alert" className="text-sm font-semibold text-red-700 dark:text-red-400">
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
                  className="rounded border border-red-600 px-3 py-2 text-sm font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  Remover
                </button>
              </div>
            </li>
          )
        })}
      </ul>

      {erroCompra && <MensagemErro mensagem={erroCompra} />}

      <div className="mt-6 flex flex-col gap-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xl font-bold">Total: {formatarPreco(valorTotal)}</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={limparCarrinho}
            className="rounded border border-gray-400 dark:border-gray-500 px-4 py-2 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Limpar carrinho
          </button>
          <button
            type="button"
            onClick={finalizarCompra}
            disabled={finalizando}
            className="rounded bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {finalizando ? 'Finalizando...' : 'Finalizar compra'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Carrinho
