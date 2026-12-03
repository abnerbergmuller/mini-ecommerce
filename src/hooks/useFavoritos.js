import { useContext } from 'react'
import { FavoritosContext } from '../context/FavoritosContext'

// atalho para acessar os favoritos em qualquer componente
export function useFavoritos() {
  return useContext(FavoritosContext)
}
