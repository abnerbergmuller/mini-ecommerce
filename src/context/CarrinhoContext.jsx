import { createContext, useState } from 'react'

export const CarrinhoContext = createContext()

export function CarrinhoProvider({ children }) {
  // cada item: { id, nome, preco, imagem, estoque, quantidade }
  const [itens, setItens] = useState([])

  function mesmoId(a, b) {
    // o id da API é número e o do useParams é texto
    return String(a) === String(b)
  }

  function obterQuantidade(id) {
    const item = itens.find((item) => mesmoId(item.id, id))
    if (item) {
      return item.quantidade
    }
    return 0
  }

  function adicionarAoCarrinho(produto) {
    // regra de estoque: não adiciona produto esgotado
    if (produto.estoque <= 0) {
      return
    }

    const itemExistente = itens.find((item) => mesmoId(item.id, produto.id))

    if (itemExistente) {
      // regra de estoque: a quantidade nunca passa do estoque
      if (itemExistente.quantidade >= produto.estoque) {
        return
      }
      setItens(
        itens.map((item) =>
          mesmoId(item.id, produto.id)
            ? { ...item, estoque: produto.estoque, quantidade: item.quantidade + 1 }
            : item
        )
      )
    } else {
      const novoItem = {
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        imagem: produto.imagem,
        estoque: produto.estoque,
        quantidade: 1,
      }
      setItens([...itens, novoItem])
    }
  }

  function aumentarQuantidade(id) {
    setItens(
      itens.map((item) =>
        mesmoId(item.id, id) && item.quantidade < item.estoque
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      )
    )
  }

  function diminuirQuantidade(id) {
    // a quantidade mínima é 1; para tirar o item usa-se o Remover
    setItens(
      itens.map((item) =>
        mesmoId(item.id, id) && item.quantidade > 1
          ? { ...item, quantidade: item.quantidade - 1 }
          : item
      )
    )
  }

  function removerDoCarrinho(id) {
    setItens(itens.filter((item) => !mesmoId(item.id, id)))
  }

  function limparCarrinho() {
    setItens([])
  }

  // valores calculados a cada render
  let quantidadeTotal = 0
  let valorTotal = 0
  for (const item of itens) {
    quantidadeTotal += item.quantidade
    valorTotal += item.preco * item.quantidade
  }

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        quantidadeTotal,
        valorTotal,
        adicionarAoCarrinho,
        aumentarQuantidade,
        diminuirQuantidade,
        removerDoCarrinho,
        limparCarrinho,
        obterQuantidade,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  )
}
