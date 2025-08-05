const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboard_controller');

router.get('/propostas-stats', dashboardController.getPropostasStats);
router.get('/propostas-por-empresa', dashboardController.getPropostasPorEmpresa);
router.get('/students-count', dashboardController.getStudentsCount);


module.exports = router;
