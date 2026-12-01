// Tema claro/escuro: respeita a escolha salva e, na primeira visita, a preferência do sistema.
const CHAVE = 'tema'

export function temaAtual() {
  const salvo = localStorage.getItem(CHAVE)
  if (salvo === 'claro' || salvo === 'escuro') return salvo
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
}

export function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema
  localStorage.setItem(CHAVE, tema)
}
