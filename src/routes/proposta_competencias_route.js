const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();
const relationship5Controller = require('../controllers/proposta_competencias_controller');

router.get('/', relationship5Controller.getAllCompetencia_Proposta);
router.get('/:id/:type', relationship5Controller.getCompetencia_PropostaByIdAndType);
router.post('/', relationship5Controller.createCompetencia_Proposta);
router.put('/:id/:type', relationship5Controller.updateCompetencia_Proposta);
router.delete('/:id', relationship5Controller.deleteCompetencia_Proposta);

module.exports = router;
