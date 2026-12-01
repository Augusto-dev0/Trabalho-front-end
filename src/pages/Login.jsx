import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { estaLogado, login } from '../api/auth.js'
import { explicarErro } from '../api/http.js'
import BotaoTema from '../components/BotaoTema.jsx'

export default function Login() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [params] = useSearchParams()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  if (estaLogado()) return <Navigate to="/livros" replace />

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
<<<<<<< HEAD
      await login(email, senha)
      navigate(state?.de ?? '/livros', { replace: true })
=======
      await login(email, senha);
      navigate(state?.de ?? "/livros", { replace: true });
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
    } catch (err) {
      setErro(explicarErro(err))
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="auth">
      <BotaoTema flutuante />
      <aside className="auth-lado">
        <h1>Biblioteca Comunitária</h1>
        <p>Entre para consultar o acervo e acompanhar seus empréstimos.</p>
      </aside>

      <form className="auth-form" onSubmit={enviar}>
        <h2>Entrar</h2>
        {state?.msg && <p className="ok">{state.msg}</p>}
        {params.get('sessao') === 'expirada' && (
          <p className="erro" role="alert">
            Sua sessão expirou. Entre novamente.
          </p>
        )}

        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          type="password"
          required
          autoComplete="current-password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        {erro && (
          <p className="erro" role="alert">
            {erro}
          </p>
        )}

        <button disabled={carregando}>{carregando ? 'Entrando...' : 'Entrar'}</button>
        <p className="troca">
          Ainda não tem conta? <Link to="/cadastro">Criar conta</Link>
        </p>
      </form>
    </main>
  )
}
