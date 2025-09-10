const express = require('express');
const router = express.Router();
const { auth, permit } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

router.use(auth, permit('ADMIN'));
router.get('/dashboard', adminController.dashboard);
router.post('/users', adminController.createUser);
router.get('/users', adminController.listUsers);
router.get('/stores', adminController.listStores);
router.get('/users/:id', adminController.getUser);

module.exports = router;
