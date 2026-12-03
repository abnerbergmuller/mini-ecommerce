import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { buscarProdutoPorId } from '../services/produtosService'
import { formatarPreco } from '../utils/formatarPreco'
import { trocarImagem } from '../utils/trocarImagem'
import { useCarrinho } from '../hooks/useCarrinho'
import Carregando from '../components/Carregando'
import MensagemErro from '../components/MensagemErro'
import BotaoFavorito from '../components/BotaoFavorito'

function DetalhesProduto() {
  const { id } = useParams()
  const [produto, setProduto] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)
  const [adicionado, setAdicionado] = useState(false)
  const { adicionarAoCarrinho, obterQuantidade } = useCarrinho()

  useEffect(() => {
    let ativo = true

    async function carregarProduto() {
      setCarregando(true)
      setErro(null)
      setAdicionado(false)
      try {
        // retorna null quando o produto não existe
        const dados = await buscarProdutoPorId(id)
        if (ativo) {
          setProduto(dados)
        }
      } catch (e) {
        if (ativo) {
          setErro(e.message)
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    carregarProduto()

    return () => {
      ativo = false
    }
  }, [id, tentativa])

  if (carregando) {
    return <Carregando />
  }

  if (erro) {
    return (
      <MensagemErro
        mensagem={erro}
        onTentarNovamente={() => setTentativa(tentativa + 1)}
      />
    )
  }

  if (!produto) {
    return (
      <section className="py-10 text-center">
        <p className="text-gray-700 dark:text-gray-300">Produto não encontrado.</p>
        <Link
          to="/"
          className="mt-3 inline-block rounded text-blue-700 dark:text-blue-400 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Voltar para a Home
        </Link>
      </section>
    )
  }

  const esgotado = produto.estoque === 0
  // regra de estoque: não deixa adicionar mais do que o estoque disponível
  const estoqueMaximo = !esgotado && obterQuantidade(produto.id) >= produto.estoque

  function adicionar() {
    adicionarAoCarrinho(produto)
    setAdicionado(true)
  }

  return (
    <section className="grid gap-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm md:grid-cols-2 md:p-6">
      <img
        src={produto.imagem}
        alt={produto.nome}
        onError={trocarImagem}
        className="aspect-[4/3] w-full rounded object-cover"
      />

      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h1 className="min-w-0 break-words text-2xl font-bold">
            {produto.nome}
          </h1>
          <BotaoFavorito produtoId={produto.id} />
        </div>
        <p className="break-words text-gray-700 dark:text-gray-300">{produto.descricao}</p>
        <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">
          {formatarPreco(produto.preco)}
        </p>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          Estoque disponível: {produto.estoque}
        </p>
        {produto.categoria && (
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Categoria: {produto.categoria}
          </p>
        )}

        {esgotado && (
          <p className="font-semibold text-red-700 dark:text-red-400">Produto esgotado</p>
        )}

        {estoqueMaximo && (
          <p role="alert" className="font-semibold text-red-700 dark:text-red-400">
            Estoque máximo atingido
          </p>
        )}

        <div>
          <button
            type="button"
            onClick={adicionar}
            disabled={esgotado || estoqueMaximo}
            className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Adicionar ao carrinho
          </button>
        </div>

        {adicionado && (
          <p role="status" className="rounded bg-green-50 dark:bg-green-900/30 p-3 text-green-800 dark:text-green-300">
            Produto adicionado ao carrinho.{' '}
            <Link
              to="/carrinho"
              className="rounded font-medium underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
            >
              Ver carrinho
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}

export default DetalhesProduto
