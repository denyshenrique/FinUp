# FinUp

Aplicação de planejamento financeiro pessoal para acompanhar receitas, despesas, parcelas do cartão e metas de economia no computador e no celular.

**[Abrir o FinUp 1.0](https://finup-beta.denyshenrique14.workers.dev/)** · [Explorar o exemplo em JavaScript](./exemplo-basico/)

![Painel do FinUp no computador e no celular com saldo, receitas e despesas fictícias](./finup.png)

*As duas telas mostram o mesmo mês com dados de demonstração.*

## Como o projeto começou

Na disciplina de Gestão de Projetos, recebi o desafio de identificar um problema do cotidiano e desenvolver uma solução. Na época, li algumas notícias sobre as dificuldades de jovens adultos para organizar o próprio dinheiro. Decidi investigar uma pergunta que eu também fazia no fim do mês. Quanto do meu saldo já está comprometido com as próximas contas?

Essa pergunta guiou o desenvolvimento do FinUp. Uma compra de R$ 450 em três parcelas, por exemplo, afeta o orçamento de três meses. Para mostrar esse impacto, precisei pensar em como registrar a compra, distribuir as parcelas entre as faturas e apresentar a previsão de saldo em uma tela pequena.

## O que aprendi

- **Gestão de projetos** — transformar uma situação-problema em requisitos, definir o escopo e organizar entregas até publicar a versão 1.0.
- **Interface** — adaptar o painel para computador e celular, mantendo os principais valores visíveis nos dois formatos.
- **Dados e testes** — validar lançamentos, conferir cálculos de saldo e testar a persistência dos dados.
- **Publicação** — integrar a interface ao servidor e trabalhar com autenticação em duas etapas e recuperação de acesso.

## Tecnologias da aplicação

| Parte do projeto | Tecnologias |
| --- | --- |
| Interface responsiva e instalação como PWA | HTML, CSS e JavaScript |
| Desenvolvimento local e testes | Node.js |
| Aplicação na nuvem | Cloudflare Workers |
| Banco de dados | Cloudflare D1 (SQLite) |

## Código disponível aqui

Este repositório contém uma **amostra didática** das regras de cálculo e validação. O código completo da aplicação publicada fica separado. O exemplo funciona localmente, sem conta no FinUp, banco de dados ou credenciais.

Com Git e Node.js 22 ou superior instalados, execute os testes no terminal.

```sh
git clone https://github.com/denyshenrique/FinUp.git
cd FinUp/exemplo-basico
npm test
```

Para experimentar o cálculo, altere os valores do [exemplo de saldo](./exemplo-basico/README.md) e compare o resultado com os [testes](./exemplo-basico/tests/).

Desenvolvido por [Denys Henrique](https://github.com/denyshenrique).
