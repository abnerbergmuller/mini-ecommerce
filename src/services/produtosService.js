import { fazerRequisicao } from './api'

export async function buscarProdutos() {
  const resposta = await fazerRequisicao('/produtos')
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar os produtos.')
  }
  return await resposta.json()
}

// retorna null quando o produto não existe (404)
export async function buscarProdutoPorId(id) {
  const resposta = await fazerRequisicao(`/produtos/${id}`)
  if (resposta.status === 404) {
    return null
  }
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar o produto.')
  }
  return await resposta.json()
}

export async function cadastrarProduto(produto) {
  const resposta = await fazerRequisicao('/produtos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  })
  if (!resposta.ok) {
    throw new Error('Não foi possível cadastrar o produto.')
  }
  return await resposta.json()
}

export async function excluirProduto(id) {
  const resposta = await fazerRequisicao(`/produtos/${id}`, {
    method: 'DELETE',
  })
  if (!resposta.ok) {
    throw new Error('Não foi possível excluir o produto.')
  }
}

export async function atualizarEstoque(id, estoque) {
  const resposta = await fazerRequisicao(`/produtos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estoque }),
  })
  if (!resposta.ok) {
    throw new Error('Não foi possível atualizar o estoque do produto.')
  }
  return await resposta.json()
}
