import { http } from './http.js'
import { normalizarPagina } from './paginacao.js'

export const usuariosApi = {
  // Só administrador.
  listar: async ({ page = 0, size = 10, sort = 'nome,asc' } = {}) =>
    normalizarPagina(await http('/ADM/listUsuarios', { params: { page, size, sort } })),

  // O próprio usuário (o back-end recusa o id de outra pessoa).
  perfil: (id) => http(`/usuario/${id}/perfil`),
  trocarNome: (id, newNome) => http(`/usuario/${id}/trocaNome`, { method: 'PATCH', body: { newNome } }),
  trocarEmail: (id, newEmail) => http(`/usuario/${id}/trocaEmail`, { method: 'PATCH', body: { newEmail } }),
  trocarSenha: (id, atualSenha, newSenha) =>
    http(`/usuario/${id}/trocaSenha`, { method: 'PATCH', body: { atualSenha, newSenha } }),
}
