// O Page do Spring muda de formato conforme a versão/configuração:
//   { content, number, size, totalElements, totalPages, ... }      (formato direto)
//   { content, page: { number, size, totalElements, totalPages } }  (formato via DTO)
// Aqui os dois viram o formato que o Paginacao.jsx espera.
export function normalizarPagina(resposta) {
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

// Algumas buscas do back-end devolvem a lista inteira; ordenamos e paginamos aqui.
export function paginarLocal(lista, { page, size, sort }) {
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
