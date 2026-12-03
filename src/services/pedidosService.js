import { fazerRequisicao } from './api'

export async function criarPedido(pedido) {
  const resposta = await fazerRequisicao('/pedidos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pedido),
  })
  if (!resposta.ok) {
    throw new Error('Não foi possível criar o pedido.')
  }
  return await resposta.json()
}

// retorna null quando o pedido não existe (404)
export async function buscarPedidoPorId(id) {
  const resposta = await fazerRequisicao(`/pedidos/${id}`)
  if (resposta.status === 404) {
    return null
  }
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar o pedido.')
  }
  return await resposta.json()
}
