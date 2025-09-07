const express = require('express');
const router = express.Router();
const { addUser, getUserByEmailAndPassword } = require('../controllers/userController');

// POST /user/signup
router.post('/user/signup', addUser);

// POST /user/login
router.post('/user/login', getUserByEmailAndPassword);

module.exports = router;
