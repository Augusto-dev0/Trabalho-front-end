import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import RotaProtegida from './components/RotaProtegida.jsx'
import Login from './pages/Login.jsx'
import Cadastro from './pages/Cadastro.jsx'
import LivrosPage from './pages/LivrosPage.jsx'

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
            <Route path="*" element={<p>Página não encontrada.</p>} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
