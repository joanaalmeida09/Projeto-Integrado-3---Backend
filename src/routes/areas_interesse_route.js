const express = require('express');
// const authenticateJWT = require('../middleware/jwtMiddleware');
const router = express.Router();

const areas_interesse_Controller = require('../controllers/AreasInteresse_controller');

router.get('/', areas_interesse_Controller.getAllAreasInteresse);
router.get('/:id', areas_interesse_Controller.getAreasInteresse);
router.post('/', areas_interesse_Controller.createAreasInteresse);
router.put('/:id', areas_interesse_Controller.updateAreasInteresse);
router.delete('/:id', areas_interesse_Controller.deleteAreasInteresse);

module.exports = router;