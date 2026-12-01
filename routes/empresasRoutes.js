const express = require('express');
const controller = require('../controllers/empresasControllers');
const router = express.Router();

router.get('/indexemp', controller.indexEmpresas);
router.post('/cadastro', controller.cadastro);

module.exports = router;
