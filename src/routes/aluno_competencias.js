const express = require('express');
const router = express.Router();

const relationship4Controller = require('../controllers/aluno_competencias_controller');

// Específica primeiro
router.get('/user/:userId/pretty', relationship4Controller.getByUserPretty);

// CRUD básico
router.get('/', relationship4Controller.getAllAlunoCompetencia);
router.post('/', relationship4Controller.createAlunoCompetencia);

// Genéricas depois
router.get('/:id/:type', relationship4Controller.getCurso_AlunoCompetencia);
router.put('/:id/:type', relationship4Controller.updateAlunoCompetencia);

// Delete
router.delete('/:id', relationship4Controller.deleteAlunoCompetencia);

module.exports = router;
