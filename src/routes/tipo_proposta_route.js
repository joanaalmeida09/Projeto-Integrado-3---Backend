const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();
const tipopropostaController = require('../controllers/tipoproposta_controller');

router.get('/', tipopropostaController.getAllTiposProposta);
router.get('/:id', tipopropostaController.getTipoPropostaById);
router.post('/', tipopropostaController.createTipoProposta);
router.put('/:id', tipopropostaController.updateTipoProposta);
router.delete('/:id', tipopropostaController.deleteTipoProposta);

module.exports = router;
