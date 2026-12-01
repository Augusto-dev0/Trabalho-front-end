import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import RotaProtegida from './components/RotaProtegida.jsx'
import Cadastro from './pages/Cadastro.jsx'
<<<<<<< HEAD
import EmprestimosPage from './pages/EmprestimosPage.jsx'
import LivroDetalhe from './pages/LivroDetalhe.jsx'
import LivrosPage from './pages/LivrosPage.jsx'
import Login from './pages/Login.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'
import NovoAdmin from './pages/NovoAdmin.jsx'
import Perfil from './pages/Perfil.jsx'
import UsuariosPage from './pages/UsuariosPage.jsx'
=======
import LivrosPage from './pages/LivrosPage.jsx'
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route element={<RotaProtegida />}>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/livros" replace />} />
            <Route path="/livros" element={<LivrosPage />} />
<<<<<<< HEAD
            <Route path="/livros/:id" element={<LivroDetalhe />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route element={<RotaProtegida somenteAdmin />}>
              <Route path="/admin/emprestimos" element={<EmprestimosPage />} />
              <Route path="/admin/usuarios" element={<UsuariosPage />} />
              <Route path="/admin/novo-admin" element={<NovoAdmin />} />
            </Route>
            <Route path="*" element={<NaoEncontrada />} />
=======
            <Route path="*" element={<p>Página não encontrada.</p>} />
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
