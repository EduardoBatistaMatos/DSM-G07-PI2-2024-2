const conexao = require('../config/conexao');

module.exports = {
  cad(razaoSocial, feedback, callback) {
    conexao.query('INSERT INTO feedback (razao_social, feedback) VALUES (?, ?)', [razaoSocial, feedback], callback);
  },
  lista(callback) {
    conexao.query('SELECT razao_social, feedback, criado_em FROM feedback ORDER BY criado_em DESC, id DESC', callback);
  },
};
