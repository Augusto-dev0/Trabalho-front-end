import RecursoPage from '../components/RecursoPage.jsx'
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
    />
  )
}
