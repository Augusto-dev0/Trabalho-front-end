import { useEffect, useState } from 'react'
import { emprestimosApi } from '../api/emprestimos.js'
import { livrosApi } from '../api/livros.js'
import { usuariosApi } from '../api/usuarios.js'
import RecursoPage from '../components/RecursoPage.jsx'
import { formatarData, formatarSituacao } from '../formatar.js'

// Colunas da tabela (espelham o EmprestimoListDto do back-end).
const colunas = [
  { campo: 'id', titulo: 'Nº' },
  { campo: 'livroTitulo', titulo: 'Livro' },
  { campo: 'usuarioNome', titulo: 'Usuário' },
  { campo: 'dataEmprestimo', titulo: 'Empréstimo', formatar: formatarData },
  { campo: 'dataDevolucao', titulo: 'Devolver até', formatar: formatarData },
  { campo: 'status', titulo: 'Situação', formatar: formatarSituacao },
]

// Devolver só aparece para empréstimos em andamento.
const acoesExtras = [
  {
    rotulo: 'Devolver',
    visivel: (emprestimo) => emprestimo.status,
    executar: (emprestimo) => emprestimosApi.devolver(emprestimo.id),
    sucesso: 'Devolução registrada.',
  },
]

export default function EmprestimosPage() {
  const [opcoes, setOpcoes] = useState({ usuarios: [], livros: [] })

  // Carrega usuários e livros para o administrador escolher na lista, em vez de digitar o número.
  useEffect(() => {
    let cancelado = false
    Promise.all([usuariosApi.listar({ size: 1000 }), livrosApi.listar({ size: 1000 })])
      .then(([usuarios, livros]) => {
        if (cancelado) return
        setOpcoes({
          usuarios: usuarios.content.map((u) => ({ valor: u.id, texto: `${u.nome} (${u.email})` })),
          livros: livros.content.map((l) => ({ valor: l.id, texto: `${l.titulo} - ${l.autor}` })),
        })
      })
      .catch(() => {
        // sem as listas o formulário fica sem opções, mas a tela continua funcionando
      })
    return () => {
      cancelado = true
    }
  }, [])

  const campos = [
    { nome: 'usuarioId', rotulo: 'Usuário', tipo: 'number', obrigatorio: true, opcoes: opcoes.usuarios },
    {
      nome: 'livroId',
      rotulo: 'Livro',
      tipo: 'number',
      obrigatorio: true,
      opcoes: opcoes.livros,
      dica: 'O prazo de devolução é de 30 dias.',
    },
  ]

  return (
    <RecursoPage
      titulo="Empréstimos"
      api={emprestimosApi}
      colunas={colunas}
      campos={campos}
      campoNome="id"
      ordemInicial="desc"
      comBusca={false}
      acoesExtras={acoesExtras}
      descreverItem={(emprestimo) => `Empréstimo nº ${emprestimo.id} (${emprestimo.livroTitulo})`}
    />
  )
}
