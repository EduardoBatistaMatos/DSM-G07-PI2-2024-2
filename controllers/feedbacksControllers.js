const feedbacksModels = require('../models/feedbacksModels');
const empresasModels = require('../models/empresasModels');

module.exports = { indexFeedbacks, lista, cad };

function mostrarFormulario(res, mensagem, status = 200) {
  empresasModels.lista((err, empresas) => {
    if (err) return res.status(500).send('Não foi possível carregar as empresas. Verifique a conexão e as tabelas do banco.');
    res.status(status).render('feedbacks', { title: 'Cadastrar feedback', mensagem, razao_social: empresas });
  });
}

function indexFeedbacks(req, res) {
  mostrarFormulario(res, req.query.mensagem || '');
}

function lista(req, res, next) {
  feedbacksModels.lista((err, feedbacks) => {
    if (err) return next(err);
    res.render('consulta', { title: 'Feedbacks', feedbacks });
  });
}

function cad(req, res, next) {
  const razaoSocial = (req.body.razao_social || '').trim();
  const feedback = (req.body.feedback || '').trim();
  if (!razaoSocial || !feedback) return mostrarFormulario(res, 'Selecione uma empresa e escreva o feedback.', 400);

  feedbacksModels.cad(razaoSocial, feedback, (err) => {
    if (err) return next(err);
    res.redirect('/feedbacks/indexfeedbacks?mensagem=Feedback%20cadastrado%20com%20sucesso.');
  });
}
