import { useState, useEffect } from 'react'

// lê o tema salvo; o padrão é "claro"
function lerTemaSalvo() {
  if (localStorage.getItem('tema') === 'escuro') {
    return 'escuro'
  }
  return 'claro'
}

export function useTema() {
  const [tema, setTema] = useState(lerTemaSalvo)

  // aplica a classe "dark" no html e salva a escolha
  useEffect(() => {
    if (tema === 'escuro') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('tema', tema)
  }, [tema])

  function alternarTema() {
    setTema(tema === 'claro' ? 'escuro' : 'claro')
  }

  return { tema, alternarTema }
}
