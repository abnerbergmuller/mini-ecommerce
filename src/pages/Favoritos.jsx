import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { buscarProdutos } from '../services/produtosService'
import { useFavoritos } from '../hooks/useFavoritos'
import Carregando from '../components/Carregando'
import MensagemErro from '../components/MensagemErro'
import ProdutoCard from '../components/ProdutoCard'

function Favoritos() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)
  const { ehFavorito } = useFavoritos()

  useEffect(() => {
    let ativo = true

    async function carregarProdutos() {
      setCarregando(true)
      setErro(null)
      try {
        const dados = await buscarProdutos()
        if (ativo) {
          setProdutos(dados)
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

    carregarProdutos()

    return () => {
      ativo = false
    }
  }, [tentativa])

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

  // mostra só os produtos que estão nos favoritos
  const produtosFavoritos = produtos.filter((produto) => ehFavorito(produto.id))

  if (produtosFavoritos.length === 0) {
    return (
      <section className="py-10 text-center">
        <p className="text-gray-700 dark:text-gray-300">Você ainda não tem favoritos.</p>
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
      <h1 className="mb-4 text-2xl font-bold">Favoritos</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {produtosFavoritos.map((produto) => (
          <ProdutoCard key={produto.id} produto={produto} />
        ))}
      </div>
    </section>
  )
}

export default Favoritos
