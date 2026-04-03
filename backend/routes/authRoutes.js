const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.get('/profile', auth, AuthController.getProfile);
router.get('/favorites', auth, AuthController.getFavorites);
router.post('/favorites/toggle', auth, AuthController.toggleFavorite);

module.exports = router;
