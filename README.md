# Mini E-commerce

Aplicações Frontend - ULBRA Torres - Aluno(a): Abner Bergmüller

## Descrição do projeto

Aplicação frontend em React que simula uma pequena loja virtual. É possível listar produtos, ver os detalhes de cada um, adicionar itens ao carrinho respeitando o estoque, alterar quantidades, cadastrar e excluir produtos. O carrinho é global, feito com Context API. Os dados vêm de uma API simulada com JSON Server, e a aplicação informa os estados de carregamento, erro, lista vazia e produto não encontrado.

Trabalho individual: conforme o enunciado, não inclui a tela de edição de produtos (/editar/:id) nem o gerenciamento de estoque.

## Tecnologias e versões

| Tecnologia | Versão |
| --- | --- |
| React | 19.3.1 |
| Vite | 8.4.1 |
| react-router-dom | 7.18.7 |
| TailwindCSS | 4.3.5 |
| JSON Server | 0.17.4 (versão fixada no package.json) |

## Como rodar

Pré-requisitos: Node.js e npm instalados.

```bash
git clone https://github.com/abnerbergmuller/mini-ecommerce.git
cd mini-ecommerce
npm install
```

Depois, em dois terminais separados:

```bash
# terminal 1: API em http://localhost:3000
npm run server

# terminal 2: aplicação em http://localhost:5173
npm run dev
```

## Estrutura de pastas e fluxo de navegação

```
db.json             dados da API (produtos e pedidos)
public/             arquivos estáticos (imagem substituta sem-imagem.svg)
src/
  components/       componentes reutilizáveis (cabeçalho, card, carregando, erro)
  pages/            uma página para cada rota
  context/          contextos globais do carrinho e dos favoritos
  hooks/            hooks próprios (useCarrinho, useFavoritos, useTema)
  services/         todas as chamadas à API com fetch
  utils/            funções auxiliares (formatação de preço, imagem substituta)
```

Rotas:

- `/` - Home: lista de produtos com busca, filtro, ordenação e exclusão.
- `/produto/:id` - Detalhes do produto e botão para adicionar ao carrinho.
- `/carrinho` - Itens do carrinho, quantidades, total e finalização da compra.
- `/cadastro` - Formulário de cadastro de produto.
- `/favoritos` - Produtos marcados como favoritos.
- `/pedido/:id` - Confirmação do pedido realizado.
- `*` - Página não encontrada.

O usuário começa na Home, abre os detalhes de um produto e o adiciona ao carrinho. No carrinho ele ajusta as quantidades e finaliza a compra, sendo levado para a página de confirmação do pedido.

## Context API

O carrinho foi criado em `src/context/CarrinhoContext.jsx` com `createContext` e um componente `CarrinhoProvider` que usa `useState`. O provider envolve a aplicação no `main.jsx`. Ele guarda a lista `itens`, em que cada item tem `id`, `nome`, `preco`, `imagem`, `estoque` e `quantidade`. A cada render são calculados `quantidadeTotal` (soma das quantidades) e `valorTotal` (soma de preço vezes quantidade).

As funções que manipulam o carrinho são `adicionarAoCarrinho`, `aumentarQuantidade`, `diminuirQuantidade`, `removerDoCarrinho`, `limparCarrinho` e `obterQuantidade`. Os componentes acessam o contexto pelo hook `useCarrinho`: Cabecalho (contador), Home (remove o produto excluído), DetalhesProduto (adicionar) e Carrinho.

```js
export function useCarrinho() {
  return useContext(CarrinhoContext)
}

// no componente
const { itens, valorTotal, aumentarQuantidade } = useCarrinho()
```

O carrinho é salvo no localStorage na chave `carrinho`, apenas com `id` e `quantidade`. Ao abrir a aplicação, os produtos são buscados na API e o carrinho é reconstruído: produtos excluídos ou esgotados são descartados e a quantidade é limitada ao estoque atual.

## Consumo da API

| Método | Endpoint | Uso |
| --- | --- | --- |
| GET | /produtos | Listagem na Home, Favoritos e revalidação do carrinho |
| GET | /produtos/:id | Detalhes do produto e conferência de estoque ao finalizar |
| POST | /produtos | Cadastro de produto |
| DELETE | /produtos/:id | Exclusão de produto |
| PATCH | /produtos/:id | Atualização do estoque após a compra |
| POST | /pedidos | Criação do pedido |
| GET | /pedidos/:id | Página de pedido confirmado |

Exemplos tirados de `src/services/produtosService.js`:

```js
// GET
const resposta = await fazerRequisicao('/produtos')

// POST
await fazerRequisicao('/produtos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(produto),
})

// DELETE
await fazerRequisicao(`/produtos/${id}`, { method: 'DELETE' })

// PATCH
await fazerRequisicao(`/produtos/${id}`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ estoque }),
})
```

O método PUT não é usado, porque a edição de produtos não faz parte do escopo individual.

Toda função dos services verifica `response.ok` e lança um erro com mensagem em português. Uma falha de rede vira a mensagem "Não foi possível conectar à API". Nas páginas, os estados `carregando` e `erro` controlam o que aparece na tela: o componente Carregando durante a requisição e o componente MensagemErro, com o botão "Tentar novamente", em caso de falha.

## Funcionalidades implementadas

- Listagem de produtos com selo "Esgotado" e imagem substituta.
- Estados de carregamento, erro, lista vazia e produto não encontrado.
- Detalhes do produto com estoque e categoria.
- Carrinho global com Context API, contador no cabeçalho e total geral.
- Aumentar, diminuir e remover itens do carrinho.
- Cadastro de produto com validação.
- Exclusão de produto com confirmação.
- Navegação com react-router-dom, layout comum e página 404.
- Layout responsivo e acessível por teclado.

Regra de estoque: um produto com estoque 0 não pode ser adicionado ao carrinho. A quantidade de um item nunca passa do estoque do produto. Quando o limite é atingido, o botão de adicionar fica desativado e aparece a mensagem "Estoque máximo atingido". No carrinho, a quantidade mínima é 1.

Validação do formulário: o formulário usa `noValidate` e a validação é feita no envio. O nome precisa de pelo menos 3 caracteres, a descrição é obrigatória, o preço deve ser maior que zero, a URL da imagem deve começar com http:// ou https:// e o estoque deve ser um inteiro maior ou igual a zero. Os erros aparecem abaixo de cada campo, e o foco vai para o primeiro campo inválido.

## Funcionalidades opcionais implementadas

- Carrinho salvo no localStorage, com revalidação na API ao abrir a aplicação.
- Busca por nome, filtro por categoria e ordenação por preço na Home.
- Favoritos salvos no localStorage, com página própria.
- Finalização de compra com criação de pedido e baixa de estoque.
- Tema claro e escuro, com a escolha salva no localStorage.

## Capturas de tela

![Home com a listagem de produtos](docs/capturas/01-home-listagem.png)
*Figura 1 - Home com a listagem de produtos, incluindo um produto com o selo Esgotado (estoque 0).*

![Home em tela de celular](docs/capturas/02-home-celular.png)
*Figura 2 - Home em tela de celular, com a grade em uma coluna e o menu quebrando linha.*

![Detalhes de um produto](docs/capturas/03-detalhes-produto.png)
*Figura 3 - Detalhes de um produto, com estoque disponível, categoria e botão de adicionar ao carrinho.*

![Cadastro preenchido corretamente](docs/capturas/04-cadastro-preenchido.png)
*Figura 4 - Formulário de cadastro preenchido com dados válidos, pronto para envio.*

![Cadastro com erros de validação](docs/capturas/05-cadastro-erros.png)
*Figura 5 - Cadastro com erros de validação abaixo dos campos e foco no primeiro campo inválido.*

![Confirmação de exclusão](docs/capturas/06-confirmacao-exclusao.png)
*Figura 6 - Confirmação exibida antes de excluir um produto.*

![Carrinho com itens](docs/capturas/07-carrinho-itens.png)
*Figura 7 - Carrinho com itens, subtotais, total geral e contador no cabeçalho.*

![Carrinho com estoque máximo atingido](docs/capturas/08-carrinho-estoque-maximo.png)
*Figura 8 - Item com quantidade igual ao estoque: botão "+" desativado e mensagem de estoque máximo.*

![Erro de conexão com a API](docs/capturas/09-erro-api.png)
*Figura 9 - Mensagem de erro com o JSON Server desligado e botão "Tentar novamente".*

![Página não encontrada](docs/capturas/10-pagina-404.png)
*Figura 10 - Página 404 exibida para uma rota inexistente.*

### Funcionalidades opcionais

![Busca e filtro na Home](docs/capturas/11-busca-filtro.png)
*Figura 11 - Busca por nome, filtro por categoria e ordenação por preço sem nova requisição.*

![Página de favoritos](docs/capturas/12-favoritos.png)
*Figura 12 - Página de favoritos mostrando apenas os produtos marcados.*

![Pedido confirmado](docs/capturas/13-pedido-confirmado.png)
*Figura 13 - Pedido confirmado após a finalização da compra, com itens e total.*

![Tema escuro](docs/capturas/14-tema-escuro.png)
*Figura 14 - Aplicação no tema escuro, com a escolha salva no localStorage.*

## Decisões técnicas e dificuldades

Como o JSON Server gera ids numéricos e o `useParams` devolve texto, passei a comparar os ids sempre com `String()`. Usei `noValidate` no formulário para que a validação fosse feita pelo meu código, com mensagens em português e foco no primeiro campo inválido. A parte mais difícil foi a revalidação do carrinho salvo, porque foi preciso esperar a resposta da API antes de salvar para não apagar o carrinho com uma lista vazia. Também mantive o JSON Server fixado na versão 0.17.4 para garantir o mesmo comportamento das rotas em qualquer máquina.

## Declaração de uso de IA

Neste trabalho, utilizei ferramentas de IA generativa (Claude Code) como apoio na geração do código e na redação inicial desta documentação. Todo o conteúdo gerado foi revisado, testado e ajustado por mim. Assumo total responsabilidade pelo código entregue e declaro que compreendo o funcionamento de todas as suas partes, estando apto a explicá-lo na arguição.
