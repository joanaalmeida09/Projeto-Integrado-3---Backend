const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const candidatura_Controller = require('../controllers/Candidatura_controller');

router.get('/', candidatura_Controller.getAllCandidaturas);
router.get('/:id', candidatura_Controller.getCandidatura);
router.post('/', candidatura_Controller.createCandidatura);
router.put('/:id', candidatura_Controller.updateCandidatura);
router.delete('/:id', candidatura_Controller.deleteCandidatura);

module.exports = router;