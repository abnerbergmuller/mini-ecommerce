import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { buscarProdutos } from '../services/produtosService'
import Carregando from '../components/Carregando'
import MensagemErro from '../components/MensagemErro'
import ProdutoCard from '../components/ProdutoCard'

function Home() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    // evita atualizar o estado se o usuário sair da página antes da resposta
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

  if (produtos.length === 0) {
    return (
      <section className="py-10 text-center">
        <p className="text-gray-700">Nenhum produto cadastrado.</p>
        <Link
          to="/cadastro"
          className="mt-3 inline-block rounded text-blue-700 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Novo produto
        </Link>
      </section>
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Produtos</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {produtos.map((produto) => (
          <ProdutoCard key={produto.id} produto={produto} />
        ))}
      </div>
    </section>
  )
}

export default Home
