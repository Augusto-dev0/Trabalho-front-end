import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { explicarErro } from '../api/http.js'
import { livrosApi } from '../api/livros.js'

export default function LivroDetalhe() {
  const { id } = useParams()
  const [resultado, setResultado] = useState(null) // { id, livro } ou { id, erro }

  useEffect(() => {
    let cancelado = false
    livrosApi
      .buscar(id)
      .then((livro) => {
        if (!cancelado) setResultado({ id, livro })
      })
      .catch((e) => {
        if (!cancelado) setResultado({ id, erro: explicarErro(e) })
      })
    return () => {
      cancelado = true
    }
  }, [id])

  const carregando = resultado?.id !== id

  return (
    <section className="cartao detalhe">
      <h1>Detalhes do livro</h1>

      {carregando && <p>Carregando...</p>}

      {!carregando && resultado.erro && (
        <p className="alerta alerta-erro" role="alert">
          {resultado.erro}
        </p>
      )}

      {!carregando && resultado.livro && (
        <dl className="dados">
          <div>
            <dt>Título</dt>
            <dd>{resultado.livro.titulo}</dd>
          </div>
          <div>
            <dt>Autor</dt>
            <dd>{resultado.livro.autor}</dd>
          </div>
          <div>
            <dt>Nº no acervo</dt>
            <dd>{resultado.livro.id}</dd>
          </div>
        </dl>
      )}

      <p>
        <Link to="/livros">Voltar para os livros</Link>
      </p>
    </section>
  )
}
