const express = require('express');
const router = express.Router();

const departamentoController = require('../controllers/departamento_controller');

// GET /departamentos
router.get('/', departamentoController.getAllDepartamentos);

module.exports = router;
