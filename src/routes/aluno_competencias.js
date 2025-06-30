const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const relationship4Controller = require('../controllers/aluno_competencias_controller');

router.get('/', relationship4Controller.getAllAlunoCompetencia);
router.get('/:id/:type', relationship4Controller.getCurso_AlunoCompetencia);
router.post('/', relationship4Controller.createAlunoCompetencia);
router.put('/:id/:type', relationship4Controller.updateAlunoCompetencia);
router.delete('/:id', relationship4Controller.deleteAlunoCompetencia);

module.exports = router;