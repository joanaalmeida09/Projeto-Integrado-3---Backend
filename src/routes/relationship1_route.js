const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const relationship1_Controller = require('../controllers/relationship1_controller');

router.get('/', relationship1_Controller.getAllCurso_Aluno);
router.get('/:id/:type', relationship1_Controller.getCurso_AlunoByIdAndType);
router.post('/', relationship1_Controller.createCurso_Aluno);
router.put('/:id/:type', relationship1_Controller.updateCurso_Aluno);
router.delete('/:id', relationship1_Controller.deleteCurso_Aluno);

module.exports = router;