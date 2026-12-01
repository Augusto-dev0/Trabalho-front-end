import { useState } from 'react'
import { explicarErro } from '../api/http.js'
import Campo from './Campo.jsx'

/**
 * Formulário curto e independente (alterar nome, trocar senha, criar administrador...).
 * campos: mesmos objetos do Campo; "inicial" define o valor de partida.
 * onSalvar(valores): faz a chamada à API e devolve a mensagem de sucesso (ou lança um erro).
 * limpar: esvazia os campos depois de salvar.
 */
export default function FormularioSimples({ titulo, campos, botao = 'Salvar', limpar = false, onSalvar }) {
  const inicial = () => Object.fromEntries(campos.map((campo) => [campo.nome, campo.inicial ?? '']))
  const [valores, setValores] = useState(inicial)
  const [erros, setErros] = useState({})
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')
  const [salvando, setSalvando] = useState(false)

  function alterar(nome, valor) {
    setValores((atuais) => ({ ...atuais, [nome]: valor }))
    setErros((atuais) => ({ ...atuais, [nome]: undefined }))
  }

  async function enviar(evento) {
    evento.preventDefault()
    setErro('')
    setSucesso('')
    setErros({})
    setSalvando(true)
    try {
      const mensagem = await onSalvar(valores)
      setSucesso(mensagem ?? 'Salvo com sucesso.')
      if (limpar) setValores(inicial())
    } catch (e) {
      if (e.fields?.length) {
        setErros(Object.fromEntries(e.fields.map((f) => [f.field, f.message])))
        setErro('Corrija os campos destacados.')
      } else {
        setErro(explicarErro(e))
      }
    } finally {
      setSalvando(false)
    }
  }

  return (
    <form className="cartao formulario" onSubmit={enviar}>
      <h2>{titulo}</h2>
      {sucesso && (
        <p className="alerta alerta-sucesso" role="status">
          {sucesso}
        </p>
      )}
      {erro && (
        <p className="alerta alerta-erro" role="alert">
          {erro}
        </p>
      )}
      {campos.map((campo) => (
        <Campo
          key={campo.nome}
          campo={campo}
          valor={valores[campo.nome]}
          erro={erros[campo.nome]}
          onChange={alterar}
        />
      ))}
      <div className="acoes">
        <button type="submit" className="btn btn-primario" disabled={salvando}>
          {salvando ? 'Salvando...' : botao}
        </button>
      </div>
    </form>
  )
}
