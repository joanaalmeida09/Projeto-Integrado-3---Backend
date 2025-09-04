// src/routes/propostas.js
const express = require('express');
const router = express.Router();
const proposta_Controller = require('../controllers/propostas_controller');

router.get('/', proposta_Controller.getAllPropostas);
router.get('/propostas-todas', proposta_Controller.getAllPropostasAdmin);
router.get('/filtros', proposta_Controller.getPropostasFiltradas);
router.get('/:id', proposta_Controller.getPropostaById);
router.post('/', proposta_Controller.createProposta);
router.put('/:id', proposta_Controller.updateProposta);
router.delete('/:id', proposta_Controller.deleteProposta);
router.put('/:id/ocultar', proposta_Controller.ocultarProposta);
router.put('/:id/reativar', proposta_Controller.reativarProposta);
router.put('/:id/aprovar', proposta_Controller.aprovarProposta);

module.exports = router;
