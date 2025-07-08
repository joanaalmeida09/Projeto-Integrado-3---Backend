const express = require('express');
const router = express.Router();

const competencias_Controller = require('../controllers/CompetenciasSoftSkills_controller');

// Rota base: /competencias
router.get('/', competencias_Controller.getAllCss);
router.get('/:id', competencias_Controller.getCss);
router.post('/', competencias_Controller.createCss);
router.put('/:id', competencias_Controller.updateCss);
router.delete('/:id', competencias_Controller.deleteCss);

module.exports = router;
