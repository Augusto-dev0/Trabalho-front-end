import { http } from './http.js'
import { normalizarPagina, paginarLocal } from './paginacao.js'

// Rotas do back-end (Spring Boot). Se mudarem lá, é só trocar aqui.
const ROTA_LISTA = '/Auth/ListaLivros' // GET, pública, paginada
const ROTA_BUSCA = '/livro/buscaLivro' // POST { titulo } -> lista simples (sem paginação)

// Consulta: qualquer usuário logado.
export const livrosApi = {
  // "nome" é o termo digitado na busca (o RecursoPage usa esse nome para todos os recursos).
  listar: async ({ nome, page = 0, size = 10, sort = 'titulo,asc' } = {}) => {
    if (nome) {
      const lista = await http(ROTA_BUSCA, { method: 'POST', body: { titulo: nome } })
      return paginarLocal(lista ?? [], { page, size, sort })
    }
    return normalizarPagina(await http(ROTA_LISTA, { params: { page, size, sort } }))
  },
  buscar: (id) => http(`/livro/${id}`),
}

// Gerenciamento: só administrador (o RecursoPage mostra Novo/Editar/Excluir quando estes métodos existem).
export const livrosAdminApi = {
  ...livrosApi,
  criar: ({ titulo, autor }) => http('/ADM/livro/cadastro', { method: 'POST', body: { titulo, autor } }),
  // O back-end troca título e autor em rotas separadas.
  atualizar: async (id, { titulo, autor }) => {
    await http(`/ADM/${id}/livro/trocarNome`, { method: 'PATCH', body: { titulo } })
    await http(`/ADM/${id}/livro/trocarAutor`, { method: 'PATCH', body: { autor } })
  },
  excluir: (id) => http(`/ADM/${id}/livro/deletar`, { method: 'DELETE' }),
}
