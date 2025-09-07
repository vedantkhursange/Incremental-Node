const express = require('express');
const router = express.Router();
const { addReview, deleteReview } = require('../controllers/reviewController');

// POST /review/addReview
router.post('/review/addReview', addReview);

// DELETE /review/deleteReview/:id
router.delete('/review/deleteReview/:id', deleteReview);

module.exports = router;
