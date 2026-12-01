import { useEffect, useState } from 'react'
<<<<<<< HEAD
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
=======
import { usuarioApi } from '../api/usuario.js'
import './Perfil.css'

const ROTULOS = {
  nome: 'Nome',
  email: 'E-mail',
  telefone: 'Telefone',
  role: 'Perfil',
  roles: 'Perfis',
  dataCadastro: 'Cadastrado em',
}

// Nunca exibir senha, mesmo que o back-end a envie por engano; o id também não interessa ao usuário.
const OCULTOS = ['senha', 'password', 'id']

const PAPEIS = { ADMIN: 'Administrador', USER: 'Usuário' }

const rotulo = (chave) => ROTULOS[chave] ?? chave.charAt(0).toUpperCase() + chave.slice(1)

function formatarPapel(texto) {
  const papel = String(texto).replace(/^ROLE_/, '').toUpperCase()
  return PAPEIS[papel] ?? texto
}

function formatar(chave, valor) {
  if (Array.isArray(valor)) return valor.map((item) => formatar(chave, item)).join(', ')
  if (valor !== null && typeof valor === 'object') {
    return formatar(chave, valor.nome ?? valor.name ?? valor.authority ?? JSON.stringify(valor))
  }
  if (chave === 'role' || chave === 'roles') return formatarPapel(valor)
  // Datas "2026-11-23" viram "23/11/2026". Feito na mão, sem new Date(), para não "voltar um dia" no fuso do Brasil.
  if (typeof valor === 'string' && /^\d{4}-\d{2}-\d{2}/.test(valor)) {
    const [ano, mes, dia] = valor.slice(0, 10).split('-')
    return `${dia}/${mes}/${ano}`
  }
  return String(valor)
}

export default function Perfil() {
  const [resultado, setResultado] = useState(null) // { tentativa, dados } ou { tentativa, erro }
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let cancelado = false
    usuarioApi
      .perfil()
      .then((dados) => {
        if (!cancelado) setResultado({ tentativa, dados })
      })
      .catch((e) => {
        if (!cancelado) setResultado({ tentativa, erro: e.message })
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
      })
    return () => {
      cancelado = true
    }
<<<<<<< HEAD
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
=======
  }, [tentativa])

  // Enquanto o resultado guardado for de outra tentativa, ainda estamos carregando
  const carregando = resultado?.tentativa !== tentativa

  const itens = Object.entries(resultado?.dados ?? {}).filter(
    ([chave, valor]) => !OCULTOS.includes(chave.toLowerCase()) && valor !== null && valor !== '',
  )

  return (
    <section className="cartao perfil">
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
      <h1>Meu perfil</h1>

      {carregando && <p>Carregando...</p>}

      {!carregando && resultado.erro && (
        <>
          <p className="alerta alerta-erro" role="alert">
            {resultado.erro}
          </p>
<<<<<<< HEAD
          <button type="button" className="btn" onClick={() => setVersao((n) => n + 1)}>
=======
          <button type="button" className="btn" onClick={() => setTentativa((n) => n + 1)}>
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
            Tentar novamente
          </button>
        </>
      )}

<<<<<<< HEAD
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
=======
      {!carregando && !resultado.erro && itens.length === 0 && <p>Nenhum dado de perfil disponível.</p>}

      {!carregando && itens.length > 0 && (
        <dl className="perfil-dados">
          {itens.map(([chave, valor]) => (
            <div key={chave}>
              <dt>{rotulo(chave)}</dt>
              <dd>{formatar(chave, valor)}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
