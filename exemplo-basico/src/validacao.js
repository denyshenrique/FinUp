function validarLancamento(lancamento) {
  if (!lancamento || typeof lancamento !== "object") return false;
  if (typeof lancamento.descricao !== "string" || !lancamento.descricao.trim()) return false;
  if (typeof lancamento.valor !== "number" || !Number.isFinite(lancamento.valor) || lancamento.valor <= 0) return false;
  return true;
}

module.exports = { validarLancamento };
