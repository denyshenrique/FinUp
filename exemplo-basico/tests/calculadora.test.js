const test = require("node:test");
const assert = require("node:assert/strict");
const { calcularSaldo } = require("../src/calculadora");

test("calcula o saldo subtraindo despesas das receitas", () => {
  assert.equal(calcularSaldo([2300, 200], [500, 100]), 1900);
});
