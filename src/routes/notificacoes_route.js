const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const notificacoes_Controller = require('../controllers/notificacoes_controller');

router.get('/', notificacoes_Controller.getAllNotificacoes);
router.get('/:id', notificacoes_Controller.getNotificacaoById);
router.post('/', notificacoes_Controller.createNotificacao);
router.put('/:id', notificacoes_Controller.updateNotificacao);
router.delete('/:id', notificacoes_Controller.deleteNotificacao);
router.get('/user/:user_id', notificacoes_Controller.getNotificacoesPorUser);


module.exports = router;