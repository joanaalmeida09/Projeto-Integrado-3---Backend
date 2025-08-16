const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/notificacoes_controller');

// específicas primeiro
router.get('/user/:user_id/unread-count', ctrl.getUnreadCountByUser);
router.get('/user/:user_id', ctrl.getNotificacoesPorUser);
router.patch('/user/:user_id/read-all', ctrl.markAllAsReadByUser);

// genéricas
router.get('/', ctrl.getAllNotificacoes);
router.get('/:id', ctrl.getNotificacaoById);
router.post('/', ctrl.createNotificacao);
router.put('/:id', ctrl.updateNotificacao);
router.patch('/:id/read', ctrl.markAsRead);
router.delete('/:id', ctrl.deleteNotificacao);

module.exports = router;
