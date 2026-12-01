import { useState } from 'react'
import { aplicarTema, temaAtual } from '../tema.js'

const LUA = <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
const SOL = (
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </>
)

// Botão que alterna entre modo claro e escuro e lembra a escolha.
export default function BotaoTema({ flutuante = false }) {
  const [tema, setTema] = useState(temaAtual)
  const escuro = tema === 'escuro'
  const rotulo = escuro ? 'Ativar modo claro' : 'Ativar modo escuro'

  function alternar() {
    const novo = escuro ? 'claro' : 'escuro'
    aplicarTema(novo)
    setTema(novo)
  }

  return (
    <button
      type="button"
      className={flutuante ? 'btn-tema btn-tema-flutuante' : 'btn-tema'}
      onClick={alternar}
      aria-label={rotulo}
      title={rotulo}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {escuro ? SOL : LUA}
      </svg>
    </button>
  )
}
