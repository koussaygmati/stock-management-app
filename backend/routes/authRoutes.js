const express = require('express');
const router = express.Router();
const { loginUser, updateProfile, upload } = require('../controllers/authController');

// Login
router.post('/login', loginUser);

// Update profile avec upload
router.put('/profile/:id', upload.single('photo'), updateProfile);

module.exports = router;
