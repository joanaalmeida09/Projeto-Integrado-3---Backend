const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const cursos_Controller = require('../controllers/cursos_controller');

router.get('/', cursos_Controller.getAllCursos);
router.get('/:id', cursos_Controller.getCursoById);
router.post('/', cursos_Controller.createCurso);
router.put('/:id', cursos_Controller.updateCurso);
router.delete('/:id', cursos_Controller.deleteCurso);

module.exports = router;