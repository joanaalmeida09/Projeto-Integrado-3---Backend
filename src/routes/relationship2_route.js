const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const relationship2Controller = require('../controllers/relationship2_controller');

router.get('/', relationship2Controller.getAllCurso_Ano);
router.get('/:id/:type', relationship2Controller.getCurso_AnoByIdAndType);
router.post('/', relationship2Controller.createCurso_Ano);
router.put('/:id/:type', relationship2Controller.updateCurso_Ano);
router.delete('/:id', relationship2Controller.deleteCurso_Ano);

module.exports = router;