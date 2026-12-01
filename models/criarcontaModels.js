const conexao = require('../config/conexao');

module.exports.criarConta = (nome, idade, usuario, senha, callback) => {
  conexao.query('INSERT INTO individuo (nome, idade, usuario, senha) VALUES (?, ?, ?, ?)', [nome, idade, usuario, senha], callback);
};
