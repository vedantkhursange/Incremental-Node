const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');

// GET /book/getAllBooks
router.get('/book/getAllBooks', getAllBooks);

// GET /book/getBookById/:id
router.get('/book/getBookById/:id', getBookById);

// POST /book/addBook
router.post('/book/addBook', addBook);

// PUT /book/updateBook/:id
router.put('/book/updateBook/:id', updateBook);

// DELETE /book/deleteBook/:id
router.delete('/book/deleteBook/:id', deleteBook);

module.exports = router;
