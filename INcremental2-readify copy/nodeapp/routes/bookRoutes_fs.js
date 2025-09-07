const express = require('express');
const router = express.Router();
const {
  addBook_fs,
  getAllBooks_fs,
  getBookById_fs,
  deleteBookById_fs
} = require('../controllers/bookController_fs');

// POST /book_fs/addBookFs
router.post('/book_fs/addBookFs', addBook_fs);

// GET /book_fs/getAllBooksFs
router.get('/book_fs/getAllBooksFs', getAllBooks_fs);

// GET /book_fs/getBookByIdFs/:id
router.get('/book_fs/getBookByIdFs/:id', getBookById_fs);

// DELETE /book_fs/deleteBookByIdFs/:id
router.delete('/book_fs/deleteBookByIdFs/:id', deleteBookById_fs);

module.exports = router;