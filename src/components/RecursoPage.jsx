import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Campo from './Campo.jsx'
import Paginacao from './Paginacao.jsx'

const TAMANHO_PAGINA = 10

const valoresVazios = (campos) => Object.fromEntries(campos.map((campo) => [campo.nome, '']))

// Texto vazio vira null (o back-end valida os campos) e campos numéricos viram número.
function paraPayload(valores, campos) {
  const tipos = Object.fromEntries(campos.map((campo) => [campo.nome, campo.tipo]))
  return Object.fromEntries(
    Object.entries(valores).map(([chave, valor]) => {
      const texto = typeof valor === 'string' ? valor.trim() : valor
      if (texto === '') return [chave, null]
      return [chave, tipos[chave] === 'number' ? Number(texto) : texto]
    }),
  )
}

/**
 * Página de CRUD reutilizável (listar, buscar, ordenar, paginar, criar, editar, excluir).
<<<<<<< HEAD
 * O que a tela oferece depende do que a "api" implementa:
 *   listar (obrigatório), criar -> botão "Novo", atualizar -> "Editar", excluir -> "Excluir".
 * campoNome: campo usado para ordenar e para identificar o registro.
 * descreverItem(item): texto usado na confirmação de exclusão (padrão: item[campoNome]).
 * acoesExtras: [{ rotulo, visivel(item), executar(item), sucesso }] para ações próprias da tela.
 * comBusca: mostra ou esconde a caixa de busca. ordemInicial: 'asc' ou 'desc'.
=======
 * Cada tela (hoje: Livros) só informa a API, as colunas e os campos do formulário.
 * campoNome: campo usado para ordenar e para identificar o registro na confirmação de exclusão.
 * somenteLeitura: esconde "Novo", o formulário e as ações de editar/excluir (tela de consulta para usuários).
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
 */
export default function RecursoPage({
  titulo,
  api,
  colunas,
<<<<<<< HEAD
  campos = [],
  campoNome = 'nome',
  rotuloBusca = 'Buscar por nome',
  comBusca = true,
  ordemInicial = 'asc',
  descreverItem,
  acoesExtras = [],
}) {
  const podeCriar = typeof api.criar === 'function'
  const podeEditar = typeof api.atualizar === 'function'
  const podeExcluir = typeof api.excluir === 'function'
  const temAcoes = podeEditar || podeExcluir || acoesExtras.length > 0

=======
  campos,
  campoNome = 'nome',
  rotuloBusca = 'Buscar por nome',
  somenteLeitura = false,
}) {
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
  // lista: guardamos o resultado junto com a "chave" da consulta que o gerou
  const [resultado, setResultado] = useState(null)
  const [erroAcao, setErroAcao] = useState('') // erro de exclusão ou de ação extra (ex.: 409)
  const [mensagem, setMensagem] = useState('')

  // busca, ordenação e paginação (viram parâmetros ?sort=&page= da API)
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('')
  const [ordem, setOrdem] = useState(ordemInicial)
  const [numeroPagina, setNumeroPagina] = useState(0)
  const [recarregar, setRecarregar] = useState(0)

  // formulário
  const [formAberto, setFormAberto] = useState(false)
  const [editandoId, setEditandoId] = useState(null)
  const [valores, setValores] = useState(() => valoresVazios(campos))
  const [errosCampos, setErrosCampos] = useState({})
  const [erroForm, setErroForm] = useState('')
  const [salvando, setSalvando] = useState(false)

  // Identifica a consulta atual. Se o resultado guardado for de outra chave, ainda estamos carregando.
  const chave = `${filtro}|${ordem}|${numeroPagina}|${recarregar}`
  const carregando = resultado?.chave !== chave
  const pagina = resultado?.dados ?? null
  const erroLista = carregando ? '' : (resultado?.erro ?? '')
  const erroExibido = erroAcao || erroLista

  // Carrega a lista sempre que filtro, ordem, página ou o contador "recarregar" mudarem.
  useEffect(() => {
    let cancelado = false
    api
      .listar({ nome: filtro, page: numeroPagina, size: TAMANHO_PAGINA, sort: `${campoNome},${ordem}` })
      .then((dados) => {
        if (!cancelado) setResultado({ chave, dados, erro: '' })
      })
      .catch((e) => {
        if (!cancelado) setResultado({ chave, dados: null, erro: e.message })
      })
    return () => {
      cancelado = true
    }
  }, [api, chave, filtro, ordem, numeroPagina, campoNome])
<<<<<<< HEAD

  const descrever = (item) => (descreverItem ? descreverItem(item) : item[campoNome])
=======
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256

  function buscar(evento) {
    evento.preventDefault()
    setNumeroPagina(0)
    setFiltro(busca.trim())
  }

  function limparBusca() {
    setBusca('')
    setFiltro('')
    setNumeroPagina(0)
  }

  function alternarOrdem() {
    setOrdem((atual) => (atual === 'asc' ? 'desc' : 'asc'))
    setNumeroPagina(0)
  }

  function abrirFormulario(item) {
    setEditandoId(item ? item.id : null)
    setValores(
      item
        ? Object.fromEntries(campos.map((campo) => [campo.nome, item[campo.nome] ?? '']))
        : valoresVazios(campos),
    )
    setErrosCampos({})
    setErroForm('')
    setMensagem('')
    setErroAcao('')
    setFormAberto(true)
  }

  function fecharFormulario() {
    setFormAberto(false)
    setEditandoId(null)
  }

  function alterarCampo(nome, valor) {
    setValores((atuais) => ({ ...atuais, [nome]: valor }))
    setErrosCampos((atuais) => ({ ...atuais, [nome]: undefined }))
  }

  async function salvar(evento) {
    evento.preventDefault()
    setSalvando(true)
    setErroForm('')
    setErrosCampos({})
    try {
      const payload = paraPayload(valores, campos)
      if (editandoId === null) {
        await api.criar(payload)
        setMensagem('Registro cadastrado com sucesso.')
        setNumeroPagina(0)
      } else {
        await api.atualizar(editandoId, payload)
        setMensagem('Registro atualizado com sucesso.')
      }
      fecharFormulario()
      setRecarregar((n) => n + 1)
    } catch (e) {
      if (e.status === 400 && e.fields?.length) {
        // 400 com lista de campos: mostra a mensagem do back-end embaixo de cada campo
        setErrosCampos(Object.fromEntries(e.fields.map((f) => [f.field, f.message])))
        setErroForm('Corrija os campos destacados.')
      } else {
        setErroForm(e.message)
      }
    } finally {
      setSalvando(false)
    }
  }

  async function excluir(item) {
<<<<<<< HEAD
    if (!window.confirm(`Excluir "${descrever(item)}"?`)) return
=======
    if (!window.confirm(`Excluir "${item[campoNome]}"?`)) return
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
    setMensagem('')
    setErroAcao('')
    try {
      await api.excluir(item.id)
      setMensagem('Registro excluído com sucesso.')
      // se era o último item da página, volta uma página
      if (pagina.content.length === 1 && numeroPagina > 0) {
        setNumeroPagina(numeroPagina - 1)
      } else {
        setRecarregar((n) => n + 1)
      }
    } catch (e) {
<<<<<<< HEAD
      // erros da exclusão (ex.: 409 livro com empréstimos) chegam aqui com a mensagem do back-end
      setErroAcao(e.message)
    }
  }

  async function executarAcao(acao, item) {
    setMensagem('')
    setErroAcao('')
    try {
      await acao.executar(item)
      setMensagem(acao.sucesso ?? 'Ação realizada com sucesso.')
      setRecarregar((n) => n + 1)
    } catch (e) {
=======
      // erros da exclusão (ex.: 403 sem permissão) chegam aqui com a mensagem do back-end
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
      setErroAcao(e.message)
    }
  }

  return (
    <section>
      <header className="cabecalho-pagina">
        <h1>{titulo}</h1>
<<<<<<< HEAD
        {podeCriar && (
=======
        {!somenteLeitura && (
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
          <button type="button" className="btn btn-primario" onClick={() => abrirFormulario(null)}>
            Novo
          </button>
        )}
      </header>

      {mensagem && (
        <p className="alerta alerta-sucesso" role="status">
          {mensagem}
        </p>
      )}
      {erroExibido && (
        <p className="alerta alerta-erro" role="alert">
          {erroExibido}
        </p>
      )}

<<<<<<< HEAD
      {(podeCriar || podeEditar) && formAberto && (
=======
      {!somenteLeitura && formAberto && (
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
        <form className="cartao formulario" onSubmit={salvar}>
          <h2>{editandoId === null ? 'Novo cadastro' : 'Editar registro'}</h2>
          {erroForm && (
            <p className="alerta alerta-erro" role="alert">
              {erroForm}
            </p>
          )}
          {campos.map((campo) => (
            <Campo
              key={campo.nome}
              campo={campo}
              valor={valores[campo.nome]}
              erro={errosCampos[campo.nome]}
              onChange={alterarCampo}
            />
          ))}
          <div className="acoes">
            <button type="submit" className="btn btn-primario" disabled={salvando}>
              {salvando ? 'Salvando...' : 'Salvar'}
            </button>
            <button type="button" className="btn" onClick={fecharFormulario} disabled={salvando}>
              Cancelar
            </button>
          </div>
        </form>
      )}

<<<<<<< HEAD
      {comBusca && (
        <form className="busca" onSubmit={buscar} role="search">
          <input
            type="search"
            placeholder={rotuloBusca}
            aria-label={rotuloBusca}
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
          />
          <button type="submit" className="btn">
            Buscar
=======
      <form className="busca" onSubmit={buscar} role="search">
        <input
          type="search"
          placeholder={rotuloBusca}
          aria-label={rotuloBusca}
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />
        <button type="submit" className="btn">
          Buscar
        </button>
        {filtro && (
          <button type="button" className="btn btn-link" onClick={limparBusca}>
            Limpar busca
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
          </button>
          {filtro && (
            <button type="button" className="btn btn-link" onClick={limparBusca}>
              Limpar busca
            </button>
          )}
        </form>
      )}

      {carregando && !pagina && <p>Carregando...</p>}

      {pagina && (
        <div className="tabela-rolavel" aria-busy={carregando}>
          <table>
            <thead>
              <tr>
                {colunas.map((coluna) => (
                  <th key={coluna.campo}>
                    {coluna.campo === campoNome ? (
                      <button type="button" className="ordenar" onClick={alternarOrdem}>
                        {coluna.titulo} {ordem === 'asc' ? '▲' : '▼'}
                      </button>
                    ) : (
                      coluna.titulo
                    )}
                  </th>
                ))}
<<<<<<< HEAD
                {temAcoes && <th>Ações</th>}
=======
                {!somenteLeitura && <th>Ações</th>}
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
              </tr>
            </thead>
            <tbody>
              {pagina.content.length === 0 ? (
                <tr>
<<<<<<< HEAD
                  <td colSpan={colunas.length + (temAcoes ? 1 : 0)} className="vazio">
=======
                  <td colSpan={colunas.length + (somenteLeitura ? 0 : 1)} className="vazio">
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
                    Nenhum registro encontrado.
                  </td>
                </tr>
              ) : (
                pagina.content.map((item) => (
                  <tr key={item.id}>
                    {colunas.map((coluna) => {
                      const bruto = item[coluna.campo]
                      const vazio = bruto === null || bruto === undefined || bruto === ''
                      const texto = vazio ? '—' : coluna.formatar ? coluna.formatar(bruto, item) : bruto
                      return (
                        <td
                          key={coluna.campo}
                          className={coluna.longa ? 'celula-longa' : undefined}
                          title={coluna.longa ? texto : undefined}
                        >
                          {coluna.href && !vazio ? <Link to={coluna.href(item)}>{texto}</Link> : texto}
                        </td>
                      )
                    })}
<<<<<<< HEAD
                    {temAcoes && (
                      <td className="celula-acoes">
                        {acoesExtras
                          .filter((acao) => !acao.visivel || acao.visivel(item))
                          .map((acao) => (
                            <button
                              key={acao.rotulo}
                              type="button"
                              className="btn"
                              onClick={() => executarAcao(acao, item)}
                            >
                              {acao.rotulo}
                            </button>
                          ))}
                        {podeEditar && (
                          <button type="button" className="btn" onClick={() => abrirFormulario(item)}>
                            Editar
                          </button>
                        )}
                        {podeExcluir && (
                          <button type="button" className="btn btn-perigo" onClick={() => excluir(item)}>
                            Excluir
                          </button>
                        )}
=======
                    {!somenteLeitura && (
                      <td className="celula-acoes">
                        <button type="button" className="btn" onClick={() => abrirFormulario(item)}>
                          Editar
                        </button>
                        <button type="button" className="btn btn-perigo" onClick={() => excluir(item)}>
                          Excluir
                        </button>
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <Paginacao pagina={pagina} onMudar={setNumeroPagina} />
    </section>
  )
}
