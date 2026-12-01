import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <section className="cartao detalhe">
      <h1>Página não encontrada</h1>
      <p>
        <Link to="/livros">Voltar para os livros</Link>
      </p>
    </section>
  )
}
