import { useContext } from 'react'
import { CarrinhoContext } from '../context/CarrinhoContext'

// atalho para acessar o carrinho em qualquer componente
export function useCarrinho() {
  return useContext(CarrinhoContext)
}
