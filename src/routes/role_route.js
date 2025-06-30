const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();
const RoleController = require('../controllers/role_controller');

router.get('/', RoleController.getAllRoles);
router.get('/:id', RoleController.getRoleById);
router.post('/', RoleController.createRole);
router.put('/:id', RoleController.updateRole);
router.delete('/:id', RoleController.deleteRole);

module.exports = router;
