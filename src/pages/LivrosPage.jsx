import RecursoPage from '../components/RecursoPage.jsx'
<<<<<<< HEAD
import { livrosApi, livrosAdminApi } from '../api/livros.js'
import { sessao } from '../api/sessao.js'

// Campos do formulário (espelham o LivroDto do back-end). Só o administrador vê o formulário.
const campos = [
  { nome: 'titulo', rotulo: 'Título', obrigatorio: true, maxLength: 255 },
  { nome: 'autor', rotulo: 'Autor', obrigatorio: true, maxLength: 255 },
]

const colunasBase = [
  { campo: 'titulo', titulo: 'Título', href: (livro) => `/livros/${livro.id}` },
  { campo: 'autor', titulo: 'Autor' },
]

// Quem gerencia o acervo precisa do número do livro (ex.: para registrar um empréstimo).
const colunasAdmin = [{ campo: 'id', titulo: 'Nº' }, ...colunasBase]

export default function LivrosPage() {
  const admin = sessao.ehAdmin()
  return (
    <RecursoPage
      titulo="Livros"
      api={admin ? livrosAdminApi : livrosApi}
      colunas={admin ? colunasAdmin : colunasBase}
      campos={campos}
      campoNome="titulo"
      rotuloBusca="Buscar por título"
=======
import { livrosApi } from '../api/livros.js'

// Colunas da tabela (espelham o LivroEntity do back-end). Tela de consulta: sem formulário.
const semCampos = [] // tela só de consulta: não há formulário

const colunas = [
  { campo: 'titulo', titulo: 'Título' },
  { campo: 'autor', titulo: 'Autor' },
]

export default function LivrosPage() {
  return (
    <RecursoPage
      titulo="Livros"
      api={livrosApi}
      colunas={colunas}
      campos={semCampos}
      campoNome="titulo"
      rotuloBusca="Buscar por título"
      somenteLeitura
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
    />
  )
}
