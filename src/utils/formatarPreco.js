// formata um número em reais, por exemplo 10.5 -> "R$ 10,50"
export function formatarPreco(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}
