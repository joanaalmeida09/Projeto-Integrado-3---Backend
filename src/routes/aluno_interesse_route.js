const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const relationship3Controller = require('../controllers/aluno_areasInteresse_controller');

router.get('/', relationship3Controller.getAllAlunoInteresse);
router.get('/:id/:type', relationship3Controller.getCurso_AlunoInteresse);
router.post('/', relationship3Controller.createAlunoInteresse);
router.put('/:id/:type', relationship3Controller.updateAlunoInteresse);
router.delete('/:id', relationship3Controller.deleteAlunoInteresse);

module.exports = router;