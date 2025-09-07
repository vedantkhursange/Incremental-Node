const mongoose = require('mongoose');
const { Schema } = mongoose;

// User schema per specification:
// - username: String, required
// - email: String, required, unique, validated with regex
// - mobileNumber: String, required
// - password: String, required
// - userRole: String, required
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = new Schema({
  username: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, unique: true, match: emailRegex },
  mobileNumber: { type: String, required: true, trim: true },
  password: { type: String, required: true },
  userRole: { type: String, required: true }
}, { timestamps: true });

const MUser = mongoose.models.User || mongoose.model('User', userSchema);

// Export wrapper exposing create and findOne used by controllers/tests.
// Add other common statics to help future controllers.
module.exports = {
  create: (...args) => MUser.create(...args),
  findOne: (...args) => MUser.findOne(...args),
  findById: (...args) => MUser.findById(...args),
  find: (...args) => MUser.find(...args),
  findByIdAndUpdate: (...args) => MUser.findByIdAndUpdate(...args),
  findByIdAndDelete: (...args) => MUser.findByIdAndDelete(...args)
};
