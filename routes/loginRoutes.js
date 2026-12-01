const express = require('express');
const controller = require('../controllers/loginControllers');
const router = express.Router();

router.get('/login', controller.login);
router.post('/login', controller.validarPSW);

module.exports = router;
