const conexao = require('../config/conexao');

module.exports = {
  cadastro(razaoSocial, cnpj, cep, callback) {
    conexao.query('INSERT INTO empresas (razao_social, cnpj, cep) VALUES (?, ?, ?)', [razaoSocial, cnpj, cep], callback);
  },
  lista(callback) {
    conexao.query('SELECT razao_social FROM empresas ORDER BY razao_social', callback);
  },
};
