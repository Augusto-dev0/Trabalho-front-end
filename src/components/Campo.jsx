// Um campo de formulário com rótulo, dica e mensagem de erro (vinda da validação do back-end).
// Suporta input, textarea e select (quando o campo tem "opcoes": [{ valor, texto }]).
export default function Campo({ campo, valor, erro, onChange }) {
  const id = `campo-${campo.nome}`
  const descricao = erro ? `${id}-erro` : campo.dica ? `${id}-dica` : undefined
  const comuns = {
    id,
    name: campo.nome,
    value: valor,
    required: campo.obrigatorio,
    'aria-invalid': Boolean(erro),
    'aria-describedby': descricao,
    onChange: (evento) => onChange(campo.nome, evento.target.value),
  }

  let controle
  if (campo.opcoes) {
    controle = (
      <select {...comuns}>
        <option value="">Selecione...</option>
        {campo.opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.texto}
          </option>
        ))}
      </select>
    )
  } else if (campo.textarea) {
    controle = <textarea {...comuns} rows={4} maxLength={campo.maxLength} />
  } else {
    controle = (
      <input
        {...comuns}
        type={campo.tipo ?? 'text'}
        maxLength={campo.maxLength}
        pattern={campo.pattern}
        inputMode={campo.inputMode}
        autoComplete={campo.autoComplete}
        min={campo.min}
      />
    )
  }

  return (
    <div className="campo">
      <label htmlFor={id}>
        {campo.rotulo}
        {campo.obrigatorio && <span aria-hidden="true"> *</span>}
      </label>
      {controle}
      {campo.dica && <small id={`${id}-dica`}>{campo.dica}</small>}
      {erro && (
        <small id={`${id}-erro`} className="erro">
          {erro}
        </small>
      )}
    </div>
  )
}
