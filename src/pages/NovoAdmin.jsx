import { cadastrarAdmin } from '../api/auth.js'
import FormularioSimples from '../components/FormularioSimples.jsx'

const campos = [
  { nome: 'nome', rotulo: 'Nome', obrigatorio: true, autoComplete: 'off' },
  { nome: 'email', rotulo: 'E-mail', tipo: 'email', obrigatorio: true, autoComplete: 'off' },
  {
    nome: 'senha',
    rotulo: 'Senha',
    tipo: 'password',
    obrigatorio: true,
    autoComplete: 'new-password',
    dica: 'Pelo menos 6 caracteres.',
  },
]

export default function NovoAdmin() {
  return (
    <section className="perfil">
      <h1>Novo administrador</h1>
      <FormularioSimples
        titulo="Dados do administrador"
        botao="Cadastrar administrador"
        limpar
        campos={campos}
        onSalvar={async ({ nome, email, senha }) => {
          await cadastrarAdmin(nome.trim(), email.trim(), senha)
          return 'Administrador cadastrado.'
        }}
      />
    </section>
  )
}
