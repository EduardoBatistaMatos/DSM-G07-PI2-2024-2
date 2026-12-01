# Auto Feed

## Executar localmente

1. Instale as dependências com `npm install`.
2. Copie `.env.example` para `.env` e ajuste o usuário e a senha do MySQL.
3. Execute o arquivo `database.sql` no MySQL para criar o banco e as tabelas.
4. Inicie o servidor com `npm start` e acesse `http://localhost:3000`.

As páginas informativas e o login abrem sem uma conexão ativa. Cadastro de conta, empresa e feedback, assim como a consulta, precisam do MySQL configurado e do esquema criado.

## Rotas principais

- `/login`
- `/criarconta/indexcriarconta`
- `/sobre/indexsobre`
- `/contato/indexcontato`
- `/empresas/indexemp`
- `/feedbacks/indexfeedbacks`
- `/consulta/indexconsulta`
