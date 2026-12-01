const criarcontaModels = require('../models/criarcontaModels');

module.exports = { indexCriarconta, criarConta };

function indexCriarconta(req, res) {
  res.render('criar_conta', { title: 'Criar conta', mensagem: '' });
}

function criarConta(req, res, next) {
  const nome = (req.body.name || '').trim();
  const idade = Number(req.body.age);
  const usuario = (req.body.usuario || '').trim();
  const senha = req.body.senha || '';
  const confirma = req.body.confirma || '';
  const renderForm = (mensagem, status = 400) => res.status(status).render('criar_conta', { title: 'Criar conta', mensagem });

  if (!nome || !usuario || !Number.isInteger(idade) || idade < 1 || !senha) return renderForm('Preencha todos os campos corretamente.');
  if (senha !== confirma) return renderForm('As senhas não coincidem.');

  criarcontaModels.criarConta(nome, idade, usuario, senha, (err) => {
    if (err?.code === 'ER_DUP_ENTRY') return renderForm('Este usuário já está cadastrado.', 409);
    if (err) return next(err);
    res.redirect('/login?mensagem=Conta%20criada.%20Entre%20com%20seus%20dados.');
  });
}
