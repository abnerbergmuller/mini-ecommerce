import { createContext, useState, useEffect } from 'react'

export const FavoritosContext = createContext()

// lê os ids favoritos salvos no navegador
function lerFavoritosSalvos() {
  try {
    const salvo = JSON.parse(localStorage.getItem('favoritos'))
    if (Array.isArray(salvo)) {
      return salvo
    }
  } catch {
    // conteúdo inválido no localStorage: ignora
  }
  return []
}

export function FavoritosProvider({ children }) {
  // guarda apenas os ids dos produtos favoritos
  const [favoritos, setFavoritos] = useState(lerFavoritosSalvos)

  // salva no localStorage sempre que a lista muda
  useEffect(() => {
    localStorage.setItem('favoritos', JSON.stringify(favoritos))
  }, [favoritos])

  function ehFavorito(id) {
    return favoritos.some((item) => String(item) === String(id))
  }

  function removerFavorito(id) {
    setFavoritos(favoritos.filter((item) => String(item) !== String(id)))
  }

  function alternarFavorito(id) {
    if (ehFavorito(id)) {
      removerFavorito(id)
    } else {
      setFavoritos([...favoritos, id])
    }
  }

  return (
    <FavoritosContext.Provider
      value={{ favoritos, alternarFavorito, ehFavorito, removerFavorito }}
    >
      {children}
    </FavoritosContext.Provider>
  )
}
