const express = require('express');
const router = express.Router();
const autoController = require('../controllers/autoController');

router.get('/', autoController.getAutos);
router.post('/', autoController.createAuto);
router.get('/:id', autoController.getAutoById);
router.put('/:id', autoController.updateAuto);
router.delete('/:id', autoController.deleteAuto);

module.exports = router;