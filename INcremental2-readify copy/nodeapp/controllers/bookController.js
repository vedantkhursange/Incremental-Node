const Book = require('../models/book');

async function getAllBooks(req, res) {
  try {
    const books = await Book.find({});
    return res.status(200).json(books);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function getBookById(req, res) {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ message: `Cannot find any book with ID ${id}` });
    return res.status(200).json(book);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function addBook(req, res) {
  try {
    const newBook = await Book.create(req.body);
    return res.status(201).json({ message: "Book Added Successfully", book: newBook });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function updateBook(req, res) {
  try {
    const { id } = req.params;
    const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedBook) return res.status(404).json({ message: `Cannot find any book with ID ${id}` });
    return res.status(200).json({ message: 'Book Updated Successfully', book: updatedBook });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function deleteBook(req, res) {
  try {
    const { id } = req.params;
    const deleted = await Book.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: `Cannot find any book with ID ${id}` });
    return res.status(200).json({ message: 'Book Deleted Successfully' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  getAllBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook
};
