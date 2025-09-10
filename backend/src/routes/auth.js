const express = require('express');
const router = express.Router();
const { nameValidator, emailValidator, passwordValidator, addressValidator } = require('../utils/validators');
const validate = require('../middleware/validate');
const { signup, login, updatePassword } = require('../controllers/authController');

router.post('/signup', [nameValidator, emailValidator, passwordValidator, addressValidator], validate, signup);
router.post('/login', [emailValidator, passwordValidator], validate, login);
router.post('/update-password', require('../middleware/auth').auth, updatePassword);

module.exports = router;
