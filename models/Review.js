const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  college: { type: String, required: true },
  reviewer: { type: String, default: 'Anonymous' },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Review', ReviewSchema);
