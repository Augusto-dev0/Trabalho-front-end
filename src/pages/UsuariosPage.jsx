import RecursoPage from '../components/RecursoPage.jsx'
import { usuariosApi } from '../api/usuarios.js'

// Tela de consulta (só administrador): o back-end só oferece a listagem de usuários.
const colunas = [
  { campo: 'id', titulo: 'Nº' },
  { campo: 'nome', titulo: 'Nome' },
  { campo: 'email', titulo: 'E-mail' },
]

export default function UsuariosPage() {
  return (
    <RecursoPage titulo="Usuários" api={usuariosApi} colunas={colunas} campoNome="nome" comBusca={false} />
  )
}
