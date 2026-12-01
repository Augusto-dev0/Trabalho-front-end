import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../api/auth.js'
import { explicarErro } from '../api/http.js'
import { sessao } from '../api/sessao.js'
import { usuariosApi } from '../api/usuarios.js'
import FormularioSimples from '../components/FormularioSimples.jsx'
import { formatarData, formatarSituacao } from '../formatar.js'

export default function Perfil() {
  const navigate = useNavigate()
  const id = sessao.usuario()?.id
  const [resultado, setResultado] = useState(null) // { versao, dados } ou { versao, erro }
  const [versao, setVersao] = useState(0)

  useEffect(() => {
    if (id === undefined || id === null) return
    let cancelado = false
    usuariosApi
      .perfil(id)
      .then((dados) => {
        if (!cancelado) setResultado({ versao, dados })
      })
      .catch((e) => {
        if (!cancelado) setResultado({ versao, erro: explicarErro(e) })
      })
    return () => {
      cancelado = true
    }
  }, [id, versao])

  // Sessão salva por uma versão antiga do front, sem o id do usuário: pede um novo login.
  if (id === undefined || id === null) {
    return (
      <section className="cartao perfil">
        <h1>Meu perfil</h1>
        <p>Sua sessão está desatualizada. Entre novamente para ver o perfil.</p>
        <button
          type="button"
          className="btn btn-primario"
          onClick={() => {
            logout()
            navigate('/login', { replace: true })
          }}
        >
          Entrar novamente
        </button>
      </section>
    )
  }

  const carregando = resultado?.versao !== versao
  const dados = carregando ? null : resultado.dados

  async function trocarNome({ newNome }) {
    const nome = newNome.trim()
    await usuariosApi.trocarNome(id, nome)
    sessao.atualizarUsuario({ nome })
    setVersao((n) => n + 1)
    return 'Nome atualizado.'
  }

  async function trocarEmail({ newEmail }) {
    await usuariosApi.trocarEmail(id, newEmail.trim())
    // O token foi emitido para o e-mail antigo, então é preciso entrar de novo.
    logout()
    navigate('/login', {
      replace: true,
      state: { msg: 'E-mail alterado. Entre novamente com o novo e-mail.' },
    })
  }

  async function trocarSenha({ atualSenha, newSenha, confirmar }) {
    if (newSenha !== confirmar) throw new Error('As senhas novas não são iguais.')
    await usuariosApi.trocarSenha(id, atualSenha, newSenha)
    return 'Senha alterada.'
  }

  return (
    <section className="perfil">
      <h1>Meu perfil</h1>

      {carregando && <p>Carregando...</p>}

      {!carregando && resultado.erro && (
        <>
          <p className="alerta alerta-erro" role="alert">
            {resultado.erro}
          </p>
          <button type="button" className="btn" onClick={() => setVersao((n) => n + 1)}>
            Tentar novamente
          </button>
        </>
      )}

      {dados && (
        <>
          <div className="cartao">
            <h2>Meus dados</h2>
            <dl className="dados">
              <div>
                <dt>Nome</dt>
                <dd>{dados.nome}</dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>{dados.email}</dd>
              </div>
            </dl>
          </div>

          <div className="cartao">
            <h2>Meus empréstimos</h2>
            {dados.emprestimos?.length ? (
              <div className="tabela-rolavel">
                <table>
                  <thead>
                    <tr>
                      <th>Livro</th>
                      <th>Empréstimo</th>
                      <th>Devolver até</th>
                      <th>Situação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dados.emprestimos.map((emprestimo) => (
                      <tr key={emprestimo.id}>
                        <td>
                          <Link to={`/livros/${emprestimo.livroId}`}>{emprestimo.livroTitulo}</Link>
                        </td>
                        <td>{formatarData(emprestimo.dataEmprestimo)}</td>
                        <td>{formatarData(emprestimo.dataDevolucao)}</td>
                        <td>{formatarSituacao(emprestimo.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="vazio">Você ainda não tem empréstimos.</p>
            )}
          </div>

          <FormularioSimples
            titulo="Alterar nome"
            botao="Salvar nome"
            campos={[
              {
                nome: 'newNome',
                rotulo: 'Novo nome',
                obrigatorio: true,
                inicial: dados.nome,
                autoComplete: 'name',
              },
            ]}
            onSalvar={trocarNome}
          />

          <FormularioSimples
            titulo="Alterar e-mail"
            botao="Salvar e-mail"
            campos={[
              {
                nome: 'newEmail',
                rotulo: 'Novo e-mail',
                tipo: 'email',
                obrigatorio: true,
                inicial: dados.email,
                autoComplete: 'email',
                dica: 'Depois de salvar, você precisa entrar de novo com o novo e-mail.',
              },
            ]}
            onSalvar={trocarEmail}
          />

          <FormularioSimples
            titulo="Alterar senha"
            botao="Salvar senha"
            limpar
            campos={[
              {
                nome: 'atualSenha',
                rotulo: 'Senha atual',
                tipo: 'password',
                obrigatorio: true,
                autoComplete: 'current-password',
              },
              {
                nome: 'newSenha',
                rotulo: 'Nova senha',
                tipo: 'password',
                obrigatorio: true,
                autoComplete: 'new-password',
                dica: 'Pelo menos 6 caracteres.',
              },
              {
                nome: 'confirmar',
                rotulo: 'Repetir nova senha',
                tipo: 'password',
                obrigatorio: true,
                autoComplete: 'new-password',
              },
            ]}
            onSalvar={trocarSenha}
          />
        </>
      )}
    </section>
  )
}
