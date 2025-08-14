const express = require('express');
const router = express.Router();

const relationship3Controller = require('../controllers/aluno_areasInteresse_controller');

// Específica primeiro
router.get('/user/:userId/pretty', relationship3Controller.getByUserPretty);

// CRUD básico
router.get('/', relationship3Controller.getAllAlunoInteresse);
router.post('/', relationship3Controller.createAlunoInteresse);

// Genéricas depois
router.get('/:id/:type', relationship3Controller.getCurso_AlunoInteresse);
router.put('/:id/:type', relationship3Controller.updateAlunoInteresse);

// Delete
router.delete('/:id', relationship3Controller.deleteAlunoInteresse);

module.exports = router;
