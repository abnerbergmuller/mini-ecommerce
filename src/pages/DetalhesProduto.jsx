import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { buscarProdutoPorId } from '../services/produtosService'
import { formatarPreco } from '../utils/formatarPreco'
import { trocarImagem } from '../utils/trocarImagem'
import Carregando from '../components/Carregando'
import MensagemErro from '../components/MensagemErro'

function DetalhesProduto() {
  const { id } = useParams()
  const [produto, setProduto] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true

    async function carregarProduto() {
      setCarregando(true)
      setErro(null)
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
        <p className="text-gray-700">Produto não encontrado.</p>
        <Link
          to="/"
          className="mt-3 inline-block rounded text-blue-700 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Voltar para a Home
        </Link>
      </section>
    )
  }

  const esgotado = produto.estoque === 0

  return (
    <section className="grid gap-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-2 md:p-6">
      <img
        src={produto.imagem}
        alt={produto.nome}
        onError={trocarImagem}
        className="aspect-[4/3] w-full rounded object-cover"
      />

      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold">{produto.nome}</h1>
        <p className="text-gray-700">{produto.descricao}</p>
        <p className="text-2xl font-bold text-blue-700">
          {formatarPreco(produto.preco)}
        </p>
        <p className="text-sm text-gray-700">
          Estoque disponível: {produto.estoque}
        </p>
        {produto.categoria && (
          <p className="text-sm text-gray-700">
            Categoria: {produto.categoria}
          </p>
        )}

        {esgotado && (
          <p className="font-semibold text-red-700">Produto esgotado</p>
        )}

        <div>
          <button
            type="button"
            disabled={esgotado}
            className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </section>
  )
}

export default DetalhesProduto
