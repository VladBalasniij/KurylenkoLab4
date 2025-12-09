const mongoose = require('mongoose');

const VideoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  filename: { type: String }, // локальне збереження
  url: { type: String }, // зовнішній URL або локальний шлях
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  views: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Video', VideoSchema);
