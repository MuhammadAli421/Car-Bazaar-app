const express = require('express');
const router = express.Router();
const CarController = require('../controllers/carController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', CarController.getAll);
router.get('/featured', CarController.getFeatured);
router.get('/my-listings', auth, CarController.getMyListings);
router.get('/:id', CarController.getById);
router.post('/', auth, upload.array('images', 10), CarController.create);
router.put('/:id', auth, CarController.update);
router.delete('/:id', auth, CarController.delete);

module.exports = router;
