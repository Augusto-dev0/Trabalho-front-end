// Guarda no navegador quem está logado: token JWT, dados do usuário e a hora em que o token expira.
const TOKEN = 'token'
const USUARIO = 'usuario'
const EXPIRA_EM = 'expiraEm'
const EVENTO = 'sessao'

function lerUsuario() {
  try {
    return JSON.parse(localStorage.getItem(USUARIO))
  } catch {
    return null
  }
}

export const sessao = {
  token: () => localStorage.getItem(TOKEN),
  usuario: lerUsuario,
  ehAdmin: () => lerUsuario()?.role === 'ROLE_ADMIN',

  expirada() {
    const expira = Number(localStorage.getItem(EXPIRA_EM))
    return Boolean(expira) && Date.now() >= expira
  },

  ativa() {
    return Boolean(localStorage.getItem(TOKEN)) && !sessao.expirada()
  },

  salvar({ token, expirationTime, usuario }) {
    localStorage.setItem(TOKEN, token)
    localStorage.setItem(USUARIO, JSON.stringify(usuario))
    if (expirationTime) localStorage.setItem(EXPIRA_EM, String(Date.now() + Number(expirationTime)))
    window.dispatchEvent(new Event(EVENTO))
  },

  atualizarUsuario(parcial) {
    localStorage.setItem(USUARIO, JSON.stringify({ ...lerUsuario(), ...parcial }))
    window.dispatchEvent(new Event(EVENTO))
  },

  limpar() {
    localStorage.removeItem(TOKEN)
    localStorage.removeItem(USUARIO)
    localStorage.removeItem(EXPIRA_EM)
    window.dispatchEvent(new Event(EVENTO))
  },

  // Para o React reagir a mudanças (ex.: nome alterado no perfil) com useSyncExternalStore.
  assinar(callback) {
    window.addEventListener(EVENTO, callback)
    return () => window.removeEventListener(EVENTO, callback)
  },
}
