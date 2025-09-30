const mongoose = require('mongoose');

const FavoriteSchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  userId: { type: String, default: 'defaultUser' } // for multi-user support later
});

module.exports = mongoose.model('Favorite', FavoriteSchema);
