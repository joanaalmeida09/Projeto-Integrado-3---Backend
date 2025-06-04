const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const empresa_Controller = require('../controllers/empresa_controller');

router.get('/', empresa_Controller.getAllEmpresas);
router.get('/:id', empresa_Controller.getEmpresaById);
router.post('/', empresa_Controller.createEmpresa);
router.put('/:id', empresa_Controller.updateEmpresa);
router.delete('/:id', empresa_Controller.deleteEmpresa);

module.exports = router;