import { http } from './http.js'
import { normalizarPagina } from './paginacao.js'

// Só administrador.
export const emprestimosApi = {
  listar: async ({ page = 0, size = 10, sort = 'id,desc' } = {}) =>
    normalizarPagina(await http('/ADM/listaEmprestimos', { params: { page, size, sort } })),
  criar: ({ usuarioId, livroId }) =>
    http('/ADM/fazerEmprestimo', { method: 'POST', body: { usuarioId, livroId } }),
  devolver: (id) => http(`/ADM/${id}/devolverlivro`, { method: 'PATCH' }),
  excluir: (id) => http(`/ADM/${id}/deletarEmprestimo`, { method: 'DELETE' }),
}
