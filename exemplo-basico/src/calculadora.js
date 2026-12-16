function calcularSaldo(receitas, despesas) {
  const totalReceitas = receitas.reduce((total, valor) => total + valor, 0);
  const totalDespesas = despesas.reduce((total, valor) => total + valor, 0);
  return totalReceitas - totalDespesas;
}

module.exports = { calcularSaldo };
