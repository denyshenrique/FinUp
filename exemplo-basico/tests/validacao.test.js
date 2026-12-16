const test = require("node:test");
const assert = require("node:assert/strict");
const { validarLancamento } = require("../src/validacao");

test("aceita um lançamento válido", () => {
  assert.equal(validarLancamento({ descricao: "Internet", valor: 99.9 }), true);
});

test("rejeita valor inválido", () => {
  assert.equal(validarLancamento({ descricao: "Internet", valor: -10 }), false);
});
