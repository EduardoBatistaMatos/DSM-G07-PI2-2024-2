const express = require('express');
const controller = require('../controllers/feedbacksControllers');
const router = express.Router();

router.get('/indexfeedbacks', controller.indexFeedbacks);
router.get('/lista', controller.lista);
router.post('/cad', controller.cad);

module.exports = router;
