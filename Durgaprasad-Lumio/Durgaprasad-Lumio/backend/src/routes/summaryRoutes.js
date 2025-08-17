const express = require('express');
const SummaryController = require('../controllers/summaryController');

const router = express.Router();

function setRoutes(app) {
    router.post('/generate-summary', SummaryController.generateSummary);
    router.post('/send-email', SummaryController.sendEmailHandler);

    app.use('/api/summary', router);
}

module.exports = setRoutes;