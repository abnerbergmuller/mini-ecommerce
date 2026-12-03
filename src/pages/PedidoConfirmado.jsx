import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { buscarPedidoPorId } from '../services/pedidosService'
import { formatarPreco } from '../utils/formatarPreco'
import Carregando from '../components/Carregando'
import MensagemErro from '../components/MensagemErro'

const classesLink =
  'mt-3 inline-block rounded text-blue-700 dark:text-blue-400 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'

function PedidoConfirmado() {
  const { id } = useParams()
  const [pedido, setPedido] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true

    async function carregarPedido() {
      setCarregando(true)
      setErro(null)
      try {
        // retorna null quando o pedido não existe
        const dados = await buscarPedidoPorId(id)
        if (ativo) {
          setPedido(dados)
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

    carregarPedido()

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

  if (!pedido) {
    return (
      <section className="py-10 text-center">
        <p className="text-gray-700 dark:text-gray-300">Pedido não encontrado.</p>
        <Link to="/" className={classesLink}>
          Voltar para a Home
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-2xl rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm sm:p-6">
      <h1 className="text-2xl font-bold text-green-700 dark:text-green-400">
        Pedido realizado com sucesso!
      </h1>
      <p className="mt-2 text-gray-700 dark:text-gray-300">Número do pedido: {pedido.id}</p>

      <ul className="mt-4 divide-y divide-gray-200 dark:divide-gray-700 border-y border-gray-200 dark:border-gray-700">
        {pedido.itens.map((item) => (
          <li
            key={item.produtoId}
            className="flex flex-wrap justify-between gap-2 py-3"
          >
            <span className="min-w-0 break-words">
              {item.quantidade} x {item.nome} ({formatarPreco(item.preco)})
            </span>
            <span className="font-medium">
              {formatarPreco(item.preco * item.quantidade)}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xl font-bold">
        Total: {formatarPreco(pedido.total)}
      </p>

      <Link to="/" className={classesLink}>
        Voltar para a Home
      </Link>
    </section>
  )
}

export default PedidoConfirmado
