import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cadastrarProduto } from '../services/produtosService'
import MensagemErro from '../components/MensagemErro'

const classesLabel = 'mb-1 block font-medium'
const classesCampo =
  'w-full rounded border border-gray-300 bg-white px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'

function CadastroProduto() {
  const navigate = useNavigate()
  const [produto, setProduto] = useState({
    nome: '',
    descricao: '',
    preco: '',
    imagem: '',
    estoque: '',
    categoria: '',
  })
  const [salvando, setSalvando] = useState(false)
  const [erroEnvio, setErroEnvio] = useState(null)

  function alterarCampo(evento) {
    const { name, value } = evento.target
    setProduto({ ...produto, [name]: value })
  }

  async function enviar(evento) {
    evento.preventDefault()

    setSalvando(true)
    setErroEnvio(null)
    try {
      await cadastrarProduto({
        nome: produto.nome.trim(),
        descricao: produto.descricao.trim(),
        preco: Number(produto.preco),
        imagem: produto.imagem.trim(),
        estoque: Number(produto.estoque),
        categoria: produto.categoria.trim(),
      })
      navigate('/')
    } catch (e) {
      // mantém o que foi digitado e mostra o erro
      setErroEnvio(e.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <section className="mx-auto max-w-xl">
      <h1 className="mb-4 text-2xl font-bold">Novo produto</h1>

      <form
        onSubmit={enviar}
        noValidate
        className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6"
      >
        <div>
          <label htmlFor="nome" className={classesLabel}>
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            value={produto.nome}
            onChange={alterarCampo}
            className={classesCampo}
          />
        </div>

        <div>
          <label htmlFor="descricao" className={classesLabel}>
            Descrição
          </label>
          <textarea
            id="descricao"
            name="descricao"
            rows="3"
            value={produto.descricao}
            onChange={alterarCampo}
            className={classesCampo}
          />
        </div>

        <div>
          <label htmlFor="preco" className={classesLabel}>
            Preço (R$)
          </label>
          <input
            id="preco"
            name="preco"
            type="number"
            step="0.01"
            value={produto.preco}
            onChange={alterarCampo}
            className={classesCampo}
          />
        </div>

        <div>
          <label htmlFor="imagem" className={classesLabel}>
            URL da imagem
          </label>
          <input
            id="imagem"
            name="imagem"
            type="text"
            value={produto.imagem}
            onChange={alterarCampo}
            className={classesCampo}
          />
        </div>

        <div>
          <label htmlFor="estoque" className={classesLabel}>
            Estoque
          </label>
          <input
            id="estoque"
            name="estoque"
            type="number"
            step="1"
            value={produto.estoque}
            onChange={alterarCampo}
            className={classesCampo}
          />
        </div>

        <div>
          <label htmlFor="categoria" className={classesLabel}>
            Categoria (opcional)
          </label>
          <input
            id="categoria"
            name="categoria"
            type="text"
            value={produto.categoria}
            onChange={alterarCampo}
            className={classesCampo}
          />
        </div>

        {erroEnvio && <MensagemErro mensagem={erroEnvio} />}

        <div>
          <button
            type="submit"
            disabled={salvando}
            className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {salvando ? 'Salvando...' : 'Cadastrar produto'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default CadastroProduto
