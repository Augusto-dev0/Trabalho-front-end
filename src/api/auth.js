import { http } from './http.js'
import { sessao } from './sessao.js'

export async function login(email, senha) {
  // Limpa a sessão antiga e NÃO envia o token velho: ele poderia atrapalhar o login.
  sessao.limpar()
  const resposta = await http('/Auth/login', { method: 'POST', body: { email, senha }, semToken: true })
  if (!resposta?.token) throw new Error('Login feito, mas a API não devolveu o token.')
  sessao.salvar({
    token: resposta.token,
    expirationTime: resposta.expirationTime,
    usuario: { id: resposta.id, nome: resposta.nome, email: resposta.email, role: resposta.role },
  })
  return resposta
}

export function cadastrar(nome, email, senha) {
  sessao.limpar()
  return http('/Auth/cadastro', { method: 'POST', body: { nome, email, senha }, semToken: true })
}

// Só um administrador logado pode criar outro (o back-end exige o token).
export function cadastrarAdmin(nome, email, senha) {
  return http('/Auth/ADMcadastro', { method: 'POST', body: { nome, email, senha } })
}

export function logout() {
  sessao.limpar()
}

export const estaLogado = () => sessao.ativa()
