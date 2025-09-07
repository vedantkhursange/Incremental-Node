const mongoose = require('mongoose');
const { Schema } = mongoose;

// Review schema per specification:
// - reviewText: String, required, trim
// - rating: Number, required, min 1, max 5
// - date: Date, default now
// - user: ObjectId ref 'User', required
// - book: ObjectId ref 'Book', required
// - timestamps: createdAt, updatedAt
const reviewSchema = new Schema({
  reviewText: { type: String, required: true, trim: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  date: { type: Date, default: Date.now },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  book: { type: Schema.Types.ObjectId, ref: 'Book', required: true }
}, { timestamps: true });

const MReview = mongoose.models.Review || mongoose.model('Review', reviewSchema);

// Export wrapper for controllers/tests.
module.exports = {
  create: (...args) => MReview.create(...args),
  find: (...args) => MReview.find(...args),
  findById: (...args) => MReview.findById(...args),
  findByIdAndUpdate: (...args) => MReview.findByIdAndUpdate(...args),
  findByIdAndDelete: (...args) => MReview.findByIdAndDelete(...args)
};
