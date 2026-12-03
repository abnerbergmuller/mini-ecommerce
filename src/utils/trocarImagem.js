// usada no onError das imagens: mostra a imagem substituta
export function trocarImagem(evento) {
  const imagem = evento.currentTarget
  // anula o onerror para não entrar em loop se a substituta também falhar
  imagem.onerror = null
  if (!imagem.src.endsWith('/sem-imagem.svg')) {
    imagem.src = '/sem-imagem.svg'
  }
}
