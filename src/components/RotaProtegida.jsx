import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { estaLogado } from '../api/auth.js'
import { sessao } from '../api/sessao.js'

// Só deixa passar quem está logado (e, com somenteAdmin, quem é administrador).
export default function RotaProtegida({ somenteAdmin = false }) {
  const local = useLocation()
  if (!estaLogado()) return <Navigate to="/login" replace state={{ de: local.pathname }} />
  if (somenteAdmin && !sessao.ehAdmin()) return <Navigate to="/livros" replace />
  return <Outlet />
}
