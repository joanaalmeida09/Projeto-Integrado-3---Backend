const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const anos_curso_Controller = require('../controllers/AnosCurso_controller');

router.get('/', anos_curso_Controller.getAllAnosCurso);
router.get('/:id', anos_curso_Controller.getAnosCurso);
router.post('/', anos_curso_Controller.createAnosCurso);
router.put('/:id', anos_curso_Controller.updateAnosCurso);
router.delete('/:id', anos_curso_Controller.deleteAnosCurso);

module.exports = router;