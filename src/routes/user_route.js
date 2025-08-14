const express = require('express');
const router = express.Router();

const userController = require('../controllers/user_controller');

router.post('/login', userController.login);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);
router.put('/:id/visibilidade', userController.updateVisibilidade);

module.exports = router;
