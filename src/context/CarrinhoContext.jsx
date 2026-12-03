import { createContext, useState, useEffect } from 'react'
import { buscarProdutos } from '../services/produtosService'

export const CarrinhoContext = createContext()

// lê o carrinho salvo no navegador: [{ id, quantidade }]
function lerCarrinhoSalvo() {
  try {
    const salvo = JSON.parse(localStorage.getItem('carrinho'))
    if (Array.isArray(salvo)) {
      return salvo
    }
  } catch {
    // conteúdo inválido no localStorage: ignora
  }
  return []
}

export function CarrinhoProvider({ children }) {
  // cada item: { id, nome, preco, imagem, estoque, quantidade }
  const [itens, setItens] = useState([])
  // só salva no localStorage depois de revalidar o carrinho salvo
  const [carrinhoCarregado, setCarrinhoCarregado] = useState(false)

  // ao iniciar: reconstrói o carrinho salvo com os dados atuais da API
  useEffect(() => {
    let ativo = true

    async function revalidarCarrinho() {
      const salvo = lerCarrinhoSalvo()
      if (salvo.length === 0) {
        setCarrinhoCarregado(true)
        return
      }

      try {
        const produtos = await buscarProdutos()
        const itensValidos = []

        for (const itemSalvo of salvo) {
          const produto = produtos.find(
            (p) => String(p.id) === String(itemSalvo.id)
          )
          // descarta produto excluído ou esgotado
          if (!produto || produto.estoque <= 0) {
            continue
          }
          itensValidos.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            estoque: produto.estoque,
            // limita a quantidade ao estoque atual
            quantidade: Math.min(itemSalvo.quantidade, produto.estoque),
          })
        }

        if (ativo) {
          setItens(itensValidos)
          setCarrinhoCarregado(true)
        }
      } catch {
        // API fora do ar: não marca como carregado,
        // assim o carrinho salvo não é apagado
      }
    }

    revalidarCarrinho()

    return () => {
      ativo = false
    }
  }, [])

  // salva apenas id e quantidade sempre que o carrinho muda
  useEffect(() => {
    if (!carrinhoCarregado) {
      return
    }
    const paraSalvar = itens.map((item) => ({
      id: item.id,
      quantidade: item.quantidade,
    }))
    localStorage.setItem('carrinho', JSON.stringify(paraSalvar))
  }, [itens, carrinhoCarregado])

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
