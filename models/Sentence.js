const mongoose = require('mongoose');

const sentenceSchema = new mongoose.Schema({
  hassani: { type: String, required: true },
  arabic: { type: String, required: true },
  addedBy: { type: String, required: true }, // اسم العضو الذي أضاف الجملة
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Sentence', sentenceSchema);