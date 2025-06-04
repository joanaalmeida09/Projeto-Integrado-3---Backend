const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const admin_gestor_departamentos_Controller = require('../controllers/adminGestorDepartamento_controller');

router.get('/', admin_gestor_departamentos_Controller.getAllAgds);
router.get('/:id', admin_gestor_departamentos_Controller.getAgdById);
router.post('/', admin_gestor_departamentos_Controller.createAgd);
router.put('/:id', admin_gestor_departamentos_Controller.updateAgd);
router.delete('/:id', admin_gestor_departamentos_Controller.deleteAgd);

module.exports = router;