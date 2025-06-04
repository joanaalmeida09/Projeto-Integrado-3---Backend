const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();
const remocaoEstudanteController = require('../controllers/remocao_estudante_controller');

router.get('/', remocaoEstudanteController.getAllRemocoes);
router.get('/:id', remocaoEstudanteController.getRemocaoById);
router.post('/', remocaoEstudanteController.createRemocao);
router.put('/:id', remocaoEstudanteController.updateRemocao);
router.delete('/:id', remocaoEstudanteController.deleteRemocao);

module.exports = router;
