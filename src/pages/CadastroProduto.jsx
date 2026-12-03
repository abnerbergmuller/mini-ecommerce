import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { cadastrarProduto } from '../services/produtosService'
import MensagemErro from '../components/MensagemErro'

const classesLabel = 'mb-1 block font-medium'

// campo com erro recebe borda vermelha
function classesCampo(temErro) {
  const base =
    'w-full rounded border bg-white dark:bg-gray-900 px-3 py-2 focus-visible:outline-none focus-visible:ring-2'
  if (temErro) {
    return base + ' border-red-600 focus-visible:ring-red-500'
  }
  return base + ' border-gray-300 dark:border-gray-600 focus-visible:ring-blue-500'
}

function TextoErro({ id, mensagem }) {
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">
      {mensagem}
    </p>
  )
}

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
  const [erros, setErros] = useState({})
  const [salvando, setSalvando] = useState(false)
  const [erroEnvio, setErroEnvio] = useState(null)

  // um ref por campo validado, para mover o foco
  const nomeRef = useRef(null)
  const descricaoRef = useRef(null)
  const precoRef = useRef(null)
  const imagemRef = useRef(null)
  const estoqueRef = useRef(null)

  function alterarCampo(evento) {
    const { name, value } = evento.target
    setProduto({ ...produto, [name]: value })
  }

  function validar() {
    const novosErros = {}

    const nome = produto.nome.trim()
    if (nome === '') {
      novosErros.nome = 'Informe o nome do produto.'
    } else if (nome.length < 3) {
      novosErros.nome = 'O nome deve ter pelo menos 3 caracteres.'
    }

    if (produto.descricao.trim() === '') {
      novosErros.descricao = 'Informe a descrição do produto.'
    }

    const preco = Number(produto.preco)
    if (produto.preco === '' || Number.isNaN(preco) || preco <= 0) {
      novosErros.preco = 'Informe um preço válido e maior que zero.'
    }

    const imagem = produto.imagem.trim()
    if (imagem === '') {
      novosErros.imagem = 'Informe a URL da imagem.'
    } else if (!imagem.startsWith('http://') && !imagem.startsWith('https://')) {
      novosErros.imagem = 'A URL deve começar com http:// ou https://.'
    }

    const estoque = Number(produto.estoque)
    if (produto.estoque === '') {
      novosErros.estoque = 'Informe o estoque.'
    } else if (!Number.isInteger(estoque) || estoque < 0) {
      novosErros.estoque =
        'O estoque deve ser um número inteiro maior ou igual a zero.'
    }

    return novosErros
  }

  // coloca o foco no primeiro campo inválido, na ordem do formulário
  function focarPrimeiroErro(novosErros) {
    if (novosErros.nome) {
      nomeRef.current.focus()
    } else if (novosErros.descricao) {
      descricaoRef.current.focus()
    } else if (novosErros.preco) {
      precoRef.current.focus()
    } else if (novosErros.imagem) {
      imagemRef.current.focus()
    } else if (novosErros.estoque) {
      estoqueRef.current.focus()
    }
  }

  async function enviar(evento) {
    evento.preventDefault()

    const novosErros = validar()
    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) {
      focarPrimeiroErro(novosErros)
      return
    }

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
        className="flex flex-col gap-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm sm:p-6"
      >
        <div>
          <label htmlFor="nome" className={classesLabel}>
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            ref={nomeRef}
            value={produto.nome}
            onChange={alterarCampo}
            aria-invalid={erros.nome ? 'true' : undefined}
            aria-describedby={erros.nome ? 'erro-nome' : undefined}
            className={classesCampo(erros.nome)}
          />
          {erros.nome && <TextoErro id="erro-nome" mensagem={erros.nome} />}
        </div>

        <div>
          <label htmlFor="descricao" className={classesLabel}>
            Descrição
          </label>
          <textarea
            id="descricao"
            name="descricao"
            rows="3"
            ref={descricaoRef}
            value={produto.descricao}
            onChange={alterarCampo}
            aria-invalid={erros.descricao ? 'true' : undefined}
            aria-describedby={erros.descricao ? 'erro-descricao' : undefined}
            className={classesCampo(erros.descricao)}
          />
          {erros.descricao && (
            <TextoErro id="erro-descricao" mensagem={erros.descricao} />
          )}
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
            ref={precoRef}
            value={produto.preco}
            onChange={alterarCampo}
            aria-invalid={erros.preco ? 'true' : undefined}
            aria-describedby={erros.preco ? 'erro-preco' : undefined}
            className={classesCampo(erros.preco)}
          />
          {erros.preco && <TextoErro id="erro-preco" mensagem={erros.preco} />}
        </div>

        <div>
          <label htmlFor="imagem" className={classesLabel}>
            URL da imagem
          </label>
          <input
            id="imagem"
            name="imagem"
            type="text"
            ref={imagemRef}
            value={produto.imagem}
            onChange={alterarCampo}
            aria-invalid={erros.imagem ? 'true' : undefined}
            aria-describedby={erros.imagem ? 'erro-imagem' : undefined}
            className={classesCampo(erros.imagem)}
          />
          {erros.imagem && (
            <TextoErro id="erro-imagem" mensagem={erros.imagem} />
          )}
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
            ref={estoqueRef}
            value={produto.estoque}
            onChange={alterarCampo}
            aria-invalid={erros.estoque ? 'true' : undefined}
            aria-describedby={erros.estoque ? 'erro-estoque' : undefined}
            className={classesCampo(erros.estoque)}
          />
          {erros.estoque && (
            <TextoErro id="erro-estoque" mensagem={erros.estoque} />
          )}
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
            className={classesCampo(false)}
          />
        </div>

        {erroEnvio && <MensagemErro mensagem={erroEnvio} />}

        <div>
          <button
            type="submit"
            disabled={salvando}
            className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {salvando ? 'Salvando...' : 'Cadastrar produto'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default CadastroProduto
