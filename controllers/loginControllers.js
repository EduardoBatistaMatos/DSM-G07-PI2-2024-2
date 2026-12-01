const loginModels = require('../models/loginModels');

module.exports = { login, validarPSW };

function login(req, res) {
  res.render('login', { title: 'Login', mensagem: req.query.mensagem || '' });
}

function validarPSW(req, res, next) {
  const { usuario, senha } = req.body;
  if (!usuario || !senha) return res.status(400).render('login', { title: 'Login', mensagem: 'Informe usuário e senha.' });

  loginModels.validarPSW(usuario.trim(), senha, (err, resultados) => {
    if (err) return next(err);
    if (!resultados.length) return res.status(401).render('login', { title: 'Login', mensagem: 'Usuário ou senha inválidos.' });
    res.redirect('/sobre/indexsobre');
  });
}
