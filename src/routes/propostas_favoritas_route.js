const express = require('express');
const router = express.Router();
const controller = require('../controllers/propostas_favoritas_controller');

router.get('/:userId', controller.getFavoritosByAluno);
router.post('/add', controller.adicionarFavorito);
router.delete('/remove', controller.removerFavorito);

module.exports = router;
