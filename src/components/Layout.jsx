import { useSyncExternalStore } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { logout } from '../api/auth.js'
import { sessao } from '../api/sessao.js'
import BotaoTema from './BotaoTema.jsx'

const LINKS = [
  { para: '/livros', texto: 'Livros' },
<<<<<<< HEAD
  { para: '/perfil', texto: 'Meu perfil' },
]

const LINKS_ADMIN = [
  { para: '/admin/emprestimos', texto: 'Empréstimos' },
  { para: '/admin/usuarios', texto: 'Usuários' },
  { para: '/admin/novo-admin', texto: 'Novo administrador' },
=======
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
]

export default function Layout() {
  const navigate = useNavigate()
  // Atualiza o nome no topo assim que ele muda no perfil.
  const nome = useSyncExternalStore(sessao.assinar, () => sessao.usuario()?.nome ?? '')
  const links = sessao.ehAdmin() ? [...LINKS, ...LINKS_ADMIN] : LINKS

  function sair() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <>
      <header className="topo">
        <Link to="/livros" className="marca">
          Biblioteca Comunitária
        </Link>
        <nav aria-label="Principal">
          {links.map((link) => (
            <NavLink key={link.para} to={link.para}>
              {link.texto}
            </NavLink>
          ))}
        </nav>
        <div className="topo-lado">
          {nome && <span className="usuario-nome">{nome}</span>}
          <BotaoTema />
          <button type="button" className="btn" onClick={sair}>
            Sair
          </button>
        </div>
      </header>
      <main className="conteudo">
        <Outlet />
      </main>
    </>
  )
}
