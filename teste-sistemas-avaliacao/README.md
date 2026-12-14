# Prova prática — Cadastro de funcionários

## Objetivo

Complete `controllers/funcionarioController.js` e `routes/funcionarioRoutes.js` para fazer os testes de integração passarem. Os títulos dos testes indicam o comportamento esperado e a pontuação de cada cenário.

A entidade tem quatro campos: `nome`, `cpf`, `cargo` e `setor`. Todos são textos obrigatórios. O CPF pode ter no máximo **14 caracteres** (incluindo pontuação, como em `123.456.789-00`). Não é necessário validar os dígitos verificadores do CPF.

## Preparação

1. Instale as dependências com `npm install`.
2. Crie um banco MySQL exclusivo para os testes, por exemplo: `CREATE DATABASE funcionarios_teste;`.
3. Copie `.env.test.example` para `.env.test` e informe os dados corretos de acesso ao MySQL.
4. Execute `npm test` para rodar os testes e ver a nota de 0 a 60 pontos.

O comando mostra o resultado de cada cenário e soma os pontos dos testes aprovados. Para funcionário inexistente, a API deve responder com HTTP 404 e JSON contendo a mensagem `Funcionário não encontrado.`; o 404 padrão do Express não satisfaz o teste. `npm run test:vitest` executa o Vitest diretamente, sem a nota resumida.

A tabela `funcionarios` é criada pelo Sequelize. Use somente o banco de testes: a suíte apaga os registros dessa tabela antes de cada cenário e ao terminar.
## Distribuição da pontuação

- Básico — 20 pontos: listagem, consulta, cadastro válido e exclusão válida.
- Intermediário — 24 pontos: IDs inválidos ou sem registro, campos obrigatórios, CPF, duplicidade e atualização válida.
- Avançado — 16 pontos: rejeição de atualização e casos de erro em atualização e exclusão.

A nota é a soma dos pontos dos cenários aprovados.

