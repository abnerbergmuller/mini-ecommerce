// endereço da API (JSON Server) definido em um único lugar
export const API_URL = 'http://localhost:3000'

// faz o fetch e troca o erro de rede (API desligada) por uma mensagem clara
export async function fazerRequisicao(caminho, opcoes) {
  try {
    return await fetch(API_URL + caminho, opcoes)
  } catch {
    throw new Error(
      'Não foi possível conectar à API. Verifique se o JSON Server está rodando (npm run server).'
    )
  }
}
