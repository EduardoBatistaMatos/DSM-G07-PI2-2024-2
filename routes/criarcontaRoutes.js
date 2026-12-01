const express = require('express');
const controller = require('../controllers/criarcontaControllers');
const router = express.Router();

router.get('/indexcriarconta', controller.indexCriarconta);
router.post('/criarConta', controller.criarConta);

module.exports = router;
