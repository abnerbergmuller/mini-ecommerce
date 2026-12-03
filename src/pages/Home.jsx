import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { buscarProdutos, excluirProduto } from '../services/produtosService'
import Carregando from '../components/Carregando'
import MensagemErro from '../components/MensagemErro'
import ProdutoCard from '../components/ProdutoCard'
import { useCarrinho } from '../hooks/useCarrinho'
import { useFavoritos } from '../hooks/useFavoritos'

function Home() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)
  const [erroExclusao, setErroExclusao] = useState(null)
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('')
  const [ordem, setOrdem] = useState('padrao')
  const { removerDoCarrinho } = useCarrinho()
  const { removerFavorito } = useFavoritos()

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

  async function excluir(produto) {
    const confirmou = window.confirm(
      `Deseja realmente excluir o produto "${produto.nome}"?`
    )
    if (!confirmou) {
      return
    }

    setErroExclusao(null)
    try {
      await excluirProduto(produto.id)
      // só remove da tela depois que a API confirmou a exclusão
      setProdutos(
        produtos.filter((item) => String(item.id) !== String(produto.id))
      )
      removerDoCarrinho(produto.id)
      removerFavorito(produto.id)
    } catch (e) {
      setErroExclusao(e.message)
    }
  }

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
        <p className="text-gray-700 dark:text-gray-300">Nenhum produto cadastrado.</p>
        <Link
          to="/cadastro"
          className="mt-3 inline-block rounded text-blue-700 dark:text-blue-400 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Novo produto
        </Link>
      </section>
    )
  }

  // categorias tiradas dos produtos carregados, sem repetir
  const categorias = []
  for (const produto of produtos) {
    if (produto.categoria && !categorias.includes(produto.categoria)) {
      categorias.push(produto.categoria)
    }
  }

  // lista filtrada calculada a cada render, sem nova requisição
  const textoBusca = busca.trim().toLowerCase()
  let produtosFiltrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(textoBusca)
  )
  if (categoria !== '') {
    produtosFiltrados = produtosFiltrados.filter(
      (produto) => produto.categoria === categoria
    )
  }
  // copia o array antes de ordenar para não alterar o original
  if (ordem === 'menor') {
    produtosFiltrados = [...produtosFiltrados].sort((a, b) => a.preco - b.preco)
  } else if (ordem === 'maior') {
    produtosFiltrados = [...produtosFiltrados].sort((a, b) => b.preco - a.preco)
  }

  const classesLabel = 'mb-1 block text-sm font-medium'
  const classesControle =
    'w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Produtos</h1>

      <div className="mb-6 grid grid-cols-1 gap-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm sm:grid-cols-3">
        <div>
          <label htmlFor="busca" className={classesLabel}>
            Buscar por nome
          </label>
          <input
            id="busca"
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className={classesControle}
          />
        </div>
        <div>
          <label htmlFor="categoria" className={classesLabel}>
            Categoria
          </label>
          <select
            id="categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className={classesControle}
          >
            <option value="">Todas</option>
            {categorias.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ordem" className={classesLabel}>
            Ordenar por preço
          </label>
          <select
            id="ordem"
            value={ordem}
            onChange={(e) => setOrdem(e.target.value)}
            className={classesControle}
          >
            <option value="padrao">Padrão</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
          </select>
        </div>
      </div>

      {erroExclusao && <MensagemErro mensagem={erroExclusao} />}

      {produtosFiltrados.length === 0 ? (
        <p className="py-10 text-center text-gray-700 dark:text-gray-300">
          Nenhum produto encontrado com os filtros selecionados.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {produtosFiltrados.map((produto) => (
            <ProdutoCard key={produto.id} produto={produto} onExcluir={excluir} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Home
