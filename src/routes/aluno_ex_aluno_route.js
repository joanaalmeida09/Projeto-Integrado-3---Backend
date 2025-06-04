const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const aluno_ex_aluno_Controller = require('../controllers/AlunoExAluno_controller');

router.get('/', aluno_ex_aluno_Controller.getAllAea);
router.get('/:id', aluno_ex_aluno_Controller.getAea);
router.post('/', aluno_ex_aluno_Controller.createAea);
router.put('/:id', aluno_ex_aluno_Controller.updateAea);
router.delete('/:id', aluno_ex_aluno_Controller.deleteAea);

module.exports = router;