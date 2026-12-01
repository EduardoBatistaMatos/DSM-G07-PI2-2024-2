const express = require('express');
const controller = require('../controllers/consultaControllers');
const router = express.Router();

router.get('/indexconsulta', controller.consulta);
router.get('/consultafeed', controller.consulta);

module.exports = router;
