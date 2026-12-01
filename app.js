const express = require('express');
const path = require('path');
require('./config/conexao'); // Carrega as variáveis de .env antes de ler PORT e registrar as rotas.

const app = express();
const port = Number(process.env.PORT) || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => res.redirect('/login'));
app.use('/', require('./routes/loginRoutes'));
app.use('/criarconta', require('./routes/criarcontaRoutes'));
app.use('/sobre', require('./routes/sobreRoutes'));
app.use('/contato', require('./routes/contatoRoutes'));
app.use('/empresas', require('./routes/empresasRoutes'));
app.use('/feedbacks', require('./routes/feedbacksRoutes'));
app.use('/consulta', require('./routes/consultaRoutes'));

app.use((req, res) => res.status(404).send('Página não encontrada.'));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Ocorreu um erro no servidor. Verifique a configuração do banco de dados.');
});

if (require.main === module) {
  app.listen(port, () => console.log(`Servidor rodando em http://localhost:${port}`));
}

module.exports = app;
