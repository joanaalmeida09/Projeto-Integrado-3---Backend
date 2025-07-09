const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const proposta_Controller = require('../controllers/propostas_controller');

router.get('/', proposta_Controller.getAllPropostas);
router.get('/:id', proposta_Controller.getPropostaById); 
router.post('/', proposta_Controller.createProposta);
router.put('/:id', proposta_Controller.updateProposta);
router.delete('/:id', proposta_Controller.deleteProposta);

module.exports = router;
