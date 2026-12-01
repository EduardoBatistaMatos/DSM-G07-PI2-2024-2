const consultaModels = require('../models/consultaModels');

module.exports = { indexConsulta, consulta: indexConsulta };

function indexConsulta(req, res, next) {
  consultaModels.consulta((err, feedbacks) => {
    if (err) return next(err);
    res.render('consulta', { title: 'Consultar feedbacks', feedbacks });
  });
}
