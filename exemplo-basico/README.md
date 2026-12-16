# FinUp · Exemplo em JavaScript

[Voltar à apresentação do projeto](../README.md)

Amostra didática desenvolvida a partir do projeto da disciplina de Gestão de Projetos. Os valores abaixo são fictícios.

## Calcular o saldo

Na pasta `exemplo-basico`, execute o comando abaixo com Node.js 22 ou superior.

```sh
node -e "const { calcularSaldo } = require('./src/calculadora.js'); console.log(calcularSaldo([3000, 500], [1200, 300]))"
```

O resultado esperado é `2000`. As duas receitas somam R$ 3.500 e as despesas somam R$ 1.500. Experimente acrescentar uma despesa de R$ 150 ao segundo array. O saldo deve cair para R$ 1.850.

## Explorar o código

- [calculadora.js](./src/calculadora.js) soma as receitas e subtrai as despesas.
- [categorias.js](./src/categorias.js) reúne as categorias de despesas.
- [validacao.js](./src/validacao.js) verifica se a descrição contém texto e se o valor é um número positivo e finito.

## Rodar os testes

```sh
npm test
```

Os [testes](./tests/) usam o executor nativo do Node.js. Não é necessário instalar dependências.

Use apenas dados fictícios. Mantenha credenciais, arquivos de ambiente, bancos e configurações de produção fora do repositório.
