const express = require('express');
const controller = require('../controllers/sobreControllers');
const router = express.Router();

router.get(['/indexsobre', '/'], controller.indexSobre);

module.exports = router;
