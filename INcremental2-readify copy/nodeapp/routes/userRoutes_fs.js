const express = require('express');
const router = express.Router();
const {
  register_fs,
  login_fs,
  resetPassword_fs,
  getAllUsers_fs
} = require('../controllers/userController_fs');

// POST /user_fs/registerFs
router.post('/user_fs/registerFs', register_fs);

// POST /user_fs/loginFs
router.post('/user_fs/loginFs', login_fs);

// PUT /user_fs/resetPasswordFs
router.put('/user_fs/resetPasswordFs', resetPassword_fs);

// GET /user_fs/getAllUsersFs
router.get('/user_fs/getAllUsersFs', getAllUsers_fs);

module.exports = router;
