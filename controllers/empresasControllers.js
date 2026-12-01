const empresasModels = require('../models/empresasModels');

module.exports = { indexEmpresas, cadastro };

function indexEmpresas(req, res) {
  res.render('empresa', { title: 'Cadastro de empresa', mensagem: req.query.mensagem || '' });
}

function cadastro(req, res, next) {
  const razaoSocial = (req.body.rz || req.body.razao_social || '').trim();
  const cnpj = (req.body.cnpj || '').replace(/\D/g, '');
  const cep = (req.body.cep || '').replace(/\D/g, '');
  const renderForm = (mensagem, status = 400) => res.status(status).render('empresa', { title: 'Cadastro de empresa', mensagem });

  if (!razaoSocial || cnpj.length !== 14 || cep.length !== 8) return renderForm('Informe a razão social, um CNPJ com 14 dígitos e um CEP com 8 dígitos.');
  empresasModels.cadastro(razaoSocial, cnpj, cep, (err) => {
    if (err?.code === 'ER_DUP_ENTRY') return renderForm('Já existe uma empresa cadastrada com esse CNPJ ou razão social.', 409);
    if (err) return next(err);
    res.redirect('/empresas/indexemp?mensagem=Empresa%20cadastrada%20com%20sucesso.');
  });
}
