const conexao = require('../config/conexao');

module.exports.consulta = (callback) => {
  conexao.query('SELECT razao_social, feedback, criado_em FROM feedback ORDER BY criado_em DESC, id DESC', callback);
};
