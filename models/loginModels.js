const conexao = require('../config/conexao');

module.exports.validarPSW = (usuario, senha, callback) => {
  conexao.query('SELECT id, nome, usuario FROM individuo WHERE usuario = ? AND senha = ? LIMIT 1', [usuario, senha], callback);
};
