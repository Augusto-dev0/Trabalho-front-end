// Datas do back-end chegam como "2026-11-30" (ou [2026, 11, 30]) e viram "30/11/2026".
// Feito na mão, sem new Date(), para não "voltar um dia" por causa do fuso do Brasil.
export function formatarData(valor) {
  if (!valor) return '—'
  if (Array.isArray(valor)) {
    const [ano, mes, dia] = valor
    return `${String(dia).padStart(2, '0')}/${String(mes).padStart(2, '0')}/${ano}`
  }
  const [ano, mes, dia] = String(valor).slice(0, 10).split('-')
  return `${dia}/${mes}/${ano}`
}

export const formatarSituacao = (emAndamento) => (emAndamento ? 'Em andamento' : 'Devolvido')
