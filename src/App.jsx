import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import DetalhesProduto from './pages/DetalhesProduto'
import Carrinho from './pages/Carrinho'
import CadastroProduto from './pages/CadastroProduto'
import Favoritos from './pages/Favoritos'
import PedidoConfirmado from './pages/PedidoConfirmado'
import PaginaNaoEncontrada from './pages/PaginaNaoEncontrada'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/produto/:id" element={<DetalhesProduto />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/cadastro" element={<CadastroProduto />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/pedido/:id" element={<PedidoConfirmado />} />
        <Route path="*" element={<PaginaNaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
