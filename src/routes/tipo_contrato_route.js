const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();
const tipocontratoController = require('../controllers/tipocontrato_controller');

router.get('/', tipocontratoController.getAllTiposContrato);
router.get('/:id', tipocontratoController.getTipoContratoById);
router.post('/', tipocontratoController.createTipoContrato);
router.put('/:id', tipocontratoController.updateTipoContrato);
router.delete('/:id', tipocontratoController.deleteTipoContrato);

module.exports = router;
