// Cliente HTTP único do front-end. Todas as chamadas à API passam por aqui.
import { sessao } from './sessao.js'

// Em desenvolvimento: '/api' (o proxy do Vite encaminha para o back-end).
// Em produção: defina VITE_API_URL com o endereço da API.
const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

// Erro padronizado: espelha o ApiErro do back-end ({ status, message, fields: [{ field, message }] }).
export class ApiError extends Error {
  constructor(status, message, fields = []) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

function montarUrl(caminho, params) {
  const url = new URL(`${BASE_URL}${caminho}`, window.location.origin)
  Object.entries(params ?? {}).forEach(([chave, valor]) => {
    if (valor !== undefined && valor !== null && valor !== '') {
      url.searchParams.set(chave, valor)
    }
  })
  return url.toString()
}

function mensagemPadrao(status) {
  if (status === 401) return 'Sessão expirada ou usuário não autenticado.'
  if (status === 403) return 'Você não tem permissão para esta operação.'
  if (status === 404) return 'Registro não encontrado.'
  return `Erro inesperado (${status}).`
}

// Texto pronto para mostrar na tela: a mensagem da API mais os campos com problema, se houver.
export function explicarErro(erro) {
  const detalhe = erro.fields?.length
    ? ` ${erro.fields.map((f) => `${f.field}: ${f.message}`).join('; ')}`
    : ''
  return `${erro.message}${detalhe}`
}

export async function http(caminho, { method = 'GET', body, params, semToken = false } = {}) {
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  const token = semToken ? null : sessao.token()
  if (token) headers.Authorization = `Bearer ${token}`

  let resposta
  try {
    resposta = await fetch(montarUrl(caminho, params), {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError(0, 'Não foi possível conectar à API. Verifique se o back-end está rodando.')
  }

  // Respostas sem corpo (204, ou 200 vazio dos PATCH/DELETE) ou com texto puro ficam com corpo nulo.
  let corpo = null
  try {
    corpo = await resposta.json()
  } catch {
    // sem JSON: segue com corpo nulo
  }

  if (!resposta.ok) {
    // 401 com token enviado = sessão vencida: limpa e volta para o login.
    if (resposta.status === 401 && !semToken) {
      sessao.limpar()
      if (window.location.pathname !== '/login') window.location.assign('/login?sessao=expirada')
    }
    throw new ApiError(
      resposta.status,
      corpo?.message ?? mensagemPadrao(resposta.status),
      corpo?.fields ?? [],
    )
  }
  return corpo
}
