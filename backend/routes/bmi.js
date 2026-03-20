const express = require('express');
const router = express.Router();
const { register, login, calculateBMI, getHistory } = require('../controllers/bmicontroller');
const auth = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/calculate', auth, calculateBMI);
router.get('/history', auth, getHistory);

module.exports = router;