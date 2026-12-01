const express = require('express');
const controller = require('../controllers/contatoControllers');
const router = express.Router();

router.get(['/indexcontato', '/'], controller.indexContato);

module.exports = router;
