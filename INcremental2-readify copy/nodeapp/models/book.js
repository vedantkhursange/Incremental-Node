const mongoose = require('mongoose');
const { Schema } = mongoose;

// Book schema per specification:
// - title: String, required, trim
// - author: String, required
// - description: String, required
// - price: Number, required, min 0
// - stockQuantity: Number, required, min 0
// - category: String, required, limited to allowed values
// - coverImage: String, required
// - timestamps: createdAt, updatedAt
const allowedCategories = [
  'Fiction', 'Non-fiction', 'Science', 'Comics', 'Romance', 'Thriller', 'Fantasy', 'Children'
];

const bookSchema = new Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  stockQuantity: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, enum: allowedCategories },
  coverImage: { type: String, required: true, trim: true }
}, { timestamps: true });

const MBook = mongoose.models.Book || mongoose.model('Book', bookSchema);

// Export a simple wrapper object exposing the static methods controllers/tests expect.
// This keeps usage simple and makes it easy for Jest to mock the module.
module.exports = {
  find: (...args) => MBook.find(...args),
  findById: (...args) => MBook.findById(...args),
  create: (...args) => MBook.create(...args),
  findByIdAndUpdate: (...args) => MBook.findByIdAndUpdate(...args),
  findByIdAndDelete: (...args) => MBook.findByIdAndDelete(...args)
};
