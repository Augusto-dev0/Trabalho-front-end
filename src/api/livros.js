import { http } from './http.js'
<<<<<<< HEAD
import { normalizarPagina, paginarLocal } from './paginacao.js'

// Rotas do back-end (Spring Boot). Se mudarem lá, é só trocar aqui.
const ROTA_LISTA = '/Auth/ListaLivros' // GET, pública, paginada
const ROTA_BUSCA = '/livro/buscaLivro' // POST { titulo } -> lista simples (sem paginação)

// Consulta: qualquer usuário logado.
=======

// Rotas reais do back-end (Spring Boot). Se mudarem lá, é só trocar aqui.
const ROTA_LISTA = '/Auth/ListaLivros' // GET, pública, paginada (Pageable)
const ROTA_BUSCA = '/livro/buscaLivro' // POST { titulo } -> lista simples (sem paginação)
// Só rotas de usuário comum: este front não usa nenhuma rota de administrador.

// O Page do Spring muda de formato conforme a versão/configuração:
//   { content, number, size, totalElements, totalPages, ... }      (formato direto)
//   { content, page: { number, size, totalElements, totalPages } }  (formato via DTO)
// Aqui os dois viram o formato que o Paginacao.jsx espera.
function normalizarPagina(resposta) {
  const meta = resposta?.page ?? resposta ?? {}
  const totalPages = meta.totalPages ?? 0
  const numero = meta.number ?? resposta?.pageable?.pageNumber ?? 0
  return {
    content: resposta?.content ?? [],
    page: numero,
    size: meta.size,
    totalElements: meta.totalElements ?? 0,
    totalPages,
    last: numero + 1 >= totalPages,
  }
}

// A busca por título do back-end devolve uma lista inteira; ordenamos e paginamos aqui.
function paginarLocal(lista, { page, size, sort }) {
  const [campo, sentido] = sort.split(',')
  const ordenada = [...lista].sort((a, b) =>
    String(a[campo] ?? '').localeCompare(String(b[campo] ?? ''), 'pt-BR', { sensitivity: 'base' }),
  )
  if (sentido === 'desc') ordenada.reverse()
  const totalPages = Math.ceil(ordenada.length / size)
  return {
    content: ordenada.slice(page * size, page * size + size),
    page,
    size,
    totalElements: ordenada.length,
    totalPages,
    last: page + 1 >= totalPages,
  }
}

>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
export const livrosApi = {
  // "nome" é o termo digitado na busca (o RecursoPage usa esse nome para todos os recursos).
  listar: async ({ nome, page = 0, size = 10, sort = 'titulo,asc' } = {}) => {
    if (nome) {
      const lista = await http(ROTA_BUSCA, { method: 'POST', body: { titulo: nome } })
      return paginarLocal(lista ?? [], { page, size, sort })
    }
    return normalizarPagina(await http(ROTA_LISTA, { params: { page, size, sort } }))
  },
<<<<<<< HEAD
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
=======
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
}
